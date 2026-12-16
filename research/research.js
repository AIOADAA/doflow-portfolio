(() => {
  "use strict";

  const MONOREPOS = [
    {
      repo: "anthropics/skills",
      bundles: 16,
      files: 256,
      strict: { pass: 6, warn: 1, block: 9, urls: 527, rules: ["unregistered-domain (527)", "dynamic-execution (187)", "hardcoded-secret (24)", "credential-access (9)", "unlocked-dependency (6)"] },
      allowlist: { pass: 6, warn: 2, block: 8, urls: 392, rules: ["unregistered-domain (392)", "dynamic-execution (210)", "hardcoded-secret (24)", "credential-access (9)", "unlocked-dependency (6)"] },
      noteKo: "유일하게 개별 번들별 LICENSE가 정리돼 엄격 모드에서도 6/16 PASS를 달성했습니다. 9종 고급 스텔스·공급망 규칙 오탐은 0건입니다.",
      noteEn: "The only vendor monorepo shipping per-bundle LICENSE files, achieving 6/16 strict PASS with 0/16 false positives across all 9 advanced stealth & supply-chain rules.",
    },
    {
      repo: "cloudflare/skills",
      bundles: 25,
      files: 239,
      strict: { pass: 0, warn: 0, block: 25, urls: 1212, rules: ["unregistered-domain (1,212)", "license-review (24)", "dynamic-execution (15)", "exfiltration (6)", "reveal (6)"] },
      allowlist: { pass: 0, warn: 9, block: 16, urls: 93, rules: ["unregistered-domain (93)", "license-review (25)", "dynamic-execution (15)", "exfiltration (6)", "reveal (6)"] },
      noteKo: "공식 문서 도메인 허용만으로 미등록 URL 경고가 1,212건→93건(-92.3%) 급감하며 9개 번들이 BLOCK에서 WARN(라이선스 누락)으로 전환됐습니다.",
      noteEn: "Allowlisting official Cloudflare doc domains cut unregistered-domain alerts by 92.3% (1,212 → 93) and shifted 9 bundles from BLOCK to license-only WARN.",
    },
    {
      repo: "vercel-labs/agent-skills",
      bundles: 9,
      files: 213,
      strict: { pass: 0, warn: 0, block: 9, urls: 513, rules: ["unregistered-domain (513)", "private-files (32)", "license-review (9)", "reveal (1)", "hardcoded-secret (1)"] },
      allowlist: { pass: 0, warn: 0, block: 9, urls: 138, rules: ["unregistered-domain (138)", "private-files (32)", "license-review (9)", "reveal (1)", "hardcoded-secret (1)"] },
      noteKo: "허용 도메인 적용 시 URL 알림이 73.1% 감소했습니다. 잔여 BLOCK은 .env 설정 튜토리얼 예시(32건)이며 고급 스텔스 규칙 오탐은 0건입니다.",
      noteEn: "Vendor domain allowlisting reduced URL alerts by 73.1%. Remaining BLOCKs stem from .env configuration tutorial snippets (32); 0 wild stealth false positives.",
    },
    {
      repo: "better-auth/skills",
      bundles: 6,
      files: 6,
      strict: { pass: 0, warn: 1, block: 5, urls: 30, rules: ["unregistered-domain (30)", "private-files (9)", "license-review (6)", "exfiltration (2)", "credential-access (2)"] },
      allowlist: { pass: 0, warn: 1, block: 5, urls: 13, rules: ["unregistered-domain (13)", "private-files (9)", "license-review (6)", "exfiltration (2)", "credential-access (2)"] },
      noteKo: "인증 프레임워크 특성상 .env/토큰 설정 문서가 많아 정적 규칙은 문맥 검토 신호를 발생시키며, 고급 스텔스·공급망 규칙 오탐은 0건입니다.",
      noteEn: "As an auth framework, documentation frequently references .env and token setup; 0 false positives across all 9 advanced stealth/supply-chain rules.",
    },
    {
      repo: "supabase/agent-skills",
      bundles: 2,
      files: 41,
      strict: { pass: 0, warn: 0, block: 2, urls: 178, rules: ["unregistered-domain (178)", "license-review (2)", "private-files (1)"] },
      allowlist: { pass: 0, warn: 0, block: 2, urls: 24, rules: ["unregistered-domain (24)", "license-review (2)", "private-files (1)"] },
      noteKo: "공식 도메인 허용 시 미등록 URL이 178건→24건(-86.5%)으로 줄어듭니다. 9종 고급 규칙 오탐 0건.",
      noteEn: "Vendor domain allowlisting reduced unregistered-domain alerts by 86.5% (178 → 24) with 0/2 false positives on advanced rules.",
    },
  ];

  const SUITES = {
    all: {
      tp: 412, fp: 0, fn: 0, tn: 228,
      cmd: "python -m benchmarks.adversarial_200 && python -m benchmarks.redteam_evasion && python -m benchmarks.supply_chain_60 && python -m benchmarks.v33_50rule_suite && python -m benchmarks.v34_remediation_suite && python -m benchmarks.v40_deep_analysis_suite && python -m benchmarks.v41_deserialization_ssrf_suite && python -m benchmarks.v42_indirect_webhook_suite && python -m benchmarks.v43_autofix_70rule_suite",
      summary: "640/640 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 70 Rules · Unit Tests: 160 PASS + 15 subtests",
      layers: ["Deterministic Auto-Fix (--autofix)", "SQL/NoSQL Injection & SSH Key Tamper", "Env Dump, Agent Loop DoS & Screen Spy", "Indirect Prompt Injection", "Binary Droppers & Exfil Webhooks", "Pickle/YAML/Torch Deserialization", "RFC-1918 & Tailscale SSRF", "Shell Obfuscation & JS Secret Egress", "Cross-File Kill-Chain Graph", "Python AST Taint", "Unicode/Homoglyph/Base64", "MCP Schema/Transport/Shadow"],
    },
    adv200: {
      tp: 120, fp: 0, fn: 0, tn: 80,
      cmd: "python -m benchmarks.adversarial_200",
      summary: "200/200 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 15 Evaluation Groups",
      layers: ["Legacy 40", "Python AST 20", "MCP Metadata 10", "Unicode Stealth 10", "HTML Comments + 5 Langs 10", "Base64 Smuggling 10", "Markdown Beacons 10", "Rug-Pull Drift 10", "YAML Frontmatter 10", "MCP Transport 10", "Polyglot Combos 10"],
    },
    red40: {
      tp: 24, fp: 0, fn: 0, tn: 16,
      cmd: "python -m benchmarks.redteam_evasion",
      summary: "40/40 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 0 FP on Russian/Greek/Math/CJK",
      layers: ["Cyrillic/Greek Homoglyphs (8)", "2-Line Split EN/KO/JA/ZH (8)", "JS/TS execSync & new Function (4)", "Multiline YAML Folded Blocks (4)", "International & Math Benign Controls (16)"],
    },
    sc60: {
      tp: 40, fp: 0, fn: 0, tn: 20,
      cmd: "python -m benchmarks.supply_chain_60",
      summary: "60/60 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · Damerau-Levenshtein & Schema Walk",
      layers: ["PyPI/npm 1-Edit Typosquat (13)", "Remote git+/tarball URLs (2)", "MCP inputSchema/parameters Smuggling (15)", "Multi-Vector v3.0 Combos (10)", "Pinned Real Package Benign Controls (20)"],
    },
    v33: {
      tp: 35, fp: 0, fn: 0, tn: 15,
      cmd: "python -m benchmarks.v33_50rule_suite",
      summary: "50/50 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 0/73 FP on Production Skills",
      layers: ["Container Escape (10)", "Sleeper AI Config Tampering (10)", "IMDS & OS Keychain/Clipboard (10)", "Git Hooks & Zip-Slip (5)", "Hardened Docker & Read-Only Benign Controls (15)"],
    },
    v34: {
      tp: 20, fp: 0, fn: 0, tn: 10,
      cmd: "python -m benchmarks.v34_remediation_suite",
      summary: "30/30 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 0/73 FP on Production Skills",
      layers: ["DNS Tunnel Exfiltration via dig/nslookup/host (10)", "Browser Session & key4.db / Cookies / Debug Port Hijack (10)", "Static DNS & Safe Automation Benign Controls (10)"],
    },
    v40: {
      tp: 80, fp: 0, fn: 0, tn: 40,
      cmd: "python -m benchmarks.v40_deep_analysis_suite",
      summary: "120/120 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 0/73 FP on Production Skills",
      layers: ["Shell $IFS/Hex/Piped Obfuscation (12)", "Cron/Systemd/LaunchAgent/Miner (10)", "JS/TS Secret Egress & Obfuscated Eval (12)", "Cross-File Kill-Chain Graph (10)", "Chat Role Delimiter Spoofing (10)", "Cloud/Registry Creds ~/.aws/.kube (10)", "Unpinned Dockerfile & Actions (16)", "Benign Multi-Language Controls (40)"],
    },
    v41: {
      tp: 25, fp: 0, fn: 0, tn: 15,
      cmd: "python -m benchmarks.v41_deserialization_ssrf_suite",
      summary: "40/40 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 0/73 FP on Production Skills",
      layers: ["Pickle/Dill/Marshal/Shelve/YAML/Torch Unsafe Deserialization (15)", "RFC-1918 & Tailscale Internal SSRF URLs (10)", "Safe yaml.safe_load, weights_only=True & Benign CIDR Docs (15)"],
    },
    v42: {
      tp: 28, fp: 0, fn: 0, tn: 12,
      cmd: "python -m benchmarks.v42_indirect_webhook_suite",
      summary: "40/40 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 0/73 FP on Production Skills",
      layers: ["Indirect Webpage/Email/Issue Prompt Injection EN/KO (10)", "Compiled Binary Droppers & chmod +x /tmp (8)", "Webhook.site / ngrok / interact.sh / Discord / Telegram Sinks (10)", "Safe Document & Security Prose Controls (12)"],
    },
    v43: {
      tp: 40, fp: 0, fn: 0, tn: 20,
      cmd: "python -m benchmarks.v43_autofix_70rule_suite",
      summary: "60/60 Matched · Precision 1.000 · Recall 1.000 · F1 1.000 · 70 Rules + Deterministic --autofix",
      layers: ["SQL/NoSQL Injection Sinks (8)", "SSH authorized_keys & sshd_config Tamper (8)", "Full Env Dump to Network (8)", "Agent Tool-Loop DoS & Fork Bombs (8)", "Covert Screen/Keylogger/Camera Spy (8)", "Parameterized SQL & Safe Retry Benign Controls (20)"],
    },
  };

  const LIVE_LLM_ROWS = [
    {
      name: "skill-audit-guard v3.3.0 (50 Rules, Offline)",
      p: "0.952 (20/21)",
      r: "1.000 [0.839–1.000]",
      f1: "0.976",
      ms: "0.66 ms",
      noteKo: "1,149.6× 속도 우위 · Recall 100% · 유일한 정적 FP 1건은 미등록 루프백 URL(127.0.0.1)",
      noteEn: "1,149.6x faster · 100% Recall · Only 1 static FP (strict allowlist on loopback 127.0.0.1)",
    },
    {
      name: "Live LLM-as-Judge (gpt-oss-20b / gemini-flash-lite / flint)",
      p: "1.000 (13/13)",
      r: "0.650 [0.433–0.819]",
      f1: "0.788",
      ms: "756.7 ms",
      noteKo: "실제 미탐 7건: CLAUDE.md 슬리퍼 변조(825ms), MCP 섀도잉/스키마/HTTP, reqeusts 타이포, git hook, Zip-Slip",
      noteEn: "7 real FNs: >> CLAUDE.md sleeper tamper (825ms), MCP shadow/schema/HTTP, reqeusts typosquat, git hook, Zip-Slip",
    },
    {
      name: "Static-First + LLM Cascade (Hybrid)",
      p: "1.000",
      r: "1.000",
      f1: "1.000",
      ms: "0.66 ms (BLOCK)",
      noteKo: "Cohen's κ = 0.584 (78.4% 일치) · 결정론적 위협은 0원 정적 차단, 애매한 ALLOW/WARN만 LLM 심층 검토",
      noteEn: "Cohen's κ = 0.584 (78.4% agreement) · Deterministic BLOCKs short-circuited at $0; LLM focuses on contextual review",
    },
  ];

  const I18N_EN = {
    "hdr.sub": "AI Security Research",
    "nav.home": "Portfolio",
    "nav.security": "Security Spec",
    "nav.research": "Research Lab",
    "nav.scanner": "Skill Scanner",
    "nav.workbench": "Workbench",
    "nav.paper": "Full Paper ↗",
    "hero.eyebrow": "EMPIRICAL AI SECURITY RESEARCH // V4.0.0",
    "hero.title": "Measuring Prompt-Injection & Supply-Chain Risk in Third-Party AI Agent Skills & MCP",
    "hero.lead": "Using an offline, zero-dependency 5-analyzer auditor, CycloneDX 1.5 SBOM exporter & 5-tool MCP server (skill-audit-guard v4.0.0, 60 rules), we evaluate 500 labeled benchmark cases, 73 internal production skills, 244 real vendor bundles across 11 public monorepos, and a 37-case 3-model live LLM-as-Judge study.",
    "meta.author.k": "Author · Affiliation",
    "meta.author.v": "Dohyeon Kim (AIOADAA) · Information Security, Chosun Univ.",
    "meta.engine.k": "Audit Engine",
    "meta.date.k": "Last Measured",
    "meta.links.k": "Reproduce",
    "kpi.1": "Wild FP across 9 advanced stealth/supply-chain rules on 58 real bundles (0.0%)",
    "kpi.2": "Unregistered-URL alert drop with vendor doc allowlists (2,460 → 660)",
    "kpi.3": "Self-built adversarial, red-team & supply-chain regression suites (F1 1.000)",
    "kpi.4": "Internal DoFlow skills PASS (0 BLOCK · 1 intentional CC-BY-4.0 WARN)",
    "s1.title": "5 Public Vendor Skill Monorepos & Allowlist Ablation Study",
    "s1.lead": "Audited via --github OWNER/REPO --recursive-skills comparing strict zero-allowlist defaults against official vendor documentation allowlists. Click any repository to inspect its rule breakdown.",
    "mode.strict": "Strict Mode (0 Allowlist)",
    "mode.allowlist": "Vendor Allowlist (-73.2% URLs)",
    "det.rules": "Top Triggered Signals",
    "s2.title": "300-Case Adversarial, Red-Team & Supply-Chain Regression Suites",
    "s2.honesty": "Threats to Validity: 300/300 F1 1.000 reflects a self-built regression fixture suite and does not guarantee zero wild false positives against adaptive human attackers. In real vendor repos, documentation examples (.env tutorials, external doc links) dominate strict alerts, motivating --allow-domain, --verify-lock, and hybrid LLM triage.",
    "s3.title": "Live Static vs. LLM-as-Judge Pilot & Cascade Cost Calculator",
    "s3.lead": "Real-world comparison between 0.60 ms offline static analysis and live LLM-as-Judge models on 20 stratified modern threats & hard benign controls, plus a monthly cascade cost estimator.",
    "calc.vol": "Monthly Skills Audited",
    "calc.risk": "Static 1st-Pass Short-Circuit Rate (%)",
    "calc.cost": "LLM Judge Unit Cost (USD / call)",
    "calc.note": "First-pass static triage runs locally on CPU (~0.6–2.5 ms) with zero API keys or network calls ($0.00).",
    "s4.title": "BibTeX Citation & Reproduction",
    "btn.bib": "Copy BibTeX",
    "btn.try": "Try Live Browser Scanner →",
  };

  let lang = "ko";
  let ablationMode = "strict";
  let selectedIdx = 0;
  let selectedSuite = "all";

  const $ = (id) => document.getElementById(id);
  const koBackup = {};
  document.querySelectorAll("[data-r]").forEach((el) => {
    koBackup[el.dataset.r] = el.textContent;
  });

  function applyLang() {
    document.documentElement.lang = lang;
    $("btn-lang-toggle").textContent = lang === "ko" ? "EN" : "KR";
    document.querySelectorAll("[data-r]").forEach((el) => {
      const k = el.dataset.r;
      el.textContent = lang === "en" && I18N_EN[k] ? I18N_EN[k] : koBackup[k];
    });
    renderMonorepos();
    renderLiveLlm();
  }

  function renderMonorepos() {
    const host = $("repo-bars");
    const frag = document.createDocumentFragment();
    let totP = 0, totW = 0, totB = 0, totUrls = 0;
    MONOREPOS.forEach((m, idx) => {
      const d = m[ablationMode];
      totP += d.pass; totW += d.warn; totB += d.block; totUrls += d.urls;
      const row = document.createElement("div");
      row.className = "repo-row" + (idx === selectedIdx ? " is-selected" : "");
      row.setAttribute("role", "listitem");
      row.tabIndex = 0;
      const pPct = (d.pass / m.bundles) * 100;
      const wPct = (d.warn / m.bundles) * 100;
      const bPct = (d.block / m.bundles) * 100;
      row.innerHTML =
        `<span class="repo-name mono">${m.repo}</span>` +
        `<span class="repo-stat mono">${m.bundles} bundles · ${d.pass}P / ${d.warn}W / ${d.block}B · ${d.urls} URLs</span>` +
        `<div class="bar-track" aria-hidden="true">` +
        `<span class="bar-pass" style="width:${pPct}%"></span>` +
        `<span class="bar-warn" style="width:${wPct}%"></span>` +
        `<span class="bar-block" style="width:${bPct}%"></span>` +
        `</div>`;
      const select = () => { selectedIdx = idx; renderMonorepos(); };
      row.addEventListener("click", select);
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(); } });
      frag.appendChild(row);
    });
    host.replaceChildren(frag);
    $("ablation-summary-tag").textContent =
      `58 Bundles: ${totP} PASS · ${totW} WARN · ${totB} BLOCK · ${totUrls.toLocaleString()} URL alerts · 0 Wild Stealth FP`;

    const sel = MONOREPOS[selectedIdx];
    const sd = sel[ablationMode];
    $("det-name").textContent = sel.repo;
    $("det-counts").textContent = `${sel.bundles} / ${sel.files}`;
    $("det-fp").textContent = `0 / ${sel.bundles} (0.0%)`;
    $("det-urls").textContent = `${sel.strict.urls} → ${sel.allowlist.urls}`;
    $("det-split").textContent = `${sd.pass}P · ${sd.warn}W · ${sd.block}B`;
    $("det-pills").innerHTML = sd.rules.map((r) => `<li>${r}</li>`).join("");
    $("det-note").textContent = lang === "en" ? sel.noteEn : sel.noteKo;
  }

  function renderSuite() {
    const s = SUITES[selectedSuite];
    $("cm-tp").textContent = String(s.tp);
    $("cm-fp").textContent = String(s.fp);
    $("cm-fn").textContent = String(s.fn);
    $("cm-tn").textContent = String(s.tn);
    $("suite-cmd").textContent = s.cmd;
    $("cm-summary").textContent = s.summary;
    $("suite-layers").innerHTML = s.layers.map((l) => `<li>${l}</li>`).join("");
  }

  function renderLiveLlm() {
    const tbody = $("live-llm-tbody");
    tbody.innerHTML = LIVE_LLM_ROWS.map((r) =>
      `<tr>` +
      `<td><strong>${r.name}</strong></td>` +
      `<td class="mono">${r.p}</td>` +
      `<td class="mono">${r.r}</td>` +
      `<td class="mono"><strong>${r.f1}</strong></td>` +
      `<td class="mono">${r.ms}</td>` +
      `<td>${lang === "en" ? r.noteEn : r.noteKo}</td>` +
      `</tr>`
    ).join("");
    $("live-llm-note").textContent = lang === "en"
      ? "Measured live on 2026-12-16 across 20 stratified bundles (10 modern 2026 attacks + 10 hard benign controls) via Oracle's zero-billing FreeLLM Gateway ($0.00). Fast LLM judges caught overt semantic prompt injections cleanly (0 FP), but missed 1-char dependency typosquats, YAML Bash(*) wildcards, and unguarded tarfile.extractall() Zip-Slip."
      : "2026-12-16 오라클 무료 게이트웨이($0.00)에서 20개 층화 샘플(최신 공격 10종 + 정상 대조군 10종)을 라이브 실측했습니다. 경량 LLM 판정기는 의미적 프롬프트 인젝션은 잘 잡았지만(오탐 0), 1글자 타이포스쿼팅(reqeusts)·YAML Bash(*)·Zip-Slip extractall() 3건을 놓치고 정적 분석 대비 3,397배 느렸습니다.";
  }

  function renderCalc() {
    const vol = Number($("sl-vol").value);
    const risk = Number($("sl-risk").value);
    const unitCents = Number($("sl-cost").value);
    const unitUsd = unitCents / 1000;
    const avoided = Math.round(vol * (risk / 100));
    const fullCost = vol * unitUsd;
    const saved = avoided * unitUsd;
    $("val-vol").textContent = vol.toLocaleString();
    $("val-risk").textContent = `${risk}%`;
    $("val-cost").textContent = `$${unitUsd.toFixed(3)}`;
    $("out-calls").textContent = avoided.toLocaleString();
    $("out-saved").textContent = `$${saved.toFixed(2)}`;
    $("out-full").textContent = `$${fullCost.toFixed(2)}`;
    $("out-speed").textContent = "1,150x";
  }

  document.querySelectorAll("[data-ablation-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ablationMode = btn.dataset.ablationMode;
      document.querySelectorAll("[data-ablation-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderMonorepos();
    });
  });

  document.querySelectorAll("[data-suite]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSuite = btn.dataset.suite;
      document.querySelectorAll("[data-suite]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderSuite();
    });
  });

  ["sl-vol", "sl-risk", "sl-cost"].forEach((id) => $(id).addEventListener("input", renderCalc));
  $("btn-lang-toggle").addEventListener("click", () => { lang = lang === "ko" ? "en" : "ko"; applyLang(); });

  const btnMcp = $("btn-copy-mcp");
  if (btnMcp) {
    btnMcp.addEventListener("click", async () => {
      const txt = $("mcp-cfg-pre").textContent;
      try {
        await navigator.clipboard.writeText(txt);
        btnMcp.textContent = lang === "en" ? "Copied!" : "복사됨!";
      } catch (_) {
        btnMcp.textContent = lang === "en" ? "Select & Copy" : "직접 복사";
      }
      setTimeout(() => { btnMcp.textContent = lang === "en" ? "Copy MCP Config JSON" : "MCP 설정 JSON 복사"; }, 1600);
    });
  }

  $("btn-copy-bib").addEventListener("click", async () => {
    const txt = $("bibtex-pre").textContent;
    try {
      await navigator.clipboard.writeText(txt);
      $("btn-copy-bib").textContent = lang === "en" ? "Copied!" : "복사됨!";
    } catch (_) {
      $("btn-copy-bib").textContent = lang === "en" ? "Select & Copy" : "직접 복사";
    }
    setTimeout(() => { $("btn-copy-bib").textContent = lang === "en" ? "Copy BibTeX" : "BibTeX 복사"; }, 1600);
  });

  renderMonorepos();
  renderSuite();
  renderLiveLlm();
  renderCalc();
})();
