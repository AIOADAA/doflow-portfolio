(() => {
  "use strict";

  const THREATS = [
    {
      id: "T-01",
      severity: "CRITICAL",
      group: "high",
      ko: {
        threatTitle: "원격 명령 승인 우회 및 재사용",
        threatDesc: "채팅 봇이나 웹훅 채널에서 제3자 메시지 또는 중복 클릭을 통해 의도하지 않은 원격 작업·배포가 실행될 위험.",
        controlTitle: "고정 허용 목록 + 소유자 전용 원자적 1회 승인 토큰",
        controlDesc: "실행 가능한 액션은 코드에 고정된 허용 목록(Allowlist)으로만 제한하고, 소유자 ID 검증과 SQLite 원자적 소비(1회용 TTL 토큰)를 통과한 요청만 실행합니다.",
        proof: "통제 검증: 소유자 외 거부 · 동일 토큰 재전송 시 409 차단",
      },
      en: {
        threatTitle: "Remote Command Approval Bypass & Replay",
        threatDesc: "Risk of unauthorized or replayed remote actions triggered via chat channels or webhook endpoints.",
        controlTitle: "Fixed Allowlist + Owner-Only Atomic One-Time Approval Token",
        controlDesc: "Executable actions are strictly bounded to a static allowlist and require owner identity verification plus an atomic single-use TTL token consumed in SQLite.",
        proof: "Verification: Non-owner rejected · Token replay blocked (409)",
      },
    },
    {
      id: "T-02",
      severity: "CRITICAL",
      group: "high",
      ko: {
        threatTitle: ".env 셸 로딩 인젝션",
        threatDesc: "배포 스크립트에서 source .env 로 환경변수를 불러올 때 값 안에 포함된 명령 치환($(...), 백틱)이 셸에서 실행될 위험.",
        controlTitle: "데이터 전용 키=값 파서 전환 + 시크릿 가드",
        controlDesc: "셸 평가 없이 단순 키=값 데이터 전용 파서로만 설정을 읽으며, 배포 전 가드 스크립트가 금지된 유료 카드 키·기관 계정 패턴을 정적 차단합니다.",
        proof: "통제 검증: 셸 메타문자 비실행 · 금지 키 패턴 탐지 시 배포 중단",
      },
      en: {
        threatTitle: ".env Shell Evaluation Injection",
        threatDesc: "Risk of arbitrary command execution via command substitution ($(...), backticks) when sourcing .env in shell scripts.",
        controlTitle: "Data-Only Key=Value Parser + Pre-Deploy Secret Guard",
        controlDesc: "Configuration is parsed strictly as inert key=value data without shell evaluation, paired with a pre-deploy guard blocking paid-card and institutional credentials.",
        proof: "Verification: Shell metacharacters inert · Forbidden key patterns fail closed",
      },
    },
    {
      id: "T-03",
      severity: "HIGH",
      group: "high",
      ko: {
        threatTitle: "Docker 빌드 컨텍스트 시크릿 유입",
        threatDesc: "컨테이너 빌드 시 로컬 .env, 개인 키, SQLite DB, 백업 아카이브가 이미지 레이어에 섞여 노출될 위험.",
        controlTitle: "기본 전체 차단(*) 후 파일별 .dockerignore 허용 목록",
        controlDesc: "빌드 컨텍스트 전체를 기본 거부(*)한 뒤 빌드에 꼭 필요한 소스 파일만 명시적 허용(!)으로 열어 이미지 레이어 내 시크릿 혼입을 원천 차단합니다.",
        proof: "통제 검증: 이미지 레이어 내 .env / secrets / *.db 0건 확인",
      },
      en: {
        threatTitle: "Secret Leakage into Docker Build Context",
        threatDesc: "Risk of local .env files, private keys, SQLite databases, or backups being baked into container image layers.",
        controlTitle: "Deny-All (*) Default with Explicit Per-File .dockerignore Allowlist",
        controlDesc: "The build context ignores everything by default (*) and explicitly allowlists (!) only required runtime source files so secrets never enter the daemon.",
        proof: "Verification: 0 .env / secrets / *.db artifacts inside built images",
      },
    },
    {
      id: "T-04",
      severity: "HIGH",
      group: "high",
      ko: {
        threatTitle: "외부 자료 간접 프롬프트 인젝션",
        threatDesc: "수집한 공고문·웹페이지·외부 문서 안에 숨겨진 악성 지시문이 에이전트의 시스템 규칙이나 도구 호출을 탈취할 위험.",
        controlTitle: "system 고정 정책과 user 참고 데이터·채널 격리",
        controlDesc: "신뢰할 수 없는 외부 본문은 항상 비특권 user 데이터 경계로만 전달하고, 요약 전용 모델 호출에는 도구 실행 권한을 부여하지 않아 채널을 물리적으로 분리합니다.",
        proof: "통제 검증: 요약 파이프라인 도구 권한 0 · 승인 없는 외부 실행 불가",
      },
      en: {
        threatTitle: "Indirect Prompt Injection via External Content",
        threatDesc: "Risk of untrusted web pages, announcements, or documents hijacking agent instructions or invoking unintended tools.",
        controlTitle: "Immutable system Policy + Isolated user Data & Channel Boundary",
        controlDesc: "Untrusted external text is strictly confined to unprivileged user data payloads, and summarization routes run with zero tool-calling privileges.",
        proof: "Verification: 0 tool permissions on intake · No autonomous external execution",
      },
    },
    {
      id: "T-05",
      severity: "MEDIUM",
      group: "medium",
      ko: {
        threatTitle: "무료 API 게이트웨이 의도치 않은 과금 전환",
        threatDesc: "무료 티어 한도 초과나 모델 가격 정책 변경 시 자동으로 유료 모델이 호출되어 예상치 못한 요금이 발생할 위험.",
        controlTitle: "Fail-Closed 기본 잠금 + 1회 검증 기반 기간 한정 부여",
        controlDesc: "신용카드 미등록 확인과 1회 프로브를 통과해 무결성 해시(zero_billing_proof)가 발급된 공급자만 30일 기한으로 열리며, 미검증 경로는 503으로 즉시 차단합니다.",
        proof: "통제 검증: 미검증 공급자 503 Fail-Closed · 일일 호출 상한 원장 기록",
      },
      en: {
        threatTitle: "Unintended Billing on Free API Gateway",
        threatDesc: "Risk of silent fallback to paid models when free-tier quotas exhaust or provider pricing changes.",
        controlTitle: "Fail-Closed Default Lock + Time-Bounded Verified Grants",
        controlDesc: "Only providers passing no-card attestation and a live zero-cost probe receive a 30-day signed grant; all unverified routes fail closed with HTTP 503.",
        proof: "Verification: Unverified routes return 503 · Daily SQLite call ledger",
      },
    },
    {
      id: "T-06",
      severity: "MEDIUM",
      group: "medium",
      ko: {
        threatTitle: "외부 에이전트 스킬 · MCP 공급망 악성 코드",
        threatDesc: "커뮤니티에서 가져온 SKILL.md나 MCP 서버에 원격 셸 실행, 유사문자 스푸핑, Base64 밀반입, 비암호화 전송, 사후 변조(러그풀)가 포함될 위험.",
        controlTitle: "격리 staging 폴더 + skill-audit-guard v3.0.0 정적 게이트",
        controlDesc: "모든 외부 스킬·MCP 서버는 staging 격리 단계에서 Python AST 오염 추적, 45개 내장 규칙(타이포스쿼팅·MCP inputSchema 포함), SHA-256 안티-러그풀 락파일, SBOM/SARIF 감사를 통과(PASS)하기 전까지 본체 창고에 설치하지 않습니다.",
        proof: "통제 검증: v3.0.0 300/300 (F1 1.000 · 126 PASS + 15 subtests · 야생 5모노레포 실증)",
      },
      en: {
        threatTitle: "Malicious Supply Chain in External Agent Skills & MCP",
        threatDesc: "Risk of third-party SKILL.md files or MCP servers containing curl-to-shell pipes, homoglyph spoofing, Base64 smuggling, unencrypted transport, or post-approval rug-pull drift.",
        controlTitle: "Isolated Staging Folder + skill-audit-guard v3.0.0 Static Gate",
        controlDesc: "External skills and MCP servers remain quarantined in staging until Python AST Taint Analysis, 45 built-in rules (incl. dependency typosquatting & MCP inputSchema smuggling), SHA-256 lockfiles, and SBOM/SARIF audits return PASS.",
        proof: "Verification: v3.0.0 300/300 (F1 1.000 · 126 PASS + 15 subtests · 5 live vendor monorepos)",
      },
    },
  ];

  const EN = {
    "meta.title": "Security Architecture Case Study — DoFlow v4.1 White-Box Hardening",
    "hdr.sub": "Security Architecture",
    "nav.home": "Portfolio",
    "nav.security": "Security",
    "nav.demo": "Reconciler",
    "nav.scanner": "Skill Scanner",
    "nav.workbench": "Workbench",
    "nav.cta": "Inquire",
    "hero.eyebrow": "SECURITY ARCHITECTURE // WHITE-BOX CASE STUDY",
    "hero.title": "DoFlow v4.1 Security Design & Hardening Spec",
    "hero.lead": "Least-privilege container isolation and a threat-to-control matrix engineered for 24/7 zero-cost automation. Zero real IPs, keys, tokens, or internal paths are exposed.",
    "meta.k1": "Target System",
    "meta.v1": "DoFlow v4.1 5-service core stack + approval-gated remote bot",
    "meta.k2": "Disclosure Scope",
    "meta.v2": "White-box architecture only (no live credentials or host addresses)",
    "meta.k3": "Verification",
    "meta.v3": "Automated Compose policy unit tests + skill-audit-guard static gate",
    "s1.eyebrow": "01 · CONTAINER HARDENING",
    "s1.title": "Least-Privilege Container Isolation",
    "s1.lead": "Five runtime layers prevent file tampering, privilege escalation, and lateral egress even if a single process is compromised.",
    "h1.t": "Non-Root Execution (UID / GID 10001)",
    "h1.d": "All application containers run as fixed non-root user 10001:10001 with read-only secret mounts.",
    "h2.t": "Read-Only Root Filesystem",
    "h2.d": "<code>read_only: true</code> blocks runtime code tampering; scratch writes are restricted to <code>noexec,nosuid,nodev</code> memory <code>tmpfs</code>.",
    "h3.t": "Drop All Linux Capabilities (cap_drop: ALL)",
    "h3.d": "Every default Linux capability is dropped (<code>cap_drop: [ALL]</code>) to remove kernel and socket abuse paths.",
    "h4.t": "Block Privilege Escalation (no-new-privileges)",
    "h4.d": "<code>security_opt: [\"no-new-privileges:true\"]</code> and <code>pids_limit</code> block setuid escalation and fork bombs.",
    "h5.t": "Internal-Only Network Isolation (internal: true)",
    "h5.d": "State stores (<code>core-api</code>) and audit sandboxes sit on an <code>internal: true</code> bridge with zero direct internet egress.",
    "yaml.note": "Unit tests automatically verify <code>read_only</code>, <code>cap_drop</code>, non-root UID, and absence of <code>env_file</code> before deployment.",
    "s2.eyebrow": "02 · THREAT MODEL & CONTROLS",
    "s2.title": "Threat Model to Control Matrix",
    "s2.lead": "Real attack surfaces in agent automation mapped 1:1 to deterministic code and infrastructure controls.",
    "flt.all": "All",
    "s3.eyebrow": "04 · VERIFY LIVE",
    "s3.title": "Test the dual-layer security tools in your browser",
    "s3.lead": "Run the v4.3.0 static SKILL.md scanner (46 rules + 1-click Auto-Fix & SARIF 2.1.0) or simulate the mcp-runtime-guard v0.2.0 bidirectional stdio proxy locally.",
    "s3.cta1": "Open v4.3.0 Skill Scanner",
    "s3.cta2": "Open CTF Security Workbench",
    "ftr.sub": "White-Box Security Architecture Case Study",
  };

  let currentLang = "ko";
  let currentFilter = "all";
  const origText = new Map();
  const origHtml = new Map();

  function snapshotOriginals() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!origText.has(el)) origText.set(el, el.textContent);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      if (!origHtml.has(el)) origHtml.set(el, el.innerHTML);
    });
    origText.set(document.head, document.title);
  }

  function renderMatrix() {
    const container = document.getElementById("matrix-list");
    const summary = document.getElementById("matrix-summary");
    if (!container) return;

    const filtered = THREATS.filter((t) => {
      if (currentFilter === "high") return t.group === "high";
      if (currentFilter === "medium") return t.group === "medium";
      return true;
    });

    const isEn = currentLang === "en";
    if (summary) {
      summary.textContent = isEn
        ? `Showing ${filtered.length} of ${THREATS.length} threat controls`
        : `전체 ${THREATS.length}건 중 ${filtered.length}건 표시 중`;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((item) => {
      const copy = isEn ? item.en : item.ko;
      const article = document.createElement("article");
      article.className = "threat-row";
      article.dataset.severity = item.severity;

      const meta = document.createElement("div");
      meta.className = "threat-meta";
      const idSpan = document.createElement("span");
      idSpan.className = "threat-id";
      idSpan.textContent = item.id;
      const sev = document.createElement("span");
      sev.className = `sev-pill sev-${item.severity.toLowerCase()}`;
      sev.textContent = item.severity;
      meta.append(idSpan, sev);

      const threatCol = document.createElement("div");
      threatCol.className = "threat-col";
      const tk = document.createElement("span");
      tk.className = "col-kicker";
      tk.textContent = isEn ? "THREAT SURFACE" : "위협 시나리오";
      const th = document.createElement("h3");
      th.textContent = copy.threatTitle;
      const tp = document.createElement("p");
      tp.textContent = copy.threatDesc;
      threatCol.append(tk, th, tp);

      const ctrlCol = document.createElement("div");
      ctrlCol.className = "threat-col control-box";
      const ck = document.createElement("span");
      ck.className = "col-kicker";
      ck.textContent = isEn ? "IMPLEMENTED CONTROL" : "적용 통제";
      const ch = document.createElement("h3");
      ch.textContent = copy.controlTitle;
      const cp = document.createElement("p");
      cp.textContent = copy.controlDesc;
      const cproof = document.createElement("p");
      cproof.className = "control-proof";
      cproof.textContent = copy.proof;
      ctrlCol.append(ck, ch, cp, cproof);

      article.append(meta, threatCol, ctrlCol);
      frag.appendChild(article);
    });

    container.replaceChildren(frag);
  }

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "ko";
    document.documentElement.lang = currentLang;
    document.title = currentLang === "en" ? EN["meta.title"] : origText.get(document.head) || document.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (currentLang === "en" && EN[k] !== undefined) el.textContent = EN[k];
      else if (origText.has(el)) el.textContent = origText.get(el);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (currentLang === "en" && EN[k] !== undefined) el.innerHTML = EN[k];
      else if (origHtml.has(el)) el.innerHTML = origHtml.get(el);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-btn") === currentLang ? "true" : "false");
    });

    try {
      localStorage.setItem("doflow_lang", currentLang);
    } catch (_) {
      // ignore
    }

    renderMatrix();
  }

  function bindConfig() {
    const CFG = window.DOFLOW_CONFIG;
    if (!CFG) return;
    document.querySelectorAll("[data-config-href]").forEach((a) => {
      const key = a.getAttribute("data-config-href");
      if (CFG.links && CFG.links[key]) a.setAttribute("href", CFG.links[key]);
    });
    const y = document.getElementById("copyright-year");
    if (y && CFG.copyrightYear) y.textContent = CFG.copyrightYear;
  }

  function init() {
    snapshotOriginals();
    bindConfig();

    document.querySelectorAll("[data-sev-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-sev-filter") || "all";
        document.querySelectorAll("[data-sev-filter]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderMatrix();
      });
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.getAttribute("data-lang-btn"));
      });
    });

    let initial = "ko";
    try {
      const saved = localStorage.getItem("doflow_lang");
      if (saved === "en" || saved === "ko") initial = saved;
    } catch (_) {
      // ignore
    }
    applyLang(initial);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
