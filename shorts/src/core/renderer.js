/**
 * HTML5 Canvas 9:16 (720x1280) Renderer + WebAudio Copyright-Free BGM + MediaRecorder Exporter
 * 100% local in-browser processing — zero server uploads.
 */

import { VIDEO_WIDTH, VIDEO_HEIGHT, evaluateFrame, wrapSubtitleLines } from "./timeline.js";

/**
 * Generates 4 local offscreen sample images for the selected industry preset.
 */
export async function generateSamplePhotos(preset) {
  const results = [];
  for (let i = 0; i < preset.sampleSlides.length; i += 1) {
    const s = preset.sampleSlides[i];
    const c = document.createElement("canvas");
    c.width = VIDEO_WIDTH;
    c.height = VIDEO_HEIGHT;
    const ctx = c.getContext("2d");

    // Warm architectural backdrop (no purple/neon)
    const grad = ctx.createLinearGradient(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
    grad.addColorStop(0, s.bgA);
    grad.addColorStop(1, s.bgB);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    // Subtle editorial geometric frame
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 120, VIDEO_WIDTH - 96, VIDEO_HEIGHT - 240);

    // Focal circular emblem
    ctx.beginPath();
    ctx.arc(VIDEO_WIDTH / 2, 470, 150, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fill();
    ctx.strokeStyle = s.ring;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Slide index label
    ctx.fillStyle = s.ring;
    ctx.font = "600 24px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(`SAMPLE 0${i + 1} · ${preset.badgeText}`, VIDEO_WIDTH / 2, 460);
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = "500 22px Pretendard, sans-serif";
    ctx.fillText(preset.label, VIDEO_WIDTH / 2, 502);

    // Main title & subtitle
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 44px Pretendard, sans-serif";
    const titleLines = wrapSubtitleLines(s.title, 13, 2);
    titleLines.forEach((line, idx) => {
      ctx.fillText(line, VIDEO_WIDTH / 2, 720 + idx * 58);
    });

    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.font = "400 26px Pretendard, sans-serif";
    const subLines = wrapSubtitleLines(s.sub, 20, 2);
    subLines.forEach((line, idx) => {
      ctx.fillText(line, VIDEO_WIDTH / 2, 850 + idx * 38);
    });

    const dataUrl = c.toDataURL("image/jpeg", 0.9);
    const img = await loadImage(dataUrl);
    results.push({
      id: `sample-${preset.id}-${i + 1}`,
      name: `샘플_${i + 1}_${s.title.slice(0, 10)}.jpg`,
      url: dataUrl,
      img,
    });
  }
  return results;
}

export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("이미지를 불러오지 못했습니다."));
    img.src = url;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverImage(ctx, img, scale, panX, panY) {
  const iw = img.naturalWidth || img.width || VIDEO_WIDTH;
  const ih = img.naturalHeight || img.height || VIDEO_HEIGHT;
  const baseScale = Math.max(VIDEO_WIDTH / iw, VIDEO_HEIGHT / ih);
  const drawW = iw * baseScale * scale;
  const drawH = ih * baseScale * scale;
  const dx = (VIDEO_WIDTH - drawW) / 2 + panX;
  const dy = (VIDEO_HEIGHT - drawH) / 2 + panY;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

/**
 * Renders a single 720x1280 frame at time `tSec`.
 */
export function drawFrame(ctx, photos, timeline, info, preset, tSec) {
  const frame = evaluateFrame(timeline, tSec);
  const seg = frame.segment;
  const accent = (preset && preset.videoAccent) || "#0F5C48";

  // Base dark canvas
  ctx.fillStyle = "#121417";
  ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

  if (seg.type === "photo") {
    const photo = photos[seg.index];
    if (photo && photo.img) {
      ctx.save();
      ctx.globalAlpha = frame.alpha;
      drawCoverImage(ctx, photo.img, frame.scale, frame.panX, frame.panY);
      ctx.restore();
    }

    // Top readability scrim
    const topScrim = ctx.createLinearGradient(0, 0, 0, 220);
    topScrim.addColorStop(0, "rgba(12,14,17,0.72)");
    topScrim.addColorStop(1, "rgba(12,14,17,0)");
    ctx.fillStyle = topScrim;
    ctx.fillRect(0, 0, VIDEO_WIDTH, 220);

    // Bottom readability scrim
    const botScrim = ctx.createLinearGradient(0, VIDEO_HEIGHT - 360, 0, VIDEO_HEIGHT);
    botScrim.addColorStop(0, "rgba(12,14,17,0)");
    botScrim.addColorStop(1, "rgba(12,14,17,0.88)");
    ctx.fillStyle = botScrim;
    ctx.fillRect(0, VIDEO_HEIGHT - 360, VIDEO_WIDTH, 360);

    // Top Store Header Bar
    ctx.fillStyle = accent;
    drawRoundedRect(ctx, 44, 54, 180, 40, 4);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 18px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(preset.badgeText, 134, 80);

    ctx.textAlign = "left";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 32px Pretendard, sans-serif";
    ctx.fillText(String(info.storeName || preset.defaults.storeName).slice(0, 18), 44, 138);

    // Bottom Subtitle Card (high contrast for easy reading)
    const lines = seg.captionLines && seg.captionLines.length ? seg.captionLines : [seg.caption];
    const boxH = lines.length > 1 ? 156 : 104;
    const boxY = VIDEO_HEIGHT - boxH - 96;

    ctx.fillStyle = "rgba(18, 20, 23, 0.88)";
    drawRoundedRect(ctx, 40, boxY, VIDEO_WIDTH - 80, boxH, 8);
    ctx.fill();

    // Accent bar on left of subtitle box
    ctx.fillStyle = accent;
    ctx.fillRect(40, boxY, 8, boxH);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 38px Pretendard, sans-serif";
    ctx.textAlign = "center";
    lines.forEach((line, idx) => {
      const y = lines.length > 1 ? boxY + 62 + idx * 54 : boxY + 65;
      ctx.fillText(line, VIDEO_WIDTH / 2 + 4, y);
    });

    // Bottom location strip
    if (info.locationHours) {
      ctx.fillStyle = "rgba(255,255,255,0.82)";
      ctx.font = "500 22px Pretendard, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(String(info.locationHours).slice(0, 34), VIDEO_WIDTH / 2, VIDEO_HEIGHT - 44);
    }
  } else {
    // Ending CTA Card
    ctx.fillStyle = "#141618";
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, VIDEO_WIDTH, 16);

    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 120, VIDEO_WIDTH - 96, VIDEO_HEIGHT - 240);

    ctx.textAlign = "center";
    ctx.fillStyle = "#A5D6C6";
    ctx.font = "600 22px 'JetBrains Mono', monospace";
    ctx.fillText(preset.badgeText, VIDEO_WIDTH / 2, 340);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 54px Pretendard, sans-serif";
    const nameLines = wrapSubtitleLines(seg.storeName, 11, 2);
    nameLines.forEach((line, idx) => {
      ctx.fillText(line, VIDEO_WIDTH / 2, 430 + idx * 68);
    });

    // Benefit highlight box
    ctx.fillStyle = accent;
    drawRoundedRect(ctx, 72, 570, VIDEO_WIDTH - 144, 148, 8);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 34px Pretendard, sans-serif";
    const benLines = wrapSubtitleLines(seg.benefit, 15, 2);
    benLines.forEach((line, idx) => {
      const y = benLines.length > 1 ? 630 + idx * 48 : 656;
      ctx.fillText(line, VIDEO_WIDTH / 2, y);
    });

    // Location & hours
    ctx.fillStyle = "#E5E8EC";
    ctx.font = "500 28px Pretendard, sans-serif";
    const locLines = wrapSubtitleLines(seg.locationHours, 20, 2);
    locLines.forEach((line, idx) => {
      ctx.fillText(line, VIDEO_WIDTH / 2, 810 + idx * 42);
    });

    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.font = "500 24px Pretendard, sans-serif";
    ctx.fillText("지금 편하게 방문·문의해 보세요", VIDEO_WIDTH / 2, 980);
  }

  // Overall top progress hairline
  const ratio = Math.max(0, Math.min(1, tSec / (timeline.totalDuration || 1)));
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(0, 0, VIDEO_WIDTH, 6);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, VIDEO_WIDTH * ratio, 6);
}

