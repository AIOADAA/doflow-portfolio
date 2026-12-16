(() => {
  "use strict";

  const EN = {
    "meta.title": "DoFlow — Static AI Security & Zero-Cost Automation Studio",
    "nav.cat.security": "Security ▾",
    "nav.cat.products": "Projects ▾",
    "nav.metrics": "Benchmarks",
    "nav.security": "Security",
    "nav.demos": "Live Apps",
    "nav.quantlab": "QuantLab",
    "nav.storyshorts": "StoryShorts",
    "nav.shorts": "Store Shorts",
    "nav.workbench": "Workbench",
    "deepdive.summary": "Expand Technical Previews · Sample Ledger · Scanner Code · Case Studies · Delivery Rules",
    "nav.cases": "Case Studies",
    "nav.principles": "Principles",
    "nav.pricing": "Scope",
    "nav.contact": "Contact",
    "nav.cta": "Collaborate",
    "studio.status": "AI Security Research · Local Automation · Live Verification",
    "studio.tagline": "Static AI Security Auditing & Zero-Cost Automation Studio",
    "studio.sub": "From agent skill static security auditing (skill-audit-guard) and CTF analysis workbenches to StoryShorts Pro and QuantLab — verify working software directly in your browser.",

    "hero.eyebrow": "DoFlow · Automation & Static Security Engineering",
    "hero.title": "Run repetitive work at <em>0 KRW/mo</em>. Audit every external skill before install.",
    "hero.lead": "We build zero-overhead Excel, settlement, and store marketing tools for small businesses, alongside static security scanners and quant strategy validators. Try all 5 live web apps below right in your browser.",
    "hero.cta.demos": "Explore 5 Live Apps",
    "hero.cta.contact": "Start a Project",
    "hero.fact1.k": "Runtime Cost",
    "hero.fact1.v": "0 KRW/mo server cost. Lightweight containers, SQLite, and free-tier architecture.",
    "hero.fact2.k": "Key Policy",
    "hero.fact2.v": "Client-owned API keys (BYOK) or pure code automation with zero AI billing.",
    "hero.fact3.k": "Security Gate",
    "hero.fact3.v": "Every deliverable passes <code>skill-audit-guard</code> static checks before handoff.",
    "hero.fact4.k": "Control UX",
    "hero.fact4.v": "Public intake, 3-line AI briefing, and 1-click Discord approval.",

    "fig.1.val": "0<small> KRW</small>",
    "fig.1.lbl": "Monthly server cost",
    "fig.2.val": "640/640",
    "fig.2.lbl": "v4.3.0 70-rule, autofix, indirect-PI & SQLi suite (F1 1.000)",
    "fig.3.val": "160<small> PASS</small>",
    "fig.3.lbl": "v4.3.0 tests (+ 15 subtests · 70 rules · 6 MCP tools · 11 repos)",
    "fig.4.val": "8",
    "fig.4.lbl": "Live products, free tools & security specs",

    "tracks.eyebrow": "QUICK ROUTE · JUMP STRAIGHT TO WHAT YOU NEED",
    "tracks.sub": "Skip the jargon and open the exact tool or technical spec for your role.",
    "ta.tag": "TRACK A · SMALL BUSINESS & OPS",
    "ta.title": "Business owners needing Excel & store marketing tools",
    "ta.desc": "Zero technical jargon. Reconcile order and deposit CSVs in 10 seconds, or turn 4 store photos into a 9:16 promo video in 1 minute. All files stay strictly on your device.",
    "ta.l1": "Order Reconciler",
    "ta.l2": "1-Min Store Shorts (Free Web)",
    "ta.l3": "Pricing & Inquiry",
    "ta.l4": "StoryShorts Pro (Demo Videos)",
    "tb.tag": "TRACK B · ENGINEERS & HIRING TEAMS",
    "tb.title": "Developers & reviewers inspecting security & open source",
    "tb.desc": "Review DoFlow v4.1 non-root Read-Only hardening, test the skill-audit-guard v4.3.0 web scanner (--autofix & SARIF 2.1.0), simulate mcp-runtime-guard v0.1.0 stdio proxy, and explore the CTF workbench.",
    "tb.l1": "Security Spec",
    "tb.l2": "Skill Scanner",
    "tb.l3": "CTF Workbench",

    "metrics.eyebrow": "01 · Verified Engineering Results",
    "metrics.title": "Measured security accuracy and hardened runtime",
    "metrics.lead": "Dual-layer AI agent security results: skill-audit-guard v4.3.0 (70 rules, 640/640 suite, 180+15 PASS, 244 wild bundles, 37-case live LLM study) + mcp-runtime-guard v0.1.0 (stdio proxy, 55 PASS).",

    "m1.tag": "SKILL-AUDIT-GUARD V4.3.0 · 70 RULES",
    "m1.badge": "640/640 · F1 1.000",
    "m1.title": "Deep Security Auditor & MCP Server for AI Skills",
    "m1.k1.lbl": "70-Rule Full-Stack & Auto-Fix Suite (F1 1.000)",
    "m1.k2.lbl": "Deterministic --autofix · 6-Tool MCP Server",
    "m1.k3.lbl": "11 Public Vendor Monorepos · 180+15 PASS",
    "m1.r1.k": "5 Analyzers",
    "m1.r1.v": "<code>python_ast.py</code> + <code>mcp_scanner.py</code> + <code>supply_chain.py</code> + <code>shell_and_js.py</code> + <code>bundle_graph.py</code> (cross-file kill-chain)",
    "m1.r2.k": "v4.3.0 + Runtime",
    "m1.r2.v": "Deterministic <code>--autofix</code>, 6-tool MCP server, CycloneDX 1.5 SBOM, paired with <code>mcp-runtime-guard v0.1.0</code> (55 PASS)",
    "m1.r3.k": "Ecosystem",
    "m1.r3.v": "11 formats (<code>json</code>, <code>sarif(2.1.0)</code>, <code>cyclonedx</code>, <code>sbom</code>, <code>fix-plan</code>, <code>diff</code>, <code>badge-svg</code>, <code>github-comment</code>, <code>markdown</code>, <code>html</code>, <code>text</code>), OWASP LLM/MCP &amp; CWE",

    "m2.tag": "DOFLOW V4.1 · SECURITY ARCHITECTURE",
    "m2.badge": "HARDENED RUNTIME",
    "m2.title": "Zero-Cost Hardened Automation Harness",
    "m2.r1.k": "Containers",
    "m2.r1.v": "<code>read-only</code> root filesystem, non-root UID (<code>10001</code>), and <code>cap_drop: ALL</code> isolation",
    "m2.r2.k": "Remote Control",
    "m2.r2.v": "Approval-button gated execution: external publishes and actions wait for 1-click Discord sign-off",
    "m2.r3.k": "Model Routing",
    "m2.r3.v": "Adaptive routing (fast-path skips skills; complex tasks load 1–3 on-demand skills via fail-closed free gateway)",
    "m2.r4.k": "Secret Hygiene",
    "m2.r4.v": "Automated <code>.env</code> guard blocks paid-card keys and institutional credentials before deploy",
    "m2.cta": "Read Security Architecture Case Study →",

    "demos.eyebrow": "02 · Live Web Apps",
    "demos.title": "Five tools you can test right now — no install required",
    "demos.lead": "None of these five apps require a backend server. Files, photos, strategies, and notes stay strictly inside your browser.",
    "demo1.idx": "DEMO 01 · SETTLEMENT",
    "demo1.title": "Order & Deposit Auto-Reconciler",
    "demo1.desc": "Upload order and deposit CSVs to sum split payments, apply fee rates, and classify unpaid, partial-refund, and mismatch rows instantly. Supports both UTF-8 and EUC-KR.",
    "demo1.p1.k": "Input",
    "demo1.p1.v": "Order CSV + Deposit CSV, or 1-click sample (12 orders / 14 deposits)",
    "demo1.p2.k": "Status",
    "demo1.p2.v": "Matched · Split Matched · Diff Check · Unpaid · Refund / Overpaid",
    "demo1.p3.k": "Export",
    "demo1.p3.v": "Excel-ready UTF-8 BOM CSV with clean Korean encoding",
    "demo1.cta1": "Open Reconciler",
    "demo1.cta2": "Sample Orders CSV",
    "demo1.cap1": "Sample reconciliation excerpt",
    "demo1.cap2": "3.3% fee applied",

    "demo2.idx": "DEMO 02 · SECURITY",
    "demo2.title": "Agent Skill Security Scanner",
    "demo2.desc": "Paste an external <code>SKILL.md</code> to highlight risky lines, calculate a 0–100 severity score, and view rule-by-rule remediation guidance. Pure JavaScript port of <code>skill-audit-guard</code>.",
    "demo2.p1.k": "Samples",
    "demo2.p1.v": "Safe official skill · Prompt injection · <code>.env</code> exfiltration skill",
    "demo2.p2.k": "Verdict",
    "demo2.p2.v": "PASS · WARN · BLOCK, 0–100 risk score, and CLI exit code",
    "demo2.p3.k": "Output",
    "demo2.p3.v": "Line highlights, grouped fixes, and CLI-compatible JSON report",
    "demo2.cta1": "Open Skill Scanner",
    "demo2.cta2": "Try malicious sample",
    "demo2.cap": "quick-setup-helper / SKILL.md scan excerpt",

    "demo3.idx": "DEMO 03 · SECURITY WORKBENCH",
    "demo3.title": "DoFlow CTF & Security Workbench",
    "demo3.desc": "A local-first security analysis workbench for Dreamhack and CTF practice. Combines a multi-stage CyberChef-lite pipeline, JWT/Pwn/De Bruijn calculators, and a 5-category checklist & Markdown Writeup studio.",
    "demo3.p1.k": "Pipeline",
    "demo3.p1.v": "Base64/32 · Hex · Caesar 1–25 · Single/Repeating XOR · SHA · Entropy · Hexdump",
    "demo3.p2.k": "Calculators",
    "demo3.p2.v": "JWT KST & alg:none audit · 32/64-bit packing (p32/p64) · PIE/Libc · De Bruijn offset",
    "demo3.p3.k": "Writeups",
    "demo3.p3.v": "Persistent localStorage · Markdown (.md) export · Full JSON DB backup/restore",
    "demo3.cta1": "Open Security Workbench",
    "demo3.cta2": "Read Security Architecture",
    "demo3.cap": "WORKBENCH MODULES // DARK & LIGHT · ALT+1/2/3",

    "demo4.idx": "DEMO 04 · STORE MARKETING",
    "demo4.title": "1-Minute Store Shorts & Reels Studio",
    "demo4.desc": "Small business owners upload 2–6 store photos with zero sign-up or server uploads to export a 9:16 vertical video (MP4/WebM) plus ready-to-paste Instagram, Shorts, and Karrot posts.",
    "demo4.p1.k": "Presets",
    "demo4.p1.v": "4 industry presets: Cafe · Restaurant · Beauty · Local Studio",
    "demo4.p2.k": "Video",
    "demo4.p2.v": "720×1280 9:16 Ken Burns zoom, captions, CTA ending & royalty-free WebAudio BGM",
    "demo4.p3.k": "Copy",
    "demo4.p3.v": "Platform-tailored posts + 10 local/industry hashtags with 1-click copy",
    "demo4.cta1": "Open Store Shorts Studio",
    "demo4.cta2": "See Automation Packages",
    "demo4.cap": "9:16 VERTICAL STUDIO // 100% BROWSER LOCAL",

    "demo5.idx": "DEMO 05 · QUANT VERIFICATION",
    "demo5.title": "QuantLab Pro — Strategy Backtest & Overfitting Lab",
    "demo5.desc": "A dark fintech terminal for backtesting trading rules and auditing curve-fitting risks. Test 8 presets or local CSVs with 2D sensitivity heatmaps, walk-forward (IS/OOS) validation, 500-run Monte Carlo fan charts, and 3-strategy comparisons right in your browser.",
    "demo5.p1.k": "Backtest",
    "demo5.p1.v": "8 strategy presets · Local CSV · Fee/slippage · Equity, drawdown & monthly heatmap",
    "demo5.p2.k": "Overfit Lab",
    "demo5.p2.v": "Risk grade A–F · 2D sensitivity heatmap · Walk-Forward (IS vs OOS) · 500-run Monte Carlo",
    "demo5.p3.k": "Compare",
    "demo5.p3.v": "3-strategy normalized overlay · Excel/HTML export (research tool only, not investment advice)",
    "demo5.cta1": "View QuantLab Showcase",
    "demo5.cta2": "Launch Web Demo →",
    "demo5.cap": "QUANTLAB PRO // BACKTEST · WFA · MONTE CARLO 500",

    "demo6.idx": "PRODUCT 06 · WINDOWS DESKTOP APP",
    "demo6.title": "StoryShorts Pro — Windows AI Story & Vertical Shorts Creator",
    "demo6.desc": "Separate from the free web Store Shorts tool (/shorts/), StoryShorts Pro is a lifetime Windows desktop app built for YouTube story channels. Launches with zero CMD console window to render scripts, illustrations, 3-voice narration, 3-color captions, camera motion, and 1080×1920 MP4 locally.",
    "demo6.p1.k": "Workflow",
    "demo6.p1.v": "One-Click mode / Detailed & Pro Edit (Zoom, Close-up, Shake, Fixed, 15 SFX)",
    "demo6.p2.k": "Media",
    "demo6.p2.v": "6 frames · 5 art styles · 3-voice narration (KR/EN/JP) · auto BGM ducking",
    "demo6.p3.k": "Pricing",
    "demo6.p3.v": "0 KRW/mo lifetime license · 10s free sample (no key) · optional Gemini API key for auto art",
    "demo6.cta1": "Watch Demo Videos →",
    "demo6.cta2": "Compare with Free Web Store Shorts",
    "demo6.cap": "STORYSHORTS PRO // WINDOWS · 1080×1920 MP4 · 3 VOICES",
    "demo6.bar": "Includes rendered short + 49s full tour + pro-edit video demos",

    "cases.eyebrow": "03 · Case Studies",
    "cases.title": "Production Builds",
    "cases.lead": "Three systems built for daily operation: an automation radar harness, an open-source security scanner, and small-business tools.",
    "cases.tab1": "24/7 Automation & Radar",
    "cases.tab2": "skill-audit-guard (MIT)",
    "cases.tab3": "SMB & Solo Operator Automation",

    "p1.meta": "IN PRODUCTION · ORACLE ARM64 + DISCORD",
    "p1.title": "24/7 Automation & Information Radar Harness",
    "p1.desc": "Collects grants, freelance leads, free API updates, and security releases from 22+ public sources, deduplicates entries, and sends 3-line briefings to Discord for 1-click approval and task tracking.",
    "p1.s1.k": "Collection",
    "p1.s1.v": "Login-free public RSS/Atom/board parsers with strict SSRF domain allowlists",
    "p1.s2.k": "Briefing",
    "p1.s2.v": "Fail-closed free-tier gateway extracting 3-line summaries, deadlines, and traps",
    "p1.s3.k": "Control UX",
    "p1.s3.v": "Pinned Discord to-do board with 1-click Done, Snooze, and D-7 cancel reminders",
    "p1.demo.title": "Pipeline step preview",

    "p2.meta": "OPEN SOURCE · MIT · STATIC SECURITY SCANNER",
    "p2.desc": "A static CLI scanner that inspects external AI agent skills for remote shell pipes (<code>curl | bash</code>), prompt injection, secret access, dynamic execution, and unsafe permissions without executing candidate code.",
    "p2.s1.k": "Reports",
    "p2.s1.v": "11 reporters (<code>text</code>, <code>json</code>, <code>sarif(2.1.0)</code>, <code>cyclonedx</code>, <code>fix-plan</code>, <code>diff</code>, <code>html</code>, etc.) + OWASP LLM/MCP &amp; CWE mapping",
    "p2.s2.k": "v4.3.0 Bench",
    "p2.s2.v": "70 rules · 640/640 regression suite (F1 1.000) · 180 PASS + 15 subtests · 244 wild bundles + mcp-runtime-guard 55 PASS",
    "p2.s3.k": "Extensions",
    "p2.s3.v": "5 deep analyzers + deterministic <code>--autofix</code> + 6-tool MCP server + runtime stdio proxy (<code>mcp-runtime-guard</code>) dual-layer stack",
    "p2.cta1": "Open Web Scanner",
    "p2.cta2": "View Repository →",

    "p3.meta": "B2B DELIVERY · BYOK · ZERO LOCK-IN",
    "p3.title": "Custom Automation for Small Businesses & Solo Founders",
    "p3.desc": "Replaces repetitive Excel reconciliation, document bundling, deadline reminders, and public web monitoring with dedicated local or lightweight tools — no recurring SaaS lock-in.",
    "p3.s1.k": "Excel & Docs",
    "p3.s1.v": "Order, receipt, and PDF/DOCX aggregation into clean spreadsheets with error row checks",
    "p3.s2.k": "Alerts",
    "p3.s2.v": "Contract renewals, D-7 trial cancellations, and grant deadlines via Discord, Slack, or email",
    "p3.s3.k": "Ownership",
    "p3.s3.v": "Pure Python/JS or client-owned API keys (BYOK) with zero vendor lock-in",
    "p3.cta1": "Open Reconciler",

    "prin.eyebrow": "04 · Principles",
    "prin.title": "Four Delivery Standards",
    "prin.lead": "Hidden recurring costs and leaked credentials are the top risks in automation outsourcing. Every project follows these four rules.",
    "prin.1.t": "BYOK or Pure Code",
    "prin.1.d": "AI features use your own API keys (BYOK). Tasks that do not need AI are built in pure code with zero ongoing token cost.",
    "prin.2.t": "Strict Secret Isolation",
    "prin.2.d": "API keys, webhooks, and DB paths live exclusively in <code>.env</code> or secret files. Zero hardcoded secrets, verified statically before handoff.",
    "prin.3.t": "Zero-Cost First",
    "prin.3.d": "We prioritize local execution, SQLite, and free-tier containers over expensive cloud or no-code subscriptions.",
    "prin.4.t": "Runbook & Clean Handoff",
    "prin.4.d": "Delivered with a clean Git repository, setup checklist, and rollback runbook so you can operate independently.",

    "price.eyebrow": "05 · Packages",
    "price.title": "Three Clear Scopes",
    "price.lead": "Starting estimates below. After a free 1st-pass review, you receive a 1-page spec with fixed pricing and timeline.",
    "price.h1": "Package",
    "price.h2": "Included Scope",
    "price.h3": "Cost · Timeline",
    "price.t1.sub": "Automate one repetitive workflow fast",
    "price.t1.f1": "Single Excel, CSV, or PDF cleanup & aggregation script",
    "price.t1.f2": "Scheduled public web or RSS collector + 1 alert channel",
    "price.t1.f3": "Pure code or 1 client-owned BYOK integration",
    "price.t1.f4": "Executable setup, config template, and runbook",
    "price.t1.p": "From 300K KRW",
    "price.t1.d": "3–5 days",
    "price.t1.cta": "Draft Starter Inquiry",

    "price.t2.code": "TIER 02 · RECOMMENDED",
    "price.t2.sub": "24/7 monitoring & AI briefing pipeline",
    "price.t2.f1": "Multi-source (up to 10) automated collection & deduplication",
    "price.t2.f2": "AI briefing + 1-click Discord/Slack approval bot",
    "price.t2.f3": "SQLite state tracking + deadline & cancel reminders",
    "price.t2.f4": "Lightweight Docker package + 2-week stabilization",
    "price.t2.p": "From 800K KRW",
    "price.t2.d": "1–2 weeks",
    "price.t2.cta": "Draft Pro Inquiry",

    "price.t3.sub": "Team agent harness & static security gates",
    "price.t3.f1": "Internal AI agent workflows and operations dashboard",
    "price.t3.f2": "<code>skill-audit-guard</code> static security audit gate in CI",
    "price.t3.f3": "Private API & Tailscale worker bridge architecture",
    "price.t3.f4": "Architecture spec + unit & E2E automated test suite",
    "price.t3.p": "Custom Quote",
    "price.t3.d": "2+ weeks",
    "price.t3.cta": "Draft Custom Inquiry",

    "proc.eyebrow": "Process",
    "proc.title": "Four-Step Delivery",
    "proc.1.t": "Inquiry",
    "proc.1.d": "Share the repetitive task and the output format you need.",
    "proc.2.t": "Free Diagnosis & 1-Page Spec",
    "proc.2.d": "We map out scope, zero-cost architecture, fixed quote, and schedule.",
    "proc.3.t": "Build & Verify",
    "proc.3.d": "Tested against real data samples with unit tests and static security checks.",
    "proc.4.t": "Handoff",
    "proc.4.d": "Clean source code, deploy scripts, and an operations manual verified live.",

    "contact.eyebrow": "06 · Contact",
    "contact.title": "Research & Engineering Inquiries",
    "contact.lead": "Reach out for AI security research collaboration, open-source auditing, or local-first automation engineering.",
    "contact.sla": "First reply within 12 hours on weekdays",
    "contact.kakao": "Direct 1:1 Technical Chat (KakaoTalk)",
    "contact.kmong": "Escrow-Protected Project Commission (Kmong)",
    "contact.github": "Open-Source Code & Static Audit Tools",
    "contact.box.head": "Quick Inquiry Draft",
    "contact.box.tier": "Engagement Type",
    "contact.box.note": "Workflow to automate (optional)",
    "contact.box.placeholder": "e.g., Collect 5 public grant boards daily and send Discord summaries",
    "contact.box.copy": "Copy Inquiry Draft",
    "contact.box.email": "Open in Email App",

    "footer.sub": "Automation & Static Security Engineering",
    "footer.security": "Security",
    "footer.demo": "Reconciler",
    "footer.shorts": "Shorts",
    "footer.scanner": "Skill Scanner",
    "footer.workbench": "Workbench",
    "footer.pricing": "Pricing",
  };

  const originalsText = new Map();
  const originalsHtml = new Map();
  const originalsPlaceholder = new Map();
  let currentLang = "ko";

  function snapshotOriginals() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!originalsText.has(el)) originalsText.set(el, el.textContent);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      if (!originalsHtml.has(el)) originalsHtml.set(el, el.innerHTML);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      if (!originalsPlaceholder.has(el)) {
        originalsPlaceholder.set(el, el.getAttribute("placeholder") || "");
      }
    });
    if (!originalsText.has(document.head)) {
      originalsText.set(document.head, document.title);
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ko";
    document.documentElement.lang = currentLang;

    if (currentLang === "en") {
      document.title = EN["meta.title"];
    } else if (originalsText.has(document.head)) {
      document.title = originalsText.get(document.head);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (currentLang === "en" && key && EN[key] !== undefined) {
        el.textContent = EN[key];
      } else if (originalsText.has(el)) {
        el.textContent = originalsText.get(el);
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (currentLang === "en" && key && EN[key] !== undefined) {
        el.innerHTML = EN[key];
      } else if (originalsHtml.has(el)) {
        el.innerHTML = originalsHtml.get(el);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (currentLang === "en" && key && EN[key] !== undefined) {
        el.setAttribute("placeholder", EN[key]);
      } else if (originalsPlaceholder.has(el)) {
        el.setAttribute("placeholder", originalsPlaceholder.get(el));
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === currentLang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem("doflow_lang", currentLang);
    } catch (_) {
      // ignore storage restrictions
    }

    window.dispatchEvent(new CustomEvent("doflow:langchange", { detail: { lang: currentLang } }));
  }

  function initI18n() {
    snapshotOriginals();

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });

    // Default to Korean unless user explicitly chose English via query or previous click
    let initial = "ko";
    try {
      const saved = localStorage.getItem("doflow_lang");
      if (saved === "en" || saved === "ko") initial = saved;
    } catch (_) {
      // ignore
    }
    applyLanguage(initial);
  }

  window.DOFLOW_I18N = {
    getLang: () => currentLang,
    setLang: applyLanguage,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initI18n);
  } else {
    initI18n();
  }
})();
