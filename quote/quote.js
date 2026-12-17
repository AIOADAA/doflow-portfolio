/* DoFlow 10-Second Freelance Estimator & Brief Builder (Zero Backend, Pure JS) */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === "object") {
    root.DoFlowQuote = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const KMONG_URL = "https://kmong.com/@AIHUB자동화";
  const GITHUB_URL = "https://github.com/AIOADAA";

  const CATEGORIES = {
    automation: {
      id: "automation",
      minManwon: 15,
      maxManwon: 30,
      minDays: 2,
      maxDays: 4,
      monthlySavedManwon: 8,
      ko: {
        title: "업무 · 엑셀 · CSV 자동화",
        desc: "반복 정산·파일 병합·중복 제거·리포트 자동 생성 스크립트/EXE",
        deliverables: ["Windows/Mac 실행 파일 또는 Python 스크립트", "샘플 데이터 검증 리포트", "1페이지 사용 설명서"],
      },
      en: {
        title: "Workflow, Excel & CSV Automation",
        desc: "Automated reconciliation, file merge, deduplication & one-click reports",
        deliverables: ["Standalone executable or Python CLI", "Sample dataset verification", "1-page operator guide"],
      },
    },
    web: {
      id: "web",
      minManwon: 25,
      maxManwon: 55,
      minDays: 3,
      maxDays: 6,
      monthlySavedManwon: 6,
      ko: {
        title: "웹사이트 · 랜딩 · 브라우저 도구",
        desc: "서버비 0원 정적 사이트·견적/계산기·브랜드 소개 페이지",
        deliverables: ["반응형 HTML/CSS/JS 소스 전체", "GitHub Pages/Cloudflare 무료 배포", "OG 메타·SEO 기본 세팅"],
      },
      en: {
        title: "Website, Landing & Browser Tool",
        desc: "Zero-server static site, interactive calculator, or product landing page",
        deliverables: ["Responsive HTML/CSS/JS codebase", "Free static hosting deployment", "OG metadata & SEO setup"],
      },
    },
    shorts: {
      id: "shorts",
      minManwon: 30,
      maxManwon: 70,
      minDays: 4,
      maxDays: 7,
      monthlySavedManwon: 15,
      ko: {
        title: "AI 쇼츠 · 콘텐츠 자동화 툴",
        desc: "대본·자막·TTS·FFmpeg 합성까지 로컬 원클릭 영상 생성 파이프라인",
        deliverables: ["로컬 실행 패키지(월 구독료 0원)", "커스텀 자막/템플릿 프리셋", "샘플 1편 실측 렌더링 검증"],
      },
      en: {
        title: "AI Shorts & Content Pipeline",
        desc: "Local script-to-video pipeline with subtitles, TTS & FFmpeg rendering",
        deliverables: ["Local runnable package ($0/mo SaaS)", "Custom subtitle & style presets", "Verified sample render"],
      },
    },
    security: {
      id: "security",
      minManwon: 20,
      maxManwon: 50,
      minDays: 2,
      maxDays: 5,
      monthlySavedManwon: 10,
      ko: {
        title: "AI 에이전트 · MCP 보안 감사/경화",
        desc: "SKILL.md·MCP 서버 정적 감사(70규칙), 런타임 프록시 및 CI 게이트 구축",
        deliverables: ["SARIF/HTML 보안 감사 보고서", "자동 경화 패치 및 GitHub Actions CI", "MCP stdio 런타임 가드 설정"],
      },
      en: {
        title: "AI Agent & MCP Security Audit",
        desc: "70-rule static audit for SKILL.md/MCP bundles, runtime proxy & CI gate",
        deliverables: ["SARIF/HTML security audit report", "Hardening patches & GitHub Actions CI", "MCP stdio runtime guard config"],
      },
    },
  };

  const ADDONS = {
    csv_excel: {
      id: "csv_excel",
      minManwon: 5,
      maxManwon: 10,
      minDays: 1,
      maxDays: 1,
      monthlySavedManwon: 3,
      ko: { label: "CSV · 엑셀 대량 정제/병합 연동", badge: "+5~10만" },
      en: { label: "Bulk CSV / Excel Ingestion & Cleanup", badge: "+50~100K KRW" },
    },
    ai_pipeline: {
      id: "ai_pipeline",
      minManwon: 8,
      maxManwon: 15,
      minDays: 1,
      maxDays: 2,
      monthlySavedManwon: 5,
      ko: { label: "AI 요약 · 분류 · 초안 자동화 연동", badge: "+8~15만" },
      en: { label: "AI Summary / Classification Pipeline", badge: "+80~150K KRW" },
    },
    mobile_ui: {
      id: "mobile_ui",
      minManwon: 5,
      maxManwon: 10,
      minDays: 1,
      maxDays: 1,
      monthlySavedManwon: 0,
      ko: { label: "모바일 반응형 UI & 무료 배포 세팅", badge: "+5~10만" },
      en: { label: "Mobile Responsive UI & Free Deploy", badge: "+50~100K KRW" },
    },
    zero_monthly_local: {
      id: "zero_monthly_local",
      minManwon: 0,
      maxManwon: 0,
      minDays: 0,
      maxDays: 0,
      monthlySavedManwon: 5,
      ko: { label: "월 고정비 0원 로컬·정적 아키텍처", badge: "기본 포함" },
      en: { label: "Zero Monthly SaaS Local/Static Build", badge: "Included" },
    },
    rush_delivery: {
      id: "rush_delivery",
      minManwon: 0,
      maxManwon: 0,
      minDays: 0,
      maxDays: 0,
      monthlySavedManwon: 0,
      isRush: true,
      ko: { label: "긴급 우선 작업 (납기 약 35% 단축)", badge: "×1.3" },
      en: { label: "Rush Priority Delivery (~35% faster)", badge: "×1.3" },
    },
  };

  function calculateEstimate(options) {
    const opts = options && typeof options === "object" ? options : {};
    const cat = CATEGORIES[opts.category] || CATEGORIES.automation;
    const lang = opts.lang === "en" ? "en" : "ko";
    const selectedAddonIds = Array.isArray(opts.addons)
      ? opts.addons.filter((id) => Object.prototype.hasOwnProperty.call(ADDONS, id))
      : [];
    const uniqueAddons = Array.from(new Set(selectedAddonIds));

    let minManwon = cat.minManwon;
    let maxManwon = cat.maxManwon;
    let minDays = cat.minDays;
    let maxDays = cat.maxDays;
    let monthlySaved = cat.monthlySavedManwon;
    let isRush = false;

    for (const id of uniqueAddons) {
      const addon = ADDONS[id];
      if (addon.isRush) {
        isRush = true;
        continue;
      }
      minManwon += addon.minManwon;
      maxManwon += addon.maxManwon;
      minDays += addon.minDays;
      maxDays += addon.maxDays;
      monthlySaved += addon.monthlySavedManwon;
    }

    if (isRush) {
      minManwon = Math.round(minManwon * 1.3);
      maxManwon = Math.round(maxManwon * 1.3);
      minDays = Math.max(1, Math.round(minDays * 0.65));
      maxDays = Math.max(minDays, Math.round(maxDays * 0.65));
    }

    const annualSavedManwon = monthlySaved * 12;
    const note = typeof opts.note === "string" ? opts.note.trim().slice(0, 400) : "";

    const brief = buildBrief({
      cat,
      addonIds: uniqueAddons,
      minManwon,
      maxManwon,
      minDays,
      maxDays,
      annualSavedManwon,
      note,
      lang,
    });

    return {
      category: cat.id,
      addons: uniqueAddons,
      minManwon,
      maxManwon,
      minDays,
      maxDays,
      monthlySavedManwon: monthlySaved,
      annualSavedManwon,
      isRush,
      deliverables: cat[lang].deliverables,
      brief,
    };
  }

  function buildBrief(ctx) {
    const { cat, addonIds, minManwon, maxManwon, minDays, maxDays, annualSavedManwon, note, lang } = ctx;
    const addonLabels = addonIds.map((id) => ADDONS[id][lang].label);
    if (lang === "en") {
      return [
        "[DoFlow Project Inquiry Brief]",
        `- Category: ${cat.en.title}`,
        `- Selected Options: ${addonLabels.length ? addonLabels.join(", ") : "Standard scope"}`,
        `- Estimated Budget: ${minManwon * 10}K ~ ${maxManwon * 10}K KRW (est. ${minDays}~${maxDays} days)`,
        `- Expected Annual SaaS Savings: ~${annualSavedManwon * 10}K KRW/yr ($0/mo static/local architecture)`,
        `- Project Notes: ${note || "(Please describe your input files, goal, or target deadline)"}`,
        "- Reference: https://aioadaa.github.io/doflow-portfolio/quote/",
      ].join("\n");
    }
    return [
      "[DoFlow 프로젝트 문의 초안]",
      `- 의뢰 분야: ${cat.ko.title}`,
      `- 선택 옵션: ${addonLabels.length ? addonLabels.join(", ") : "기본 구성"}`,
      `- 예상 견적 / 납기: ${minManwon}~${maxManwon}만원 · 약 ${minDays}~${maxDays}일`,
      `- 예상 연간 고정비 절감: 약 ${annualSavedManwon}만원/년 (월 구독료 0원 로컬·정적 구축 기준)`,
      `- 상세 요청 메모: ${note || "(입력 파일 형태·원하시는 결과물·희망 일정을 한 줄로 적어주세요)"}`,
      "- 견적 산출 페이지: https://aioadaa.github.io/doflow-portfolio/quote/",
    ].join("\n");
  }

  function initDom() {
    if (typeof document === "undefined") return;
    const catGroup = document.getElementById("quote-categories");
    const addonGroup = document.getElementById("quote-addons");
    if (!catGroup || !addonGroup) return;

    let state = {
      category: "automation",
      addons: ["zero_monthly_local"],
      lang: document.documentElement.lang === "en" ? "en" : "ko",
      note: "",
    };

    const elPrice = document.getElementById("est-price");
    const elDays = document.getElementById("est-days");
    const elSaved = document.getElementById("est-saved");
    const elDeliverables = document.getElementById("est-deliverables");
    const elBrief = document.getElementById("est-brief");
    const elNote = document.getElementById("quote-note");
    const elCopyBtn = document.getElementById("btn-copy-brief");
    const elCopyStatus = document.getElementById("copy-status");

    function applyStaticI18n() {
      const ko = state.lang !== "en";
      document.documentElement.lang = ko ? "ko" : "en";
      document.querySelectorAll("[data-ko][data-en]").forEach((node) => {
        node.textContent = ko ? node.getAttribute("data-ko") : node.getAttribute("data-en");
      });
      if (elNote) {
        elNote.placeholder = ko
          ? "예: 매일 아침 CSV 3개를 합쳐 중복 제거 후 엑셀로 뽑고 싶습니다."
          : "e.g., Merge 3 daily CSV exports, deduplicate rows, and generate a clean Excel summary.";
      }
      document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
        const active = btn.getAttribute("data-lang-btn") === state.lang;
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function renderOptions() {
      const lang = state.lang;
      catGroup.innerHTML = "";
      Object.values(CATEGORIES).forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "q-card" + (state.category === cat.id ? " is-active" : "");
        btn.setAttribute("aria-pressed", state.category === cat.id ? "true" : "false");
        btn.dataset.category = cat.id;
        btn.innerHTML =
          `<span class="q-card-title">${cat[lang].title}</span>` +
          `<span class="q-card-desc">${cat[lang].desc}</span>` +
          `<span class="q-card-meta mono">${
            lang === "en"
              ? `${cat.minManwon * 10}K~${cat.maxManwon * 10}K KRW · ${cat.minDays}~${cat.maxDays}d`
              : `${cat.minManwon}~${cat.maxManwon}만원 · ${cat.minDays}~${cat.maxDays}일`
          }</span>`;
        btn.addEventListener("click", () => {
          state.category = cat.id;
          render();
        });
        catGroup.appendChild(btn);
      });

      addonGroup.innerHTML = "";
      Object.values(ADDONS).forEach((addon) => {
        const checked = state.addons.includes(addon.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "q-chip" + (checked ? " is-active" : "");
        btn.setAttribute("aria-pressed", checked ? "true" : "false");
        btn.innerHTML =
          `<span>${addon[lang].label}</span>` +
          `<span class="q-chip-badge mono">${addon[lang].badge}</span>`;
        btn.addEventListener("click", () => {
          if (state.addons.includes(addon.id)) {
            state.addons = state.addons.filter((x) => x !== addon.id);
          } else {
            state.addons = state.addons.concat(addon.id);
          }
          render();
        });
        addonGroup.appendChild(btn);
      });
    }

    function renderResult() {
      const res = calculateEstimate(state);
      const en = state.lang === "en";
      if (elPrice) {
        elPrice.textContent = en
          ? `${res.minManwon * 10}K ~ ${res.maxManwon * 10}K KRW`
          : `${res.minManwon} ~ ${res.maxManwon}만원`;
      }
      if (elDays) {
        elDays.textContent = en
          ? `${res.minDays} ~ ${res.maxDays} business days`
          : `약 ${res.minDays} ~ ${res.maxDays}일`;
      }
      if (elSaved) {
        elSaved.textContent = en
          ? `~${res.annualSavedManwon * 10}K KRW / yr`
          : `연 약 ${res.annualSavedManwon}만원 절감`;
      }
      if (elDeliverables) {
        elDeliverables.innerHTML = res.deliverables.map((d) => `<li>${d}</li>`).join("");
      }
      if (elBrief) {
        elBrief.value = res.brief;
      }
    }

    function render() {
      applyStaticI18n();
      renderOptions();
      renderResult();
    }

    if (elNote) {
      elNote.addEventListener("input", () => {
        state.note = elNote.value;
        renderResult();
      });
    }

    if (elCopyBtn && elBrief) {
      elCopyBtn.addEventListener("click", async () => {
        const text = elBrief.value;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
          } else {
            elBrief.select();
            document.execCommand("copy");
          }
          if (elCopyStatus) {
            elCopyStatus.textContent = state.lang === "en" ? "Copied! Paste into Kmong or Email." : "복사 완료! 크몽·숨고·이메일에 바로 붙여넣으세요.";
          }
        } catch (_err) {
          elBrief.select();
          if (elCopyStatus) {
            elCopyStatus.textContent = state.lang === "en" ? "Selected — press Ctrl+C." : "전체 선택됨 — Ctrl+C로 복사하세요.";
          }
        }
      });
    }

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.getAttribute("data-lang-btn") === "en" ? "en" : "ko";
        render();
      });
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      const saved = localStorage.getItem("doflow-theme");
      if (saved === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        themeBtn.setAttribute("aria-pressed", "true");
      }
      themeBtn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
          document.documentElement.removeAttribute("data-theme");
          localStorage.setItem("doflow-theme", "light");
          themeBtn.setAttribute("aria-pressed", "false");
        } else {
          document.documentElement.setAttribute("data-theme", "dark");
          localStorage.setItem("doflow-theme", "dark");
          themeBtn.setAttribute("aria-pressed", "true");
        }
      });
    }

    render();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initDom);
    } else {
      initDom();
    }
  }

  return {
    CATEGORIES,
    ADDONS,
    KMONG_URL,
    GITHUB_URL,
    calculateEstimate,
  };
});