/**
 * Picks the best supported MediaRecorder MIME type (.mp4 preferred, .webm fallback).
 */
export function selectBestVideoMime() {
  if (typeof MediaRecorder === "undefined") return { mimeType: "", ext: "webm" };
  const candidates = [
    { mimeType: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", ext: "mp4" },
    { mimeType: "video/mp4", ext: "mp4" },
    { mimeType: "video/webm;codecs=vp9,opus", ext: "webm" },
    { mimeType: "video/webm;codecs=vp8,opus", ext: "webm" },
    { mimeType: "video/webm;codecs=vp9", ext: "webm" },
    { mimeType: "video/webm;codecs=vp8", ext: "webm" },
    { mimeType: "video/webm", ext: "webm" },
  ];
  for (const c of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(c.mimeType)) return c;
    } catch (_) {
      // ignore
    }
  }
  return { mimeType: "", ext: "webm" };
}

/**
 * Starts a gentle, copyright-free WebAudio chord bed routed into a MediaStreamDestination.
 */
function startBgmTrack(durationSec) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    const actx = new AudioCtx();
    if (actx.state === "suspended") {
      actx.resume().catch(() => {});
    }
    const dest = actx.createMediaStreamDestination();
    const master = actx.createGain();
    master.gain.setValueAtTime(0.08, actx.currentTime);
    master.connect(dest);

    // Warm Cmaj7 -> Am7 -> Fmaj7 -> G6 chord progression (copyright-free synthesis)
    const chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 329.63],
    ];
    const step = 1.6;
    const totalSteps = Math.ceil(durationSec / step) + 1;
    for (let s = 0; s < totalSteps; s += 1) {
      const startAt = actx.currentTime + s * step;
      const chord = chords[s % chords.length];
      chord.forEach((freq) => {
        const osc = actx.createOscillator();
        const gain = actx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, startAt);
        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.linearRampToValueAtTime(0.18, startAt + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + step - 0.08);
        osc.connect(gain);
        gain.connect(master);
        osc.start(startAt);
        osc.stop(startAt + step);
      });
    }

    return {
      track: dest.stream.getAudioTracks()[0] || null,
      stop: () => {
        try {
          actx.close();
        } catch (_) {
          // ignore
        }
      },
    };
  } catch (_) {
    return null;
  }
}

