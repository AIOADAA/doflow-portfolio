"use strict";

const assert = require("assert");
const { calculateEstimate, CATEGORIES, ADDONS } = require("../quote.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS  ${name}`);
}

test("all 4 categories produce valid positive budget and turnaround ranges", () => {
  for (const id of Object.keys(CATEGORIES)) {
    const res = calculateEstimate({ category: id, addons: [], lang: "ko" });
    assert.strictEqual(res.category, id);
    assert.ok(res.minManwon > 0 && res.maxManwon >= res.minManwon);
    assert.ok(res.minDays >= 1 && res.maxDays >= res.minDays);
    assert.ok(res.annualSavedManwon > 0);
    assert.ok(res.deliverables.length >= 3);
  }
});

test("addons accumulate budget, days, and deduplicate repeated ids", () => {
  const base = calculateEstimate({ category: "automation", addons: [] });
  const withAddons = calculateEstimate({
    category: "automation",
    addons: ["csv_excel", "ai_pipeline", "csv_excel", "unknown_ignored"],
  });
  assert.strictEqual(withAddons.minManwon, base.minManwon + ADDONS.csv_excel.minManwon + ADDONS.ai_pipeline.minManwon);
  assert.strictEqual(withAddons.maxManwon, base.maxManwon + ADDONS.csv_excel.maxManwon + ADDONS.ai_pipeline.maxManwon);
  assert.strictEqual(withAddons.addons.length, 2);
});

test("zero_monthly_local keeps price unchanged while increasing annual savings", () => {
  const without = calculateEstimate({ category: "web", addons: [] });
  const withZero = calculateEstimate({ category: "web", addons: ["zero_monthly_local"] });
  assert.strictEqual(withZero.minManwon, without.minManwon);
  assert.strictEqual(withZero.maxManwon, without.maxManwon);
  assert.strictEqual(withZero.annualSavedManwon, without.annualSavedManwon + 60);
});

test("rush_delivery applies 1.3x multiplier and shortens days with floor >= 1", () => {
  const normal = calculateEstimate({ category: "automation", addons: [] });
  const rush = calculateEstimate({ category: "automation", addons: ["rush_delivery"] });
  assert.strictEqual(rush.isRush, true);
  assert.strictEqual(rush.minManwon, Math.round(normal.minManwon * 1.3));
  assert.strictEqual(rush.maxManwon, Math.round(normal.maxManwon * 1.3));
  assert.ok(rush.minDays >= 1 && rush.maxDays <= normal.maxDays);
});

test("Korean and English inquiry briefs include selected options, price, and custom note", () => {
  const ko = calculateEstimate({
    category: "security",
    addons: ["ai_pipeline"],
    note: "사내 MCP 서버 3개 보안 점검 요청",
    lang: "ko",
  });
  assert.ok(ko.brief.includes("AI 에이전트 · MCP 보안 감사/경화"));
  assert.ok(ko.brief.includes("사내 MCP 서버 3개 보안 점검 요청"));
  assert.ok(ko.brief.includes("/quote/"));

  const en = calculateEstimate({
    category: "shorts",
    addons: ["zero_monthly_local"],
    note: "Need local Windows batch generator",
    lang: "en",
  });
  assert.ok(en.brief.includes("AI Shorts & Content Pipeline"));
  assert.ok(en.brief.includes("Need local Windows batch generator"));
  assert.ok(en.brief.includes("KRW"));
});

test("invalid inputs fall back cleanly to automation category", () => {
  const res = calculateEstimate({ category: "nonexistent", addons: null, note: 123 });
  assert.strictEqual(res.category, "automation");
  assert.deepStrictEqual(res.addons, []);
});

console.log(`\nQUOTE_TESTS_OK: ${passed}/${passed} passed`);
