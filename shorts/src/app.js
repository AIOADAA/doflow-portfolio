import { PRESET_LIST, getPreset } from "./core/presets.js";
import { MAX_PHOTOS, validateStudioInput, buildTimeline } from "./core/timeline.js";
import { generatePromoCopies } from "./core/copywriter.js";
import { generateSamplePhotos, loadImage, drawFrame, recordTimelineVideo } from "./core/renderer.js";

const $ = (id) => document.getElementById(id);

const els = {
  dropzone: $("photo-dropzone"),
  photoInput: $("photo-input"),
  photoCount: $("photo-count"),
  thumbList: $("thumb-list"),
  photoEmpty: $("photo-empty"),
  btnLoadSamples: $("btn-load-samples"),
  presetButtons: $("preset-buttons"),
  inpStore: $("inp-store"),
  inpMenu: $("inp-menu"),
  inpBenefit: $("inp-benefit"),
  inpLocation: $("inp-location"),
  chkBgm: $("chk-bgm"),
  promoOutput: $("promo-output"),
  copyFeedback: $("copy-feedback"),
  btnCopyPromo: $("btn-copy-promo"),
  canvas: $("preview-canvas"),
  timeLabel: $("time-label"),
  progressFill: $("progress-fill"),
  validationMsg: $("validation-msg"),
  btnPlay: $("btn-play"),
  btnRecord: $("btn-record"),
  downloadBox: $("download-box"),
  downloadInfo: $("download-info"),
  btnDownloadAgain: $("btn-download-again"),
};

const state = {
  presetId: "cafe",
  cutSeconds: 2,
  photos: [], // [{ id, name, url, img }]
  copyTab: "instagram",
  playing: false,
  recording: false,
  playRaf: 0,
  lastBlobUrl: null,
};

function currentInfo() {
  return {
    storeName: els.inpStore.value.trim(),
    mainMenu: els.inpMenu.value.trim(),
    benefit: els.inpBenefit.value.trim(),
    locationHours: els.inpLocation.value.trim(),
    cutSeconds: state.cutSeconds,
  };
}

function currentTimeline() {
  const preset = getPreset(state.presetId);
  return buildTimeline(state.photos, currentInfo(), preset);
}

/* ==========================================================================
   Step 1: Photos Rendering & Upload
   ========================================================================== */
function renderThumbnails() {
  els.photoCount.textContent = String(state.photos.length);
  els.photoEmpty.hidden = state.photos.length > 0;

  const frag = document.createDocumentFragment();
  state.photos.forEach((photo, idx) => {
    const li = document.createElement("li");
    li.className = "thumb-item";

    const imgWrap = document.createElement("div");
    imgWrap.className = "thumb-img-wrap";
    const img = document.createElement("img");
    img.src = photo.url;
    img.alt = `${idx + 1}번 사진: ${photo.name}`;
    const badge = document.createElement("span");
    badge.className = "thumb-badge";
    badge.textContent = `0${idx + 1}`;
    imgWrap.append(img, badge);

    const ctrls = document.createElement("div");
    ctrls.className = "thumb-controls";

    const btnPrev = document.createElement("button");
    btnPrev.type = "button";
    btnPrev.className = "thumb-btn";
    btnPrev.textContent = "앞으로";
    btnPrev.disabled = idx === 0;
    btnPrev.addEventListener("click", () => {
      if (idx === 0) return;
      [state.photos[idx - 1], state.photos[idx]] = [state.photos[idx], state.photos[idx - 1]];
      renderThumbnails();
      renderStaticPreview();
    });

    const btnNext = document.createElement("button");
    btnNext.type = "button";
    btnNext.className = "thumb-btn";
    btnNext.textContent = "뒤로";
    btnNext.disabled = idx === state.photos.length - 1;
    btnNext.addEventListener("click", () => {
      if (idx >= state.photos.length - 1) return;
      [state.photos[idx + 1], state.photos[idx]] = [state.photos[idx], state.photos[idx + 1]];
      renderThumbnails();
      renderStaticPreview();
    });

    const btnDel = document.createElement("button");
    btnDel.type = "button";
    btnDel.className = "thumb-btn";
    btnDel.textContent = "삭제";
    btnDel.addEventListener("click", () => {
      state.photos.splice(idx, 1);
      renderThumbnails();
      renderStaticPreview();
    });

    ctrls.append(btnPrev, btnNext, btnDel);
    li.append(imgWrap, ctrls);
    frag.appendChild(li);
  });

  els.thumbList.replaceChildren(frag);
}

