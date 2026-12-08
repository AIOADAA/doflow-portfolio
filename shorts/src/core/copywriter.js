/**
 * Promotional Copy & Hashtag Generator for:
 * 1) Instagram Reels
 * 2) YouTube Shorts
 * 3) 당근 비즈프로필
 */

import { getPreset } from "./presets.js";

/**
 * Extracts a short Korean neighborhood/city token from location string (e.g. "광주 동구 동명로 24" -> "광주동구", "동명로")
 */
export function extractRegionTokens(locationHours) {
  const text = String(locationHours || "").split("·")[0].trim();
  if (!text) return ["우리동네"];
  const tokens = text
    .replace(/[^\uAC00-\uD7A3a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !/^\d+$/.test(w));

  const results = [];
  if (tokens.length >= 2) {
    results.push(`${tokens[0]}${tokens[1]}`);
  }
  if (tokens[0]) results.push(tokens[0]);
  if (tokens[1]) results.push(tokens[1]);
  return results.length ? results : ["우리동네"];
}

export function generateHashtags(info, presetId) {
  const preset = getPreset(presetId);
  const storeClean = String((info && info.storeName) || "")
    .replace(/[^\uAC00-\uD7A3a-zA-Z0-9]/g, "")
    .slice(0, 16);
  const regions = extractRegionTokens(info && info.locationHours);

  const pool = [];
  if (storeClean) pool.push(storeClean);
  regions.forEach((r) => {
    pool.push(`${r}추천`);
    if (preset.id === "cafe") pool.push(`${r}카페`);
    else if (preset.id === "restaurant") pool.push(`${r}맛집`);
    else if (preset.id === "beauty") pool.push(`${r}뷰티`);
    else pool.push(`${r}매장`);
  });
  preset.tags.forEach((t) => pool.push(t));
  pool.push("동네소상공인", "방문추천", "오늘의추천");

  const unique = [];
  const seen = new Set();
  for (const tag of pool) {
    const clean = tag.replace(/^#+/, "").trim();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    unique.push(`#${clean}`);
    if (unique.length === 10) break;
  }
  return unique;
}

export function generatePromoCopies(info, presetId) {
  const preset = getPreset(presetId);
  const store = String((info && info.storeName) || preset.defaults.storeName).trim();
  const menu = String((info && info.mainMenu) || preset.defaults.mainMenu).trim();
  const benefit = String((info && info.benefit) || preset.defaults.benefit).trim();
  const loc = String((info && info.locationHours) || preset.defaults.locationHours).trim();
  const hashtags = generateHashtags(info, presetId);
  const tagLine = hashtags.join(" ");

  const instagram = [
    `[${store}] ${benefit}`,
    "",
    `대표 메뉴·서비스: ${menu}`,
    `위치 및 영업시간: ${loc}`,
    "",
    "저장해 두셨다가 가까운 날 편하게 들러주세요.",
    "방문 시 이 릴스 화면을 보여주시면 안내해 드립니다.",
    "",
    tagLine,
  ].join("\n");

  const shorts = [
    `${store} — ${benefit} #shorts`,
    "",
    `오늘 소개해 드리는 대표 구성은 [${menu}]입니다.`,
    `위치·영업시간: ${loc}`,
    "",
    "가까운 동네에서 부담 없이 들러보세요. 문의는 댓글이나 매장으로 편하게 연락 주세요.",
    "",
    tagLine,
  ].join("\n");

  const karrot = [
    `안녕하세요, 동네 이웃님들! ${store}입니다.`,
    "",
    `요즘 많이 찾아주시는 [${menu}] 준비해 두었습니다.`,
    `당근 보고 오신 이웃님께는 [${benefit}] 혜택을 드리고 있습니다.`,
    "",
    `- 위치/시간: ${loc}`,
    "- 편하게 채팅이나 방문 문의 주세요!",
    "",
    tagLine,
  ].join("\n");

  return {
    instagram,
    shorts,
    karrot,
    hashtags,
  };
}
