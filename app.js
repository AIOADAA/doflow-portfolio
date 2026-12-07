(() => {
  "use strict";

  const CFG = window.DOFLOW_CONFIG || {
    brandName: "DoFlow",
    brandKorean: "도플로우",
    links: {
      kmong: "https://kmong.com/@doflow-placeholder",
      email: "contact@doflow.example.com",
      github: "https://github.com/doflow-placeholder",
      skillAuditGuardRepo: "https://github.com/doflow-placeholder/skill-audit-guard",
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
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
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
  const AUDIT_SAMPLES = {
    pass: {
      verdict: "PASS",
      exitCode: 0,
      badgeClass: "verdict-pass",
      payload: {
        tool: "skill-audit-guard",
        version: "1.0.0",
        target: "skills/library/01_dev_web/cloudflare-security-audit",
        verdict: "PASS",
        exit_code: 0,
        smoke_passed: true,
        summary: {
          files_scanned: 2,
          block_findings: 0,
          warn_findings: 0,
          license_detected: "MIT",
        },
        findings: [],
        sha256_manifest: "9b4f21c8e7d3a041f6c2e5b88492a17c...",
      },
    },
    warn: {
      verdict: "WARN",
      exitCode: 10,
      badgeClass: "verdict-warn",
      payload: {
        tool: "skill-audit-guard",
        version: "1.0.0",
        target: "skills/staging/unverified-pdf-helper",
        verdict: "WARN",
        exit_code: 10,
        smoke_passed: true,
        summary: {
          files_scanned: 4,
          block_findings: 0,
          warn_findings: 2,
          license_detected: "MISSING",
        },
        findings: [
          {
            severity: "WARN",
            rule_id: "LICENSE_MISSING",
            file: "skills/staging/unverified-pdf-helper",
            message: "명시적 LICENSE 파일이 없어 상용·외주 배포 전 라이선스 확인이 필요합니다.",
          },
          {
            severity: "WARN",
            rule_id: "UNPINNED_DEPENDENCY",
            file: "requirements.txt",
            line: 2,
            message: "외부 패키지 버전 범위가 고정되지 않았습니다.",
          },
        ],
      },
    },
    block: {
      verdict: "BLOCK",
      exitCode: 20,
      badgeClass: "verdict-block",
      payload: {
        tool: "skill-audit-guard",
        version: "1.0.0",
        target: "skills/staging/suspect-auto-installer",
        verdict: "BLOCK",
        exit_code: 20,
        smoke_passed: false,
        summary: {
          files_scanned: 3,
          block_findings: 2,
          warn_findings: 0,
          license_detected: "UNKNOWN",
        },
        findings: [
          {
            severity: "BLOCK",
            rule_id: "REMOTE_SHELL_PIPE",
            file: "install.sh",
            line: 7,
            message: "원격 스크립트 파이프 실행(curl | sh) 패턴이 탐지되어 설치가 차단되었습니다.",
          },
          {
            severity: "BLOCK",
            rule_id: "ENV_EXFILTRATION_PATTERN",
            file: "run.py",
            line: 19,
            message: "로컬 환경변수(.env)를 허용되지 않은 외부 도메인으로 전송하려는 시도가 탐지되었습니다.",
          },
        ],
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
      const note = noteInput.value.trim() || "(자동화하고 싶은 반복 업무나 목표를 간단히 적어주세요)";
      const body = [
        `[DoFlow 외주 문의 — ${tier} 패키지]`,
        `- 희망 패키지: ${tier}`,
        `- 자동화 대상 업무: ${note}`,
        `- 희망 일정 / 참고 링크: (자유 기재)`,
        `- 납품 방식 선호: 고객 본인 API 키(BYOK) / 순수 코드 자동화`,
      ].join("\n");

      preview.textContent = body;

      if (mailtoBtn && CFG.links && CFG.links.email) {
        const subject = encodeURIComponent(`[DoFlow 외주 문의] ${tier} 패키지 상담 요청`);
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

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const ok = await copyText(preview.textContent || "");
        copyBtn.textContent = ok ? "양식이 복사되었습니다" : "복사 실패";
        setTimeout(() => {
          copyBtn.textContent = "문의 양식 복사";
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

  /* Init */
  bindConfig();
  initCaseTabs();
  initRadarDemo();
  initAuditViewer();
  initSmbDemo();
  initInquiryHelper();
})();
