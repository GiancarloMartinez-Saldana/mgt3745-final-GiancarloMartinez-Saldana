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

December 11 follow-up for DDR-004/005: owner reported 24/24 passing before and after targeted Wrangler upgrade; audit 3 high → 0 in local checkout. [Evidence](VERIFICATION-2026-12-11.md). [PR #1](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/1) was subsequently merged; actual net hours remain unknown.

## December 13 owner-reported project time

Retrospective estimate supplied by Giancarlo Martinez-Saldana, not a stopwatch measurement. These categories describe total personal effort to date and are not separate estimates of time saved through delegation.

| Activity | Estimated hours |
|---|---:|
| Planning and research | 1 |
| Development and coding | 3 |
| AI prompting and delegation | 7 |
| Troubleshooting | 3 |
| Testing and interviews | 1.5 |
| Documentation and GitHub management | 2 |
| **Total** | **17.5** |

AI prompting/delegation represents 7 of the estimated 17.5 personal hours. The previously reported 75 minutes for DDR-006 are treated as included in these totals, not added again; the owner has not supplied task-by-task attribution. Actual net time savings for DDR-004/005 remain unmeasured. Their prospective savings estimates must not be reported as achieved savings.

| DDR | Date | Task | Tool | Net hours | Verification | Status |
|---|---|---|---|---|---|---|
| [006](DDR-006.md) | 2026-12-11–12 | Empty-list monthly total, guided human edit | Codespaces / ChatGPT guidance | No realized delegation savings claimed; 75 min personal effort | Owner 24/24 tests and five linked visual artifacts | Implemented locally; late DDR commit and guidance disclosed; instructor determines hand-built qualification |


**December 13 retrospective counterfactual:** Owner estimates approximately 40 hours without AI versus 17.5 personal hours with AI to date: 22.5 estimated hours saved (56.25% reduction relative to 40 hours). This is a subjective whole-project comparison, not measured or allocated savings for individual DDRs, and must not be added to earlier prospective estimates. Further submission work may change the total.

| [007](DDR-007.md) | 2026-12-13 | Independent final-iteration review | Claude (owner-reported Sonnet 5.5, medium usage; historical HW5 use disclosed) | 10 min owner-reported effort; net savings unknown | [Full response](CLAUDE-REVIEW-RESPONSE.md), [owner comparison and resolution](INDEPENDENT-JUDGMENT.md) | Review and three disagreements resolved; final owner ITERATE/STOP recorded |


## December 13 bounded correction

| DDR | Tool | Net hours | Verification | Status |
|---|---|---|---|---|
| [008](DDR-008.md) | ChatGPT / GitHub | Estimated 2.5; actual unknown | [Owner 29/29 tests, audit 0](VERIFICATION-2026-12-13.md) | Implemented, PR #2 merged; Dec 14 local D1 suite 29/29; release pending |


| DDR | Tool | Net hours | Verification | Status |
|---|---|---|---|---|
| [009](DDR-009.md) | ChatGPT / owner Wrangler | Estimate 0.75; actual unknown | Owner deployment, 29/29, audit 0 | Worker deployed; Pages/smoke pending |
| [010](DDR-010.md) | ChatGPT / GitHub | Estimate 1.5; actual unknown | Documentation review; PR pending owner merge | No runtime change |