/**
 * Records the full timeline locally via canvas.captureStream(30) + MediaRecorder.
 */
export function recordTimelineVideo(canvas, photos, timeline, info, preset, options = {}) {
  return new Promise((resolve, reject) => {
    if (typeof MediaRecorder === "undefined" || typeof canvas.captureStream !== "function") {
      reject(new Error("이 브라우저는 로컬 영상 녹화(MediaRecorder)를 지원하지 않습니다. Chrome 또는 Edge를 사용해 주세요."));
      return;
    }

    const ctx = canvas.getContext("2d");
    const chosen = selectBestVideoMime();
    const videoStream = canvas.captureStream(30);
    const bgm = options.bgmEnabled ? startBgmTrack(timeline.totalDuration) : null;

    const combinedStream = new MediaStream();
    videoStream.getVideoTracks().forEach((t) => combinedStream.addTrack(t));
    if (bgm && bgm.track) {
      combinedStream.addTrack(bgm.track);
    }

    let recorder;
    try {
      recorder = chosen.mimeType
        ? new MediaRecorder(combinedStream, { mimeType: chosen.mimeType, videoBitsPerSecond: 3_500_000 })
        : new MediaRecorder(combinedStream);
    } catch (_) {
      recorder = new MediaRecorder(videoStream);
    }

    const chunks = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.onerror = (ev) => {
      if (bgm) bgm.stop();
      reject(new Error(ev.error ? ev.error.message : "영상 녹화 중 오류가 발생했습니다."));
    };

    recorder.onstop = () => {
      if (bgm) bgm.stop();
      videoStream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: recorder.mimeType || chosen.mimeType || "video/webm" });
      const actualExt = (blob.type || "").includes("mp4") ? "mp4" : "webm";
      resolve({
        blob,
        mimeType: blob.type || chosen.mimeType || "video/webm",
        ext: actualExt,
        durationSec: timeline.totalDuration,
        sizeBytes: blob.size,
      });
    };

    // Draw initial frame before starting recorder
    drawFrame(ctx, photos, timeline, info, preset, 0);
    recorder.start(250);

    const startedAt = performance.now();
    const durationMs = timeline.totalDuration * 1000;

    const timer = setInterval(() => {
      const elapsedMs = performance.now() - startedAt;
      const tSec = Math.min(timeline.totalDuration, elapsedMs / 1000);
      drawFrame(ctx, photos, timeline, info, preset, tSec);

      if (typeof options.onProgress === "function") {
        options.onProgress(Math.min(1, elapsedMs / durationMs), tSec, timeline.totalDuration);
      }

      if (elapsedMs >= durationMs) {
        clearInterval(timer);
        if (recorder.state !== "inactive") {
          recorder.stop();
        }
      }
    }, 33);
  });
}
