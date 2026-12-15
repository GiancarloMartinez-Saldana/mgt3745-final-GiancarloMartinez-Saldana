# Streaming Subscription Cost Tracker — MGT 3745 Final

A simple dashboard for streaming subscribers who want to track their services, monthly costs and optional next-payment dates.

**Classroom Worker:** https://mgt3745-classroom-demo.mgt3745-hw4-giancarlo.workers.dev/  
**GitHub Pages:** https://giancarlomartinez-saldana.github.io/mgt3745-final-GiancarloMartinez-Saldana/ — owner-verified December 14.  
**Status:** dedicated classroom Worker and GitHub Pages live, owner-verified December 14, 2026; fictional data only. **Prototype ITERATE; real-data production STOP.**

This is a shared, unauthenticated demonstration: anyone with API access can read, add or delete classroom records. Never enter private financial information. The new classroom database is separate from the historical HW5 database; it is not per-user isolation.

## See it work

[Owner-recorded local refresh GIF](docs/img/DDR-006-refresh.gif) · [Empty dashboard](docs/img/DDR-006-empty-dashboard.png) · [Added subscription](docs/img/DDR-006-subscription-added.png) · [Deleted subscription](docs/img/DDR-006-subscription-deleted.png) · [Server failure](docs/img/DDR-006-server-failure.png).

These visuals show the December 12 local candidate, not the December 14 live deployment. To try the current classroom build, use a fictional service and price, optionally choose the next payment date, save, refresh, then delete only your own test entry. Stop if unexpected records appear; do not inspect or remove others' data.

## Run locally

Use Node 22+ in a clean Codespace. No Cloudflare login is needed for the default tests.

```bash
npm ci
npm test
npm audit
TEST_DB=$(mktemp -d /tmp/mgt3745-demo.XXXXXX)
npx wrangler d1 execute mgt3745-classroom-entries --local --persist-to "$TEST_DB" --file=schema.sql
npx wrangler dev --local --persist-to "$TEST_DB" --port 8787
```

Open the forwarded port 8787 with private visibility. In a second terminal run `API=http://127.0.0.1:8787 npm test`. Keep tests on the disposable local database, never the public API. The [deployment guide](docs/DEPLOY.md) documents authorized classroom release steps and historical evidence; [Pages guide](docs/PAGES-DEPLOYMENT.md) covers GitHub Pages. The product has no runtime AI calls, model keys or paid AI integration.

## Current evidence and verdicts

| Evidence | Result |
|---|---|
| Automated tests | 29/29 passed on deployed source candidate before deployment |
| Local D1 integration | 29/29 on preceding functionally equivalent candidate; 14 HTTP tests, 15 fixtures/doubles/direct checks; cleanup empty |
| Dependency audit | 0 vulnerabilities reported before deployment |
| Classroom deployment | Wrangler confirmed 3 assets, new D1 binding, version 94ee709c-6592-49be-9b02-98e9c2c223dd |
| User outcome / leading indicator / guardrail | 3/3 correct; 1/3 unaided; 1 actual-data incident, STOP |
| Disappointment | 0 very, 1 somewhat, 2 not |
| Historical RAT | Delegated builders did not establish server persistence against original Worker; assumption refuted, integrated feature repaired |
| Product decision | ITERATE fictional prototype; STOP production/private-data release |
| Live browser smoke | 7/7 owner-reported checks passed on both URLs, including cross-site persistence and deletion to zero |
| Limitations | No verified restore, rollback or access controls |

