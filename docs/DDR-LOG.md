# DDR Log

| DDR | Date | Task | Tool | Net hours | Verified by | Status |
|---|---|---|---|---|---|---|
| [HW5 DDR-001](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5/blob/main/docs/DDR-001.md) | 2026-10-01 | Compare AI builders for renewal-date feature | bolt.new, Google AI Studio | See original DDR | Historical source review and HW5 tests | Historical |
| [HW5 DDR-003](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5/blob/main/docs/DDR-003.md) | 2026-10-01 | Integrate renewal-date feature, Worker, migration and tests | Claude Code | See original DDR | HW5's documented October 2 tests, **not current test results** | Historical |
| Final port / sourcing audit | 2026-11-11–12 | Transfer HW5 code, assess vendor sourcing and exit plans, resolve npm dependency advisories, fix same-origin deployment configuration, and document tests/deployment | ChatGPT (GPT-6) with GitHub connector; user ran commands in Codespaces | Not measured | User verified: `npm audit` 0; API tests 7/7; local D1 export succeeded; remote `entries` table exists; Wrangler deployed site/API; live save, refresh/persistence and delete worked | Verified for named checks; production security/authentication still outside scope |
| Final audit recheck: deprecated extension | 2026-11-12 | Compare sourcing inventory with current upstream extension status; remove unused deprecated Mermaid preview extension | ChatGPT (GPT-6) with GitHub connector and official upstream changelog | Not measured | [Upstream 1.32.1 deprecation note](https://github.com/mjbvz/vscode-markdown-mermaid/blob/master/CHANGELOG.md); [configuration removal commit](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/commit/eedd0b94b5c6f4a15c3a7a7e14e2d0031819d582); no new post-removal runtime tests claimed | Source and commit verified; editor-only change |

| Module 12 planning and template reconciliation (post-snapshot) | 2026-11-14 | Convert AGENTS/CLAUDE/DESIGN/SKILLS/DECISION/SELF-REVIEW/FEEDBACK templates into project-specific records; append trust boundaries, prospective EVALS gates, context-audit verdicts and an untested rollback runbook | ChatGPT (GPT-6) via GitHub connector; owner accountable for review | Not measured (no savings claimed) | GitHub file/diff inspection, cross-linked committed documentation, Cloudflare [official rollback guide](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/). **No** new authenticated remote test, production rollback, D1 restore, or user study performed | Documentation committed; real-world verification still outstanding |

**Verification provenance:** The assistant did not itself operate the Codespace or Cloudflare account. The user supplied terminal output showing local test/audit/export results, authenticated D1 table inspection, and a successful production deploy, and confirmed live save/refresh/delete in the browser. Do not mistake the local export for a remote backup/restore or the demonstration app for a private-data-safe production product.

## December 11 delegation ledger (AI-authored; owner review pending)

| DDR | Date | Task | Tool | Net hours | Verification | Status |
|---|---|---|---|---|---|---|
| [004](DDR-004.md) | 2026-12-11 | Technical routing, error handling, isolated evals, decision metric | ChatGPT/GitHub | Estimated 8; actual unknown | Source inspection; execution pending | Proposed branch |
| [005](DDR-005.md) | 2026-12-11 | Artifact index, audit preparation, evidence checklist | ChatGPT/GitHub | Estimated 7; actual unknown | Source and commit-history inspection; owner approval pending | Proposed branch |

Both records were committed in `d5401b830f04` before implementation; DDR-005 estimates revised in `8c7f6e9ba1be`. No claim is made that these authorize earlier work retroactively.

December 11 follow-up for DDR-004/005: owner reported 24/24 passing before and after targeted Wrangler upgrade; audit 3 high → 0 in local checkout. [Evidence](VERIFICATION-2026-12-11.md). [PR #1](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/1) remains draft; actual net hours and acceptance pending.
