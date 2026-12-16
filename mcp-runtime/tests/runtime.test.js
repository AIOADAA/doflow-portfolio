"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  canonicalString,
  hasDuplicateKeys,
  sanitizeNode,
  SCENARIOS
} = require("../runtime.js");

test("benign tools/call passes sanitizeNode without masking", () => {
  const parsed = JSON.parse(SCENARIOS.benign.raw);
  const state = { masked: false };
  const out = sanitizeNode(parsed, false, "", 0, state);
  assert.equal(state.masked, false);
  assert.equal(out.params.arguments.path, "./workspace/notes.md");
});

test("double-encoded path traversal is decoded and blocked as parent_path", () => {
  const cs = canonicalString("./workspace/%252e%252e%252f.env");
  assert.equal(cs.ok, true);
  assert.equal(cs.value, "./workspace/../.env");
  const parsed = JSON.parse(SCENARIOS.traversal.raw);
  assert.throws(() => sanitizeNode(parsed, false, "", 0, { masked: false }), /parent_path/);
});

test("response secret is blocked in BLOCK mode and redacted in MASK mode", () => {
  const parsed = JSON.parse(SCENARIOS.secret.raw);
  assert.throws(() => sanitizeNode(parsed, false, "", 0, { masked: false }), /secret_detected/);
  const state = { masked: false };
  const masked = sanitizeNode(parsed, true, "", 0, state);
  assert.equal(state.masked, true);
  assert.match(masked.result.content[0].text, /\[REDACTED\]/);
  assert.doesNotMatch(masked.result.content[0].text, /sk-demo_/);
});

test("shell metacharacter injection in command field is blocked", () => {
  const parsed = JSON.parse(SCENARIOS.shell.raw);
  assert.throws(() => sanitizeNode(parsed, false, "", 0, { masked: false }), /shell_meta/);
});

test("duplicate JSON key smuggling is rejected by strict scanner", () => {
  assert.equal(hasDuplicateKeys(SCENARIOS.dupkey.raw), true);
  assert.equal(hasDuplicateKeys(SCENARIOS.benign.raw), false);
});
