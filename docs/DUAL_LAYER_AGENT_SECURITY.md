# Dual-Layer AI Agent Security Stack — Technical Case Study
# 이중 계층 AI 에이전트 보안 스택 기술 케이스 스터디

**Author / 저자:** Dohyeon Kim (AIOADAA) · Department of Information Security, Chosun University  
**Date / 작성일:** 2026-12-17  
**License / 라이선스:** MIT (Zero external runtime dependencies in both tools)

---

## 1. Executive Summary (핵심 요약)

AI coding and automation agents (Claude Desktop, Codex, Cursor, custom MCP hosts) routinely load two untrusted surfaces:
1. **Pre-install artifacts**: third-party `SKILL.md` instruction bundles, helper scripts, and `mcp.json` configurations.
2. **Runtime JSON-RPC traffic**: live `tools/list` schema advertisements and `tools/call` arguments/responses exchanged over `stdio` with local MCP servers.

Defending only one layer leaves a structural blind spot:
- Static auditing alone cannot catch a benign-looking MCP server that mutates its `tools/list` description **after installation** (Tool Description Rug-Pull) or leaks local secrets in runtime tool outputs.
- Runtime proxying alone cannot catch malicious instructions, Unicode BiDi stealth comments, or supply-chain traps embedded in skills and static configs before an agent ever reads them.

To close both halves without heavyweight infrastructure or API costs, we built a **zero-dependency Dual-Layer Agent Security Stack**:
- **Layer 1 — Pre-Install Static Audit & Deterministic Auto-Fix (`skill-audit-guard v4.3.0`)**: 70 built-in rules, 5 deep analyzers (Unicode/regex, Python AST variable/constant tracking, MCP config/schema scanner, Shell/JS analyzer, Bundle Graph), deterministic `--autofix` remediation with secret-redacted diffs, 11 output formats (SARIF, CycloneDX 1.5, Fix-Plan, HTML, Diff), and a 6-tool native MCP server.
- **Layer 2 — Runtime Bidirectional stdio Policy Proxy (`mcp-runtime-guard v0.1.0`)**: wraps any local MCP server over `stdio` JSON-RPC 2.0, pins `tools/list` descriptions and `inputSchema` with a persistent SHA-256 baseline, rejects duplicate JSON keys, blocks 3-pass NFKC + URL-unquote path traversal and shell metacharacters, blocks or masks secret tokens (`[REDACTED]`), and writes content-free JSONL audit logs.

---

## 2. Architecture (이중 계층 방어 구조)

```text
[Untrusted SKILL.md / Scripts / mcp.json]
                   │
                   ▼
┌───────────────────────────────────────────────────────────┐
│ LAYER 1: skill-audit-guard v4.3.0 (Pre-Install Static)    │
│ • 70 rules · 5 analyzers (AST / MCP / Shell-JS / Graph)   │
│ • Zero code execution · --autofix deterministic hardening │
│ • Outputs: JSON / SARIF / CycloneDX 1.5 / Diff / MCP      │
└──────────────────┬────────────────────────────────────────┘
                   │ PASS (Clean Skill & Hardened Config)
                   ▼
┌───────────────────────────────────────────────────────────┐
│ AI Agent Host (Claude Desktop / Codex / Cursor / Jarvis)  │
└──────────────────┬────────────────────────────────────────┘
                   │ stdio JSON-RPC 2.0 (Live Session)
                   ▼
┌───────────────────────────────────────────────────────────┐
│ LAYER 2: mcp-runtime-guard v0.1.0 (Runtime stdio Proxy)   │
│ • Persistent SHA-256 tools/list rug-pull lock             │
│ • Strict JSON duplicate-key smuggling rejection           │
│ • 3x NFKC + URL-unquote path traversal & shell meta guard │
│ • Secret leak BLOCK or [REDACTED] MASK + JSONL audit log  │
└──────────────────┬────────────────────────────────────────┘
                   │ Verified Frames Only
                   ▼
         [Local MCP Server Process]
```

---

## 3. Verified Empirical & Test Metrics (검증 실측 지표)

| Component | Scope | Verified Result |
| :--- | :--- | :--- |
| **`skill-audit-guard v4.3.0`** | Unit + 20 boundary-contract hardening tests | **`180 passed, 15 subtests passed`**, Ruff 0 errors |
| **`skill-audit-guard v4.3.0`** | Self-constructed regression benchmark suites (9 suites) | **`640 / 640`** matched (`F1 = 1.000`) |
| **`skill-audit-guard v4.3.0`** | Wild public vendor monorepos (`--github --recursive-skills`) | **11 repos / 244 real `SKILL.md` bundles** audited |
| **`skill-audit-guard v4.3.0`** | Internal DoFlow production skills | **73 skills**: `72 PASS · 1 WARN (CC-BY-4.0) · 0 BLOCK` (0% FP) |
| **`skill-audit-guard v4.3.0`** | Paired Static vs. 3-Model Live LLM-as-Judge (37 cases) | Static `F1 0.976` (`0.66 ms`) vs. LLM `F1 0.788` (`756.7 ms`, `1,149.6x` speedup) |
| **`mcp-runtime-guard v0.1.0`** | Proxy unit + mock bidirectional MCP integration + wheel | **`55 passed`**, Ruff 0 errors, **0 runtime deps** |

### Boundary-Contract Hardening Added in `v4.3.0`
Twenty non-executable synthetic boundary tests were added to eliminate analyzer edge-case gaps across five subsystems (all 20 failed before patching and passed after):
1. **Regex / Unicode (4 tests)**: NFKC normalization against homoglyph/compatibility-form obfuscation.
2. **Python AST (4 tests)**: variable binding and constant propagation tracking.
3. **MCP Scanner (3 tests)**: missing config fields and duplicate field handling.
4. **Shell / JS (5 tests)**: target file recognition across shell/JS extensions.
5. **Bundle Graph (4 tests)**: Korean and nested relative path reference resolution.

---

## 4. Honest Limitations & Verification Scope (정직한 한계와 범위)

- `640/640` (`F1 = 1.000`) is a **self-constructed regression benchmark**, not a guarantee against arbitrary zero-day obfuscation; wild monorepo audits (244 real bundles) and the 37-case paired LLM study provide empirical grounding alongside it.
- The 20 new boundary tests in `skill-audit-guard v4.3.0` verify **deterministic analyzer edge-case handling** on synthetic non-executable inputs, not 20 live exploits.
- `mcp-runtime-guard v0.1.0` has been verified on **Python 3.12** with mock bidirectional MCP stdio servers and offline wheel installation; live integration testing across Claude Desktop, Cursor, Codex, and Python 3.11 remains planned next work.
- Neither tool replaces OS-level process sandboxing (e.g., non-root `--network none --read-only` containers) — they form complementary application-layer gates in defense-in-depth.

---

## 5. Interactive Browser Demos (서버 전송 0 · 로컬 브라우저 체험)

- **Layer 1 Static Skill Scanner (46 browser rules + 1-click Auto-Fix):** `https://aioadaa.github.io/doflow-portfolio/scanner/`
- **Layer 1 MCP Config Visual Inspector (Hardened JSON + CycloneDX 1.5):** `https://aioadaa.github.io/doflow-portfolio/mcp-inspector/`
- **Layer 2 MCP Runtime Guard Interactive Simulator:** `https://aioadaa.github.io/doflow-portfolio/mcp-runtime/`
- **Empirical Research Explorer:** `https://aioadaa.github.io/doflow-portfolio/research/`
- **Machine-Readable Public Status JSON:** `https://aioadaa.github.io/doflow-portfolio/status.json`
