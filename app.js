(() => {
  "use strict";

  const CFG = window.DOFLOW_CONFIG || {
    brandName: "DoFlow",
    brandKorean: "도플로우",
    links: {
      kakao: "https://open.kakao.com/o/sscR9h0i",
      kmong: "https://kmong.com",
      email: "dohyeon2233@naver.com",
      github: "https://github.com/AIOADAA",
      skillAuditGuardRepo: "https://github.com/AIOADAA/skill-audit-guard",
    },
    responseTime: "평일 기준 12시간 이내 1차 회신",
    copyrightYear: "2026",
  };

  /* ------------------------------------------------------------------------
     1. Bind config.js links & text placeholders across the document
     ------------------------------------------------------------------------ */
  function bindConfig() {
    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const key = el.getAttribute("data-config-href");
      if (key && CFG.links && CFG.links[key]) {
        el.setAttribute("href", CFG.links[key]);
      }
    });

    document.querySelectorAll("[data-config-mailto]").forEach((el) => {
      const key = el.getAttribute("data-config-mailto");
      if (key && CFG.links && CFG.links[key]) {
        el.setAttribute("href", `mailto:${CFG.links[key]}`);
      }
    });

    document.querySelectorAll("[data-config-text]").forEach((el) => {
      const key = el.getAttribute("data-config-text");
      if (key && CFG.links && CFG.links[key]) {
        el.textContent = CFG.links[key];
      }
    });

    const slaEl = document.getElementById("contact-sla");
    if (slaEl && CFG.responseTime) {
      slaEl.textContent = CFG.responseTime;
    }

    const yearEl = document.getElementById("copyright-year");
    if (yearEl && CFG.copyrightYear) {
      yearEl.textContent = CFG.copyrightYear;
    }
  }

  /* ------------------------------------------------------------------------
     2. Representative Case Tabs (Accessible Keyboard + Click)
     ------------------------------------------------------------------------ */
  function initCaseTabs() {
    const tabs = Array.from(document.querySelectorAll("[data-case-tab]"));
    const panels = Array.from(document.querySelectorAll("[data-case-panel]"));

    function activateTab(tabId) {
      tabs.forEach((tab) => {
        const active = tab.getAttribute("data-case-tab") === tabId;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });

      panels.forEach((panel) => {
        const active = panel.getAttribute("data-case-panel") === tabId;
        panel.hidden = !active;
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        activateTab(tab.getAttribute("data-case-tab"));
      });
      tab.addEventListener("keydown", (e) => {
        const forward = e.key === "ArrowRight" || e.key === "ArrowDown";
        const backward = e.key === "ArrowLeft" || e.key === "ArrowUp";
        if (forward || backward) {
          e.preventDefault();
          const next = forward ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
          tabs[next].focus();
          activateTab(tabs[next].getAttribute("data-case-tab"));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Case 01 Interactive Pipeline Preview (Radar Harness)
     ------------------------------------------------------------------------ */
  const RADAR_STEPS = {
    collect: {
      rows: [
        ["SOURCE_POOL", "공개 RSS · Atom · 지자체/기관 공고 게시판 22종 (로그인 불필요)"],
        ["GUARDRAIL", "고정 도메인 화이트리스트 + SHA-256 콘텐츠 해시 중복 제거"],
        ["SCHEDULE", "cron + flock 동시 실행 잠금 (서버 메모리 256MB 미만)"],
      ],
      callout: "비공개 페이지나 인증 우회 없이 허용된 공개 피드만 주기적으로 수집해 차단 리스크를 제거합니다.",
    },
    brief: {
      rows: [
        ["TITLE", "[공고] 2026 지역 ICT·AI 창업 지원사업 모집 (D-6)"],
        ["3-LINE_BRIEF", "1) 최대 1,500만원 사업화 자금 지원 / 2) 예비·초기 3년 미만 대상 / 3) 온라인 서류 접수"],
        ["TRAP_CHECK", "주의: 자부담금 10% 현금 매칭 조건 및 마감일 17:00 엄수 필요"],
      ],
      callout: "무료 티어 Fail-Closed 게이트웨이가 핵심 혜택과 함정 조항만 구조화해 불필요한 읽는 시간을 줄입니다.",
    },
    approve: {
      rows: [
        ["CHANNEL", "#공모전-지원사업 / #외주-자동화스카우트 자동 분류 발송"],
        ["ACTION_UI", "[할 일 등록] · [D-7 해지 알림] · [관심 없음(ACK)] 1클릭 버튼"],
        ["SYNC_RESULT", "클릭 즉시 SQLite DB 저장 → #hermes-관제 고정 보드 자동 갱신"],
      ],
      callout: "별도 웹 어드민에 접속하지 않고 디스코드 메시지에서 버튼 한 번으로 의사결정과 기록을 완료합니다.",
    },
  };

  function initRadarDemo() {
    const out = document.getElementById("radar-demo-output");
    const btns = Array.from(document.querySelectorAll("[data-radar-step]"));
    if (!out || !btns.length) return;

    function render(key) {
      const data = RADAR_STEPS[key] || RADAR_STEPS.collect;
      const dl = document.createElement("dl");
      dl.className = "demo-kv";
      data.rows.forEach(([k, v]) => {
        const row = document.createElement("div");
        row.className = "demo-kv-row";
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = v;
        row.append(dt, dd);
        dl.appendChild(row);
      });

      const callout = document.createElement("p");
      callout.className = "demo-callout";
      callout.textContent = data.callout;

      out.replaceChildren(dl, callout);
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-radar-step");
        btns.forEach((b) => b.classList.toggle("is-active", b === btn));
        render(key);
      });
    });

    render("collect");
  }

  /* ------------------------------------------------------------------------
     4. Case 02 Interactive skill-audit-guard JSON Report Viewer
     ------------------------------------------------------------------------ */
  /* skill-audit-guard CLI 출력(JSON)과 같은 키 구성. 종료 코드: PASS 0 / WARN 1 / BLOCK 2 */
  const AUDIT_SAMPLES = {
    pass: {
      verdict: "PASS",
      exitCode: 0,
      badgeClass: "verdict-pass",
      payload: {
        verdict: "PASS",
        score: 0,
        findings: [],
        sha256: "9b4f21c8e7d3a041f6c2e5b88492a17c3d5e8f0a1b2c4d6e7f8091a2b3c4d5e6",
        smoke_passed: true,
        candidate: true,
      },
    },
    warn: {
      verdict: "WARN",
      exitCode: 1,
      badgeClass: "verdict-warn",
      payload: {
        verdict: "WARN",
        score: 30,
        findings: [
          { rule: "license-review", path: "LICENSE", line: 1, severity: "WARN" },
          { rule: "unlocked-dependency", path: "requirements.txt", line: 2, severity: "WARN" },
        ],
        sha256: "41c7a09e55d2b8f3a6e1c04d97b25f8e0a3d6c19b7e4f2a85d0c3b61e9f7a284",
        smoke_passed: false,
        candidate: false,
      },
    },
    block: {
      verdict: "BLOCK",
      exitCode: 2,
      badgeClass: "verdict-block",
      payload: {
        verdict: "BLOCK",
        score: 100,
        findings: [
          { rule: "remote-shell", path: "install.sh", line: 7, severity: "BLOCK" },
          { rule: "private-files", path: "run.py", line: 19, severity: "BLOCK" },
        ],
        sha256: "e03b7d1f94a5c2086d7e3b4a1f95c0d28a6e7b3c4d51f0a9e8b2c6d7a3f41095",
        smoke_passed: false,
        candidate: false,
      },
    },
  };
  function initAuditViewer() {
    const viewer = document.getElementById("audit-json-viewer");
    const badge = document.getElementById("audit-verdict-badge");
    const exitEl = document.getElementById("audit-exit-code");
    const copyBtn = document.getElementById("copy-audit-json");
    const btns = Array.from(document.querySelectorAll("[data-audit-sample]"));
    if (!viewer || !badge || !exitEl || !btns.length) return;

    let currentJsonText = "";

    function render(sampleKey) {
      const sample = AUDIT_SAMPLES[sampleKey] || AUDIT_SAMPLES.pass;
      currentJsonText = JSON.stringify(sample.payload, null, 2);
      viewer.textContent = currentJsonText;

      badge.textContent = `VERDICT: ${sample.verdict}`;
      badge.className = `verdict-badge mono ${sample.badgeClass}`;
      exitEl.textContent = `exit_code=${sample.exitCode}`;
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-audit-sample");
        btns.forEach((b) => b.classList.toggle("is-active", b === btn));
        render(key);
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const ok = await copyText(currentJsonText);
        copyBtn.textContent = ok ? "복사됨" : "복사 실패";
        setTimeout(() => {
          copyBtn.textContent = "JSON 복사";
        }, 1600);
      });
    }

    render("pass");
  }

  /* ------------------------------------------------------------------------
     5. Case 03 Interactive SMB Workflow Comparison
     ------------------------------------------------------------------------ */
  const SMB_CASES = {
    excel: {
      rows: [
        ["BEFORE", "거래처별 주문서·엑셀 15개 수작업 복사·붙여넣기 (주 4~5시간 소요)"],
        ["AFTER", "폴더에 파일 넣기 → 10초 내 통합 정산 시트 생성 + 누락·오류 행 자동 표시"],
        ["DELIVERY", "순수 Python 실행 스크립트 (API 비용 0원 · 고객 PC 로컬 처리)"],
      ],
      callout: "민감한 매출·거래처 파일이 외부 서버로 나가지 않고 고객 PC 내부에서만 처리됩니다.",
    },
    alert: {
      rows: [
        ["BEFORE", "무료 체험 해지일·계약 갱신·지원사업 마감일을 놓쳐 불필요한 과금 발생"],
        ["AFTER", "D-7 / D-3 / 당일 자동 알림 + 완료 처리 전까지 반복 리마인드"],
        ["DELIVERY", "SQLite 경량 일정 DB + 디스코드/슬랙/이메일 웹훅 (BYOK 선택)"],
      ],
      callout: "한 번 세팅하면 추가 월 구독료 없이 팀 메신저나 개인 메일로 정확한 마감 알림을 받습니다.",
    },
    scrape: {
      rows: [
        ["BEFORE", "경쟁사 가격·공고 게시판·리뷰를 매일 브라우저에서 직접 열어 확인"],
        ["AFTER", "매일 오전 09:00 신규 변경분만 추출해 표(CSV/Markdown)와 요약 리포트 발송"],
        ["DELIVERY", "공개 페이지 정적 파서 + 변경 감지 스냅샷 + 유지보수 셀렉터 가이드"],
      ],
      callout: "사이트 구조가 바뀌어도 빠르게 대응할 수 있도록 셀렉터 설정을 외부 파일로 분리해 납품합니다.",
    },
  };

  function initSmbDemo() {
    const out = document.getElementById("smb-demo-output");
    const btns = Array.from(document.querySelectorAll("[data-smb-type]"));
    if (!out || !btns.length) return;

    function render(key) {
      const data = SMB_CASES[key] || SMB_CASES.excel;
      const dl = document.createElement("dl");
      dl.className = "demo-kv";
      data.rows.forEach(([k, v]) => {
        const row = document.createElement("div");
        row.className = "demo-kv-row";
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = v;
        row.append(dt, dd);
        dl.appendChild(row);
      });

      const callout = document.createElement("p");
      callout.className = "demo-callout";
      callout.textContent = data.callout;

      out.replaceChildren(dl, callout);
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-smb-type");
        btns.forEach((b) => b.classList.toggle("is-active", b === btn));
        render(key);
      });
    });

    render("excel");
  }

  /* ------------------------------------------------------------------------
     6. Pricing Tier Selector -> Inquiry Template Generator
     ------------------------------------------------------------------------ */
  function initInquiryHelper() {
    const tierSelect = document.getElementById("inquiry-tier");
    const noteInput = document.getElementById("inquiry-note");
    const preview = document.getElementById("inquiry-preview");
    const copyBtn = document.getElementById("copy-inquiry-btn");
    const mailtoBtn = document.getElementById("open-mailto-btn");

    if (!tierSelect || !noteInput || !preview) return;

    function updateTemplate() {
      const tier = tierSelect.value;
      const isEn = window.DOFLOW_I18N && window.DOFLOW_I18N.getLang() === "en";
      const note =
        noteInput.value.trim() ||
        (isEn
          ? "(Briefly describe the repetitive workflow or goal)"
          : "(자동화하고 싶은 반복 업무나 목표를 간단히 적어주세요)");
      const body = isEn
        ? [
            `[DoFlow Project Inquiry — ${tier} Package]`,
            `- Package: ${tier}`,
            `- Target workflow: ${note}`,
            `- Timeline / Reference URL: (optional)`,
            `- Delivery preference: Client BYOK / Pure code automation`,
          ].join("\n")
        : [
            `[DoFlow 외주 문의 — ${tier} 패키지]`,
            `- 희망 패키지: ${tier}`,
            `- 자동화 대상 업무: ${note}`,
            `- 희망 일정 / 참고 링크: (자유 기재)`,
            `- 납품 방식 선호: 고객 본인 API 키(BYOK) / 순수 코드 자동화`,
          ].join("\n");

      preview.textContent = body;

      if (mailtoBtn && CFG.links && CFG.links.email) {
        const subject = encodeURIComponent(
          isEn ? `[DoFlow Inquiry] ${tier} Package Consultation` : `[DoFlow 외주 문의] ${tier} 패키지 상담 요청`
        );
        const encodedBody = encodeURIComponent(body);
        mailtoBtn.setAttribute("href", `mailto:${CFG.links.email}?subject=${subject}&body=${encodedBody}`);
      }
    }

    document.querySelectorAll("[data-select-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tier = btn.getAttribute("data-select-tier");
        if (tier) {
          tierSelect.value = tier;
          updateTemplate();
        }
        const contactEl = document.getElementById("contact");
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: "smooth" });
        }
        noteInput.focus({ preventScroll: true });
      });
    });

    tierSelect.addEventListener("change", updateTemplate);
    noteInput.addEventListener("input", updateTemplate);
    window.addEventListener("doflow:langchange", updateTemplate);

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const isEn = window.DOFLOW_I18N && window.DOFLOW_I18N.getLang() === "en";
        const ok = await copyText(preview.textContent || "");
        copyBtn.textContent = ok
          ? isEn ? "Draft copied" : "양식이 복사되었습니다"
          : isEn ? "Copy failed" : "복사 실패";
        setTimeout(() => {
          const curEn = window.DOFLOW_I18N && window.DOFLOW_I18N.getLang() === "en";
          copyBtn.textContent = curEn ? "Copy Inquiry Draft" : "문의 양식 복사";
        }, 1800);
      });
    }

    updateTemplate();
  }

  /* ------------------------------------------------------------------------
     Utility: Safe Clipboard Copy with Fallback
     ------------------------------------------------------------------------ */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback below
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

  /* ------------------------------------------------------------------------
     6. Studio Showcase Auto-Slider (OFFSET/ONGI Stage) + Lightbox + Scroll Reveal
     ------------------------------------------------------------------------ */
  const SHOWCASE_META = [
    {
      project: "skill-audit-guard v4.3.0",
      category: "AI 에이전트 스킬 · MCP 심층 보안 감사",
      metric: "640/640 F1 1.000 · 180 PASS + 15 subtests · 70규칙 · 자동 정화(--autofix) · 11모노레포(244번들)",
      ops: "MIT · CycloneDX 1.5 · HTML 2.0 · MCP 비주얼 인스펙터",
      href: "./scanner/",
      cta: "보안 스캐너 체험 ↗",
    },
    {
      project: "DoFlow CTF & Security Workbench",
      category: "보안 분석 · 취약점 진단 · 오답노트 스튜디오",
      metric: "CyberChef 파이프라인 · JWT alg:none · Pwn/De Bruijn",
      ops: "100% 브라우저 로컬 · 다크/라이트 모드 · JSON 백업",
      href: "./workbench/",
      cta: "보안 워크벤치 열기 ↗",
    },
    {
      project: "StoryShorts Pro",
      category: "Windows AI 유튜브 썰·사연 쇼츠 제작 앱",
      metric: "3인 멀티 성우(한/영/일) · 3색 자막 · 1080×1920 MP4",
      ops: "로컬 렌더링 · CMD 창 없는 GUI · 시연 영상 3편 공개",
      href: "./storyshorts/",
      cta: "시연 영상 3편 보기 ↗",
    },
    {
      project: "QuantLab Pro",
      category: "퀀트 백테스트 · 과최적화 검증 터미널",
      metric: "8전략 프리셋 · 2D 히트맵 · 몬테카를로 500회",
      ops: "월 서버비 0원 · 로컬 실행 · 외부 전송 0건",
      href: "./quantlab/",
      cta: "사례 · 라이브 체험 ↗",
    },
  ];

  function initStudioShowcase() {
    const viewport = document.getElementById("showcase-viewport");
    const slides = Array.from(document.querySelectorAll("#showcase-slides .studio-slide"));
    const tabs = Array.from(document.querySelectorAll(".studio-tab[data-goto]"));
    const counter = document.getElementById("showcase-index");
    const zoomBtn = document.getElementById("showcase-zoom-btn");
    if (!viewport || !slides.length) return;

    const metaProject = document.getElementById("meta-project");
    const metaCategory = document.getElementById("meta-category");
    const metaMetric = document.getElementById("meta-metric");
    const metaOps = document.getElementById("meta-ops");
    const metaLink = document.getElementById("meta-live-link");

    let current = 0;
    let timer = null;
    const INTERVAL_MS = 5500;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function goTo(idx) {
      current = (idx + slides.length) % slides.length;
      slides.forEach((el, i) => el.classList.toggle("is-active", i === current));
      tabs.forEach((btn, i) => {
        const active = i === current;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
        const bar = btn.querySelector("i");
        if (bar && active) {
          bar.style.animation = "none";
          void bar.offsetWidth;
          bar.style.animation = "";
        }
      });
      if (counter) {
        counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      }
      const meta = SHOWCASE_META[current];
      if (meta) {
        if (metaProject) metaProject.textContent = meta.project;
        if (metaCategory) metaCategory.textContent = meta.category;
        if (metaMetric) metaMetric.textContent = meta.metric;
        if (metaOps) metaOps.textContent = meta.ops;
        if (metaLink) {
          metaLink.setAttribute("href", meta.href);
          metaLink.textContent = meta.cta;
        }
      }
    }

    function startTimer() {
      if (prefersReduced) return;
      stopTimer();
      timer = setInterval(() => goTo(current + 1), INTERVAL_MS);
    }

    function stopTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        goTo(Number(btn.getAttribute("data-goto") || 0));
        startTimer();
      });
    });

    viewport.addEventListener("mouseenter", () => {
      viewport.classList.add("is-paused");
      stopTimer();
    });
    viewport.addEventListener("mouseleave", () => {
      viewport.classList.remove("is-paused");
      startTimer();
    });

    const slidesBox = document.getElementById("showcase-slides");
    const openCurrent = () => {
      const activeSlide = slides[current];
      if (activeSlide && window.__openStudioLightbox) {
        window.__openStudioLightbox(activeSlide);
      }
    };
    if (slidesBox) slidesBox.addEventListener("click", openCurrent);
    if (zoomBtn) zoomBtn.addEventListener("click", (e) => { e.stopPropagation(); openCurrent(); });

    goTo(0);
    startTimer();
  }

  function initGalleryAndLightbox() {
    const filterBtns = Array.from(document.querySelectorAll("[data-gallery-filter]"));
    const tiles = Array.from(document.querySelectorAll("#studio-gallery-grid .gallery-tile"));
    const modal = document.getElementById("studio-lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const titleEl = document.getElementById("lightbox-title");
    const capEl = document.getElementById("lightbox-caption");
    const countEl = document.getElementById("lightbox-counter");
    const hrefEl = document.getElementById("lightbox-href");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-gallery-filter");
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        tiles.forEach((tile, idx) => {
          const match = cat === "all" || tile.getAttribute("data-cat") === cat;
          tile.hidden = !match;
          if (match) {
            tile.classList.remove("is-filtering");
            tile.style.animationDelay = `${(idx % 5) * 40}ms`;
            void tile.offsetWidth;
            tile.classList.add("is-filtering");
          }
        });
      });
    });

    if (!modal || !tiles.length) return;
    let activeIdx = 0;

    function renderLightbox(idx) {
      activeIdx = (idx + tiles.length) % tiles.length;
      const item = tiles[activeIdx];
      if (imgEl) {
        imgEl.src = item.getAttribute("data-lightbox-src") || "";
        imgEl.alt = item.getAttribute("data-lightbox-title") || "";
      }
      if (titleEl) titleEl.textContent = item.getAttribute("data-lightbox-title") || "";
      if (capEl) capEl.textContent = item.getAttribute("data-lightbox-caption") || "";
      if (countEl) countEl.textContent = `${activeIdx + 1} / ${tiles.length}`;
      if (hrefEl) hrefEl.setAttribute("href", item.getAttribute("data-lightbox-href") || "./");
    }

    function openLightboxByEl(sourceEl) {
      const src = sourceEl.getAttribute("data-lightbox-src");
      const found = tiles.findIndex((t) => t.getAttribute("data-lightbox-src") === src);
      renderLightbox(found >= 0 ? found : 0);
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    window.__openStudioLightbox = openLightboxByEl;

    tiles.forEach((tile) => {
      const trigger = tile.querySelector(".gallery-zoom-trigger") || tile;
      trigger.addEventListener("click", () => openLightboxByEl(tile));
    });

    /* Header Category Dropdowns (Touch / Click accessible) */
    const drops = Array.from(document.querySelectorAll(".nav-dropdown"));
    drops.forEach((dd) => {
      const btn = dd.querySelector(".nav-drop-btn");
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !dd.classList.contains("is-open");
        drops.forEach((other) => {
          other.classList.remove("is-open");
          const ob = other.querySelector(".nav-drop-btn");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          dd.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
    document.addEventListener("click", () => {
      drops.forEach((dd) => {
        dd.classList.remove("is-open");
        const btn = dd.querySelector(".nav-drop-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    });

    modal.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    if (prevBtn) prevBtn.addEventListener("click", () => renderLightbox(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => renderLightbox(activeIdx + 1));

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightbox(activeIdx - 1);
      if (e.key === "ArrowRight") renderLightbox(activeIdx + 1);
    });
  }

  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    const header = document.querySelector(".site-header");
    if (!bar && !header) return;
    let ticking = false;

    function update() {
      ticking = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      if (bar) bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  function initKineticInteractions() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1) Interactive clickable DOFLOW wordmark letters (subtle editorial wave)
    const wm = document.querySelector(".studio-wordmark");
    if (wm && !wm.dataset.split) {
      const raw = (wm.textContent || "").trim();
      wm.dataset.split = "1";
      wm.setAttribute("aria-label", raw);
      wm.textContent = "";
      Array.from(raw).forEach((ch, idx) => {
        const span = document.createElement("span");
        span.className = "wm-char";
        span.textContent = ch;
        span.style.animationDelay = `${idx * 45}ms`;
        wm.appendChild(span);
      });
      wm.addEventListener("click", () => {
        if (prefersReduced) return;
        wm.classList.remove("is-waving");
        void wm.offsetWidth;
        wm.classList.add("is-waving");
      });
    }

    // 2) Tactile click pop on emphasized text & KPI figures
    document.querySelectorAll(".hero-title em, .figure-num").forEach((el) => {
      el.addEventListener("click", () => {
        if (prefersReduced) return;
        el.classList.remove("is-popping");
        void el.offsetWidth;
        el.classList.add("is-popping");
      });
    });

    // 3) Smooth KPI count-up once when scrolled into view
    const figuresList = document.querySelector(".figures");
    if (figuresList && "IntersectionObserver" in window && !prefersReduced) {
      const animateCount = (el, target, prefix, suffix) => {
        const start = performance.now();
        const dur = 760;
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = Math.round(target * eased);
          el.innerHTML = `${prefix}${val}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };

      const fio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            fio.disconnect();
            const nums = Array.from(figuresList.querySelectorAll(".figure-num"));
            nums.forEach((numEl) => {
              const html = numEl.innerHTML.trim();
              if (/^120\/120$/.test(html)) {
                animateCount(numEl, 120, "", "/120");
              } else if (/^130<small>/.test(html)) {
                animateCount(numEl, 130, "", "<small> PASS</small>");
              } else if (/^88<small>/.test(html)) {
                animateCount(numEl, 88, "", "<small> PASS</small>");
              } else if (/^80\/80$/.test(html)) {
                animateCount(numEl, 80, "", "/80");
              } else if (/^74<small>/.test(html)) {
                const suffix = html.slice(2);
                animateCount(numEl, 74, "", suffix);
              } else if (/^[5-9]<small>/.test(html)) {
                const targetNum = Number(html[0]);
                const suffix = html.slice(1);
                animateCount(numEl, targetNum, "", suffix);
              }
            });
          });
        },
        { threshold: 0.25 }
      );
      fio.observe(figuresList);
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const root = document.documentElement;
    const apply = (mode) => {
      const dark = mode === "dark";
      root.setAttribute("data-theme", dark ? "dark" : "light");
      if (btn) {
        btn.setAttribute("aria-pressed", dark ? "true" : "false");
        btn.setAttribute("aria-label", dark ? "라이트 모드로 전환" : "다크 모드로 전환");
      }
    };
    let initial = "light";
    try {
      const saved = localStorage.getItem("doflow-theme");
      if (saved === "dark" || saved === "light") initial = saved;
    } catch (_) {}
    apply(initial);
    if (btn) {
      btn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next);
        try {
          localStorage.setItem("doflow-theme", next);
        } catch (_) {}
      });
    }
  }

  function initScrollReveal() {
    const targets = Array.from(
      document.querySelectorAll(
        ".track-card, .eng-card, .deep-dive-drawer, .plan, .row-step, .contact-copy, .inquiry-box, .section-head"
      )
    );
    if (!targets.length || !("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const vh = window.innerHeight || 900;
    const belowFold = targets.filter((el) => el.getBoundingClientRect().top > vh - 10);
    if (!belowFold.length) return;

    document.documentElement.classList.add("js-reveal-ready");
    belowFold.forEach((el, idx) => {
      el.setAttribute("data-reveal", "");
      el.style.transitionDelay = `${(idx % 4) * 70}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -15px 0px" }
    );

    belowFold.forEach((el) => io.observe(el));
  }

  /* Init */
  bindConfig();
  initThemeToggle();
  initScrollProgress();
  initKineticInteractions();
  initStudioShowcase();
  initGalleryAndLightbox();
  initScrollReveal();
  initCaseTabs();
  initRadarDemo();
  initAuditViewer();
  initSmbDemo();
  initInquiryHelper();
})();