async function addUploadedFiles(fileList) {
  const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
  for (const file of files) {
    if (state.photos.length >= MAX_PHOTOS) break;
    const url = URL.createObjectURL(file);
    try {
      const img = await loadImage(url);
      state.photos.push({
        id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        url,
        img,
      });
    } catch (_) {
      URL.revokeObjectURL(url);
    }
  }
  renderThumbnails();
  renderStaticPreview();
}

async function loadPresetSamples() {
  stopPreview();
  const preset = getPreset(state.presetId);
  els.btnLoadSamples.disabled = true;
  els.btnLoadSamples.textContent = "샘플 사진 생성 중…";
  try {
    state.photos = await generateSamplePhotos(preset);
    renderThumbnails();
    renderStaticPreview();
  } finally {
    els.btnLoadSamples.disabled = false;
    els.btnLoadSamples.textContent = "샘플 매장 사진 4장 불러오기";
  }
}

/* ==========================================================================
   Step 2: Presets & Promo Copywriter
   ========================================================================== */
function applyPreset(id, fillDefaults = true) {
  state.presetId = id;
  const preset = getPreset(id);

  els.presetButtons.querySelectorAll(".preset-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.presetId === id);
  });

  if (fillDefaults) {
    els.inpStore.value = preset.defaults.storeName;
    els.inpMenu.value = preset.defaults.mainMenu;
    els.inpBenefit.value = preset.defaults.benefit;
    els.inpLocation.value = preset.defaults.locationHours;
  }

  renderPromoCopy();
  renderStaticPreview();
}

