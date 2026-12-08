/**
 * Video Timeline, Subtitle Wrapping, Ken Burns Motion & Input Validation
 * Pure logic module (100% testable in Node without DOM/Canvas).
 */

export const VIDEO_WIDTH = 720;
export const VIDEO_HEIGHT = 1280;
export const MIN_PHOTOS = 2;
export const MAX_PHOTOS = 6;
export const ENDING_SECONDS = 2.2;
export const FADE_SECONDS = 0.35;

export function validateStudioInput(info, photoCount) {
  const errors = [];
  const count = Number(photoCount) || 0;
  if (count < MIN_PHOTOS) {
    errors.push(`사진은 최소 ${MIN_PHOTOS}장 이상 등록해 주세요 (현재 ${count}장).`);
  }
  if (count > MAX_PHOTOS) {
    errors.push(`사진은 최대 ${MAX_PHOTOS}장까지 사용할 수 있습니다.`);
  }

  const storeName = String((info && info.storeName) || "").trim();
  if (!storeName) {
    errors.push("가게명을 입력해 주세요.");
  }

  const cutSec = Number(info && info.cutSeconds);
  if (!Number.isFinite(cutSec) || cutSec < 2 || cutSec > 4) {
    errors.push("컷당 재생 시간은 2초~4초 사이여야 합니다.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Wraps Korean/English subtitle text into clean balanced lines (maxCharsPerLine default 16).
 */
export function wrapSubtitleLines(text, maxCharsPerLine = 16, maxLines = 2) {
  const cleaned = String(text || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return [];

  const words = cleaned.split(" ");
  const lines = [];
  let current = "";

  for (const word of words) {
    if (!current) {
      if (word.length <= maxCharsPerLine) {
        current = word;
      } else {
        // Hard-break long unspaced token
        for (let i = 0; i < word.length; i += maxCharsPerLine) {
          lines.push(word.slice(i, i + maxCharsPerLine));
        }
      }
      continue;
    }
    if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  if (lines.length > maxLines) {
    const trimmed = lines.slice(0, maxLines);
    const last = trimmed[maxLines - 1];
    trimmed[maxLines - 1] = last.length >= maxCharsPerLine ? `${last.slice(0, maxCharsPerLine - 1)}…` : `${last}…`;
    return trimmed;
  }
  return lines;
}

/**
 * Builds deterministic timeline segments:
 * N photo cuts (cutSeconds each) + 1 Ending CTA Card (ENDING_SECONDS).
 */
export function buildTimeline(photos, info, preset) {
  const cutSec = Math.max(2, Math.min(4, Number(info.cutSeconds) || 2));
  const captions = (preset && preset.cutCaptions) || [];
  const storeName = String(info.storeName || "").trim() || "우리 매장";
  const mainMenu = String(info.mainMenu || "").trim();
  const benefit = String(info.benefit || "").trim();
  const locationHours = String(info.locationHours || "").trim();

  const segments = [];
  let cursor = 0;

  photos.forEach((photo, idx) => {
    let caption = captions[idx % captions.length] || mainMenu || storeName;
    if (idx === 0 && mainMenu) {
      caption = mainMenu;
    } else if (idx === photos.length - 1 && benefit) {
      caption = benefit;
    }
    segments.push({
      type: "photo",
      index: idx,
      photoId: photo.id || `p-${idx}`,
      start: cursor,
      end: cursor + cutSec,
      duration: cutSec,
      caption,
      captionLines: wrapSubtitleLines(caption, 16, 2),
      motionDir: idx % 2 === 0 ? 1 : -1,
    });
    cursor += cutSec;
  });

  segments.push({
    type: "ending",
    index: photos.length,
    start: cursor,
    end: cursor + ENDING_SECONDS,
    duration: ENDING_SECONDS,
    storeName,
    benefit: benefit || mainMenu || "지금 편하게 방문해 보세요",
    locationHours: locationHours || "매장 위치 및 영업시간을 확인해 주세요",
  });

  return {
    segments,
    totalDuration: Number((cursor + ENDING_SECONDS).toFixed(2)),
    cutSeconds: cutSec,
  };
}

/**
 * Computes active segment, local progress [0..1], fade alpha, and Ken Burns transform at time `tSec`.
 */
export function evaluateFrame(timeline, tSec) {
  const total = timeline.totalDuration || 1;
  const t = Math.max(0, Math.min(total - 0.0001, tSec));

  let active = timeline.segments[timeline.segments.length - 1];
  for (const seg of timeline.segments) {
    if (t >= seg.start && t < seg.end) {
      active = seg;
      break;
    }
  }

  const localT = Math.max(0, t - active.start);
  const progress = Math.max(0, Math.min(1, localT / active.duration));

  // Smooth fade-in at start of segment
  const fadeIn = Math.min(1, localT / FADE_SECONDS);
  const fadeOut = Math.min(1, (active.end - t) / FADE_SECONDS);
  const alpha = active.index === 0 && active.type === "photo" ? Math.min(1, fadeOut) : Math.min(fadeIn, fadeOut);

  // Ken Burns smooth zoom (1.00 -> 1.09) + gentle horizontal drift
  const scale = 1.0 + 0.09 * progress;
  const panX = (active.motionDir || 1) * (progress - 0.5) * 32;
  const panY = (0.5 - progress) * 18;

  return {
    time: t,
    progress,
    segment: active,
    alpha: Math.max(0, Math.min(1, alpha)),
    scale,
    panX,
    panY,
  };
}