[Actual local verification](docs/VERIFICATION-2026-12-13.md) · [Deployment transcript](docs/DEPLOY.md#december-14-classroom-deployment-evidence) · [Live browser evidence](docs/DEPLOY.md#december-14-owner-live-browser-verification) · [Decision](docs/DECISION-001.md) · [Feedback](docs/FEEDBACK.md) · [Rerunnable metric](evals/queries/README.md). User observations were on local previews, two before the final corrections; exact versions and isolation unverified. One participant entered actual data; owner reported removing known records, not independently verified. New dedicated classroom database avoids reusing historical data.

## Specification and process portfolio

| Context | Evidence |
|---|---|
| Problem and users | [PROJECT](context/PROJECT.md), [USERS](context/USERS.md) |
| Specification and design | [FEATURES](context/FEATURES.md), [STYLE](context/STYLE.md), [DESIGN](context/DESIGN.md), [STANDARDS](context/STANDARDS.md) |
| Architecture and sourcing | [ARCHITECTURE](context/ARCHITECTURE.md), [TOOLS](context/TOOLS.md), [Sourcing audit](docs/SOURCING-AUDIT.md) |
| AI workflow | [SKILLS](context/SKILLS.md), [CLAUDE](context/CLAUDE.md), [AGENTS](context/AGENTS.md) |
| Evaluation | [EVALS](context/EVALS.md), [code evals](evals/), [metric query](evals/queries/), [observation JSON](docs/feedback-metrics.json) |
| Decisions | [ADR-001](docs/ADR-001.md), [ADR-002](docs/ADR-002.md), [ADR-003](docs/ADR-003.md), [DECISION-001](docs/DECISION-001.md) |
| Delegation | [DDR ledger](docs/DDR-LOG.md), [004](docs/DDR-004.md), [005](docs/DDR-005.md), [006](docs/DDR-006.md), [007](docs/DDR-007.md), [008](docs/DDR-008.md), [009](docs/DDR-009.md), [010](docs/DDR-010.md) |
| Human contribution | [Guided human edit](docs/DDR-006.md), [three observations](docs/FEEDBACK.md), [self-review and Homogenization Check](docs/SELF-REVIEW.md) |
| Independent review | [Prompt](docs/CLAUDE-REVIEW-PROMPT.md), [evidence](docs/INDEPENDENT-EVIDENCE.md), [full response](docs/CLAUDE-REVIEW-RESPONSE.md), [owner comparison](docs/INDEPENDENT-JUDGMENT.md) |
| Audits and workflow | [AUDIT](docs/AUDIT.md), [PR #1](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/1), [PR #2](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/2), [PR #3](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/3), [root pointer](AGENTS.md), [Copilot pointer](.github/copilot-instructions.md), [audit prompt](.github/prompts/audit.prompt.md), [DDR prompt](.github/prompts/ddr.prompt.md), [PR template](.github/pull_request_template.md) |
| Deployment and verification | [DEPLOY](docs/DEPLOY.md), [Pages](docs/PAGES-DEPLOYMENT.md), [Dec 11 verification](docs/VERIFICATION-2026-12-11.md), [Dec 13–14 verification](docs/VERIFICATION-2026-12-13.md), [final checklist](docs/FINAL-CHECKLIST.md) |

## Hours and AI use

Owner's retrospective estimate: planning 1 h, coding 3 h, AI prompting 7 h, troubleshooting 3 h, testing/interviews 1.5 h, documentation/GitHub 2 h; total **17.5 hours** as of December 13. Estimated without AI: 40 hours; difference 22.5 hours, subjective and not measured per task. Later release/reconciliation effort not included unless owner confirms overlap. Claude review approximately 10 minutes, not automatically added. Actual task-specific savings are unknown where not recorded.

ChatGPT assisted with most coding, planning, evaluation preparation and documentation; HW5 used bolt.new, AI Studio and Claude Code. The owner conducted observations, manually edited the empty-state total in Codespaces with detailed AI guidance, ran tests and deployment, approved audit verdicts, resolved independent judgment and made final decisions. Claude reviewed a prior pinned candidate with source and stubs, not full independent runtime/browser tests. The audit prompt was used manually as guidance, not via a Copilot slash command. See individual DDRs for timing, crossing and limitations.

## Historical provenance and limitations

The project ports [HW5](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5). The October 1 HW5 RAT/Stake were copied forward, not newly precommitted before final build. The first audit was completed November 14 after the November 12 snapshot; the November 14 real-data decision criteria followed the November 12 fictional demo. Audit 2 was approved during the final window. DDR-006 was written before the guided edit but committed late; its qualification as a hand-built Must-be is for the instructor. No studio feedback supplied. Real-user observations did not establish adoption or authenticated privacy. Historical deployment/runbook evidence remains in DEPLOY and Git history, not a current deployment instruction. Authentication, edit flow, broader expenses, restore and rollback are deferred/unverified. Do not access the historical database to verify this release.

[Final readiness checklist](docs/FINAL-CHECKLIST.md). Submit this repository URL, not separate links in Canvas comments.