function renderPromoCopy() {
  const copies = generatePromoCopies(currentInfo(), state.presetId);
  els.promoOutput.value = copies[state.copyTab] || copies.instagram;
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    // fallback
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

/* ==========================================================================
   Step 3: Live 9:16 Preview & Local MediaRecorder Export
   ========================================================================== */
function showValidation(errors) {
  if (!errors || !errors.length) {
    els.validationMsg.hidden = true;
    return;
  }
  els.validationMsg.hidden = false;
  els.validationMsg.textContent = errors.join(" ");
}

function renderStaticPreview() {
  const ctx = els.canvas.getContext("2d");
  const preset = getPreset(state.presetId);
  const tl = currentTimeline();
  els.timeLabel.textContent = `0.0초 / ${tl.totalDuration.toFixed(1)}초`;
  els.progressFill.style.width = "0%";
  drawFrame(ctx, state.photos, tl, currentInfo(), preset, 0);
}

function stopPreview() {
  state.playing = false;
  if (state.playRaf) {
    cancelAnimationFrame(state.playRaf);
    state.playRaf = 0;
  }
  els.btnPlay.textContent = "미리보기 재생";
}

function togglePreview() {
  if (state.recording) return;
  if (state.playing) {
    stopPreview();
    return;
  }

  const check = validateStudioInput(currentInfo(), state.photos.length);
  showValidation(check.errors);
  if (!check.valid) return;

  const ctx = els.canvas.getContext("2d");
  const preset = getPreset(state.presetId);
  const tl = currentTimeline();
  const info = currentInfo();
  const startedAt = performance.now();

  state.playing = true;
  els.btnPlay.textContent = "미리보기 정지";

  function tick(now) {
    if (!state.playing) return;
    const tSec = (now - startedAt) / 1000;
    if (tSec >= tl.totalDuration) {
      drawFrame(ctx, state.photos, tl, info, preset, tl.totalDuration - 0.01);
      els.timeLabel.textContent = `${tl.totalDuration.toFixed(1)}초 / ${tl.totalDuration.toFixed(1)}초`;
      els.progressFill.style.width = "100%";
      stopPreview();
      return;
    }
    drawFrame(ctx, state.photos, tl, info, preset, tSec);
    els.timeLabel.textContent = `${tSec.toFixed(1)}초 / ${tl.totalDuration.toFixed(1)}초`;
    els.progressFill.style.width = `${Math.min(100, (tSec / tl.totalDuration) * 100).toFixed(1)}%`;
    state.playRaf = requestAnimationFrame(tick);
  }

  state.playRaf = requestAnimationFrame(tick);
}

async function handleRecordVideo() {
  if (state.recording) return;
  stopPreview();

  const info = currentInfo();
  const check = validateStudioInput(info, state.photos.length);
  showValidation(check.errors);
  if (!check.valid) return;

  const preset = getPreset(state.presetId);
  const tl = currentTimeline();

  state.recording = true;
  els.btnRecord.disabled = true;
  els.btnPlay.disabled = true;
  els.btnRecord.textContent = "영상 녹화 중… (잠시만 기다려 주세요)";
  els.downloadBox.hidden = true;

  try {
    const result = await recordTimelineVideo(els.canvas, state.photos, tl, info, preset, {
      bgmEnabled: els.chkBgm.checked,
      onProgress: (ratio, tSec, total) => {
        els.timeLabel.textContent = `녹화 ${tSec.toFixed(1)}초 / ${total.toFixed(1)}초`;
        els.progressFill.style.width = `${(ratio * 100).toFixed(1)}%`;
      },
    });

    if (state.lastBlobUrl) URL.revokeObjectURL(state.lastBlobUrl);
    state.lastBlobUrl = URL.createObjectURL(result.blob);

    const safeName = (info.storeName || "store_shorts").replace(/[^a-zA-Z0-9가-힣._-]+/g, "_");
    const filename = `${safeName}_shorts_9x16.${result.ext}`;
    const sizeKb = (result.sizeBytes / 1024).toFixed(1);

    els.downloadInfo.textContent = `생성 완료: ${filename} (${sizeKb} KB · ${result.durationSec.toFixed(1)}초 · ${result.ext.toUpperCase()})`;
    els.btnDownloadAgain.href = state.lastBlobUrl;
    els.btnDownloadAgain.download = filename;
    els.downloadBox.hidden = false;

    // Trigger automatic download
    els.btnDownloadAgain.click();
  } catch (err) {
    showValidation([err && err.message ? err.message : String(err)]);
  } finally {
    state.recording = false;
    els.btnRecord.disabled = false;
    els.btnPlay.disabled = false;
    els.btnRecord.textContent = "영상 파일 만들기 & 저장";
  }
}

/* ==========================================================================
   Init & Event Wiring
   ========================================================================== */
function init() {
  // Build 4 industry preset buttons
  PRESET_LIST.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-btn";
    btn.dataset.presetId = p.id;
    btn.textContent = p.label;
    btn.addEventListener("click", () => applyPreset(p.id, true));
    els.presetButtons.appendChild(btn);
  });

  // File input & drag-and-drop
  els.photoInput.addEventListener("change", (e) => {
    addUploadedFiles(e.target.files);
    els.photoInput.value = "";
  });

  ["dragenter", "dragover"].forEach((ev) => {
    els.dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.dropzone.classList.add("is-dragover");
    });
  });
  ["dragleave", "drop"].forEach((ev) => {
    els.dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.dropzone.classList.remove("is-dragover");
    });
  });
  els.dropzone.addEventListener("drop", (e) => {
    if (e.dataTransfer && e.dataTransfer.files) {
      addUploadedFiles(e.dataTransfer.files);
    }
  });

  els.btnLoadSamples.addEventListener("click", loadPresetSamples);

  // Live form updates
  [els.inpStore, els.inpMenu, els.inpBenefit, els.inpLocation].forEach((inp) => {
    inp.addEventListener("input", () => {
      renderPromoCopy();
      if (!state.playing && !state.recording) renderStaticPreview();
    });
  });

  // Cut duration buttons
  document.querySelectorAll("[data-cut-sec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cutSeconds = Number(btn.getAttribute("data-cut-sec")) || 2;
      document.querySelectorAll("[data-cut-sec]").forEach((b) => b.classList.toggle("is-active", b === btn));
      if (!state.playing && !state.recording) renderStaticPreview();
    });
  });

  // Copy tabs & copy button
  document.querySelectorAll("[data-copy-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.copyTab = btn.getAttribute("data-copy-tab") || "instagram";
      document.querySelectorAll("[data-copy-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderPromoCopy();
    });
  });

  els.btnCopyPromo.addEventListener("click", async () => {
    const ok = await copyText(els.promoOutput.value);
    els.copyFeedback.textContent = ok
      ? "홍보 문구와 해시태그 10개가 복사되었습니다. 인스타·쇼츠·당근에 바로 붙여넣으세요."
      : "복사에 실패했습니다. 글 상자를 직접 선택해 복사해 주세요.";
    setTimeout(() => {
      els.copyFeedback.textContent = "";
    }, 2600);
  });

  els.btnPlay.addEventListener("click", togglePreview);
  els.btnRecord.addEventListener("click", handleRecordVideo);

  // Default state
  applyPreset("cafe", true);
}

init();
