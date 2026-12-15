# Streaming Subscription Cost Tracker — MGT 3745 Final

**Current classroom deployment (December 14):** https://mgt3745-classroom-demo.mgt3745-hw4-giancarlo.workers.dev/ — fictional data only. Worker deployment and dedicated D1 binding confirmed; live browser smoke and GitHub Pages verification pending. [Current release evidence](docs/DEPLOY.md#december-14-classroom-deployment-evidence). **Production STOP; prototype ITERATE.**

**One sentence:** A simple streaming subscription dashboard for people who want to list their services, see their combined monthly spending, and track optional renewal dates.

**Historical deployment status (November 12; not the current candidate):** Cloudflare Wrangler successfully deployed the final-project Worker and three static assets on November 12, 2026. Seven local Worker API tests passed and `npm audit` found zero vulnerabilities after updating Wrangler to 4.161.0. **Remote D1 presence verified:** `wrangler d1 execute mgt3745-entries --remote --command="SELECT name FROM sqlite_master WHERE type='table';"` returned the `entries` table, despite `wrangler d1 list` previously displaying zero in its table-count column. **Live browser smoke test passed (user-verified November 12, 2026): create a fictional subscription, refresh to confirm persistence, and delete it with the total updated.**  
**Historical final-project deployed website (fictional data only):** https://mgt3745-final-subscriptions.mgt3745-hw4-giancarlo.workers.dev/  
**Historical final-project API endpoint (no private data):** https://mgt3745-final-subscriptions.mgt3745-hw4-giancarlo.workers.dev/entries  
**Live API from HW5 (historical):** https://mgt3745-hw4.mgt3745-hw4-giancarlo.workers.dev/entries  

## What the project does

Users can manually enter a streaming service, a monthly price, and optionally a renewal date; see their saved subscriptions and monthly total; and delete an entry. The browser talks to a Cloudflare Worker backed by a Cloudflare D1 SQLite database. This project deliberately does not access bank accounts or automatically cancel subscriptions.

**Privacy warning:** The current prototype has no authentication or per-user data separation. Every record is stored in one shared database, and anyone with the Worker URL could read, create, or delete entries. **Use fictional data only. Do not enter real account or private financial information.**

## Origin and scope

This final project reuses the [HW5 subscription tracker](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5), including its renewal-date feature, worker API, database schema/migration, and test suite. The HW5 README reports 7/7 API tests passing in October 2026. The transferred final repository was **independently retested** on November 12, 2026: **7/7 local API tests passed**.

## See It Work

The [HW5 demonstration](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5#see-it-work) shows the prior prototype. The final-project Worker and frontend were deployed to https://mgt3745-final-subscriptions.mgt3745-hw4-giancarlo.workers.dev/ (Wrangler confirmed upload of three static files). **The remote `entries` table exists, and user-reported live browser smoke tests passed for create, persistence after refresh, and delete with updated total (November 12, 2026).** The temporary Codespaces preview worked using Wrangler's same-origin static assets on port 8787.

## How to run the transferred project

From a fresh Codespace, in repository root:

```bash
npm ci
npm ls --all
npm audit
npx wrangler login --device
```

The `wrangler.toml` file points to the **existing HW5 D1 database**. Do not run `npm run db:schema` and `npm run db:migrate` blindly against that production database: the renewal-date migration has already been documented as executed for HW5, and attempting it twice can fail. Inspect the current schema first. Use a local D1 database for experiments.

For a local sandbox, run:

```bash
npx wrangler d1 execute mgt3745-entries --local --file=schema.sql
npm run dev
```

The Worker now serves the dashboard and API together from **port 8787** (configured with `[assets] directory = "./public"` in `wrangler.toml`). Open the Codespaces forwarded port 8787 in a browser rather than using Live Server on port 5500. The same-origin setup avoids cross-port browser authorization issues.

Run the API tests only once the local Worker is actually running:

```bash
API=http://127.0.0.1:8787 npm test
```

**Deployment note:** The final-project Worker and static dashboard are **already deployed** to the URL above. The deployed `public/app.js` calls the Worker API on its **same origin**, so it does not use the historical HW5 fallback URL for this public website. Its fallback `deployedApi` constant remains for pages opened from other unrecognized hosts; do not use that URL to verify the final deployment. The remote D1 database is the same database previously configured for HW5; the `entries` table exists. Use fictional data only.

**Exit step verified on November 12, 2026 (Central):** `npx wrangler d1 export mgt3745-entries --local --output=backup.sql` succeeded; the resulting 641-byte file contained `CREATE TABLE entries (`. This proves the **local D1 export step only**, not a remote export or restored database. Do not commit `backup.sql`.

## The Record

| Artifact | Link |
|---|---|
| Problem and measures | [context/PROJECT.md](context/PROJECT.md) |
| Users and jobs | [context/USERS.md](context/USERS.md) |
| Features and EARS rows | [context/FEATURES.md](context/FEATURES.md) |
| Architecture | [context/ARCHITECTURE.md](context/ARCHITECTURE.md) |
| Final project decision | [docs/ADR-001.md](docs/ADR-001.md) |
| **Sourcing Audit** | **[docs/SOURCING-AUDIT.md](docs/SOURCING-AUDIT.md)** |
| **Dependency ledger** | **[context/TOOLS.md](context/TOOLS.md)** |
| Historical HW5 evaluations | [context/EVALS.md](context/EVALS.md) |
| AI delegation log | [docs/DDR-LOG.md](docs/DDR-LOG.md) |
| Historical HW5 delegation | [HW5 DDRs](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5/tree/main/docs) |
| **Deployment steps and verification** | [docs/DEPLOY.md](docs/DEPLOY.md) |
| **Deployment decision** | [docs/ADR-002.md](docs/ADR-002.md) |

## November 17 Milestone Check-In — eight-item reading map

**Snapshot policy:** The assignment says the professor reviews the repository at **November 12, 2026, 11:59 PM ET** even though the check-in is listed for **Tuesday, November 17**. Files/updates added after the snapshot are **remediation evidence**, not retroactive evidence for the snapshot. **Nothing is submitted separately** for this 0-point check-in; the professor plans to leave a GitHub Issue. Reply in that Issue with actual follow-up commit links, then close it after the feedback is addressed.

| Item the professor checks | One-click evidence | Current and historical limitations |
|---|---|---|
| 1. Framing | [PROJECT.md](context/PROJECT.md) | Reframed cost-awareness prototype; temporary-resolution stance clarified Nov 14, **after** snapshot |
| 2. Users | [USERS.md](context/USERS.md) | Two September interviews; cost-tracking jobs explicitly labeled **inferences**, added Nov 14 |
| 3. Features | [FEATURES.md](context/FEATURES.md) | Six Kano classes and HW4/HW5 EARS rows; current scope reconciled Nov 14; old recommendation flows **not shipped** |
| 4. ADR-001 and the Gate | [Final ADR-001](docs/ADR-001.md), [historical weighted Gate](context/ARCHITECTURE.md#the-gate-hw4-rerun) | HW4 Build 97 vs Buy 73 vs Delegate 62 (weights total 24); [final deployment ADR](docs/ADR-002.md) documents same-origin choice |
| 5. RAT and Prediction Stake | [EVALS.md](context/EVALS.md#1-rat-statement), [Stake](context/EVALS.md#2-prediction-stake-before-build-october-1-2026-committed-before-any-tool-saw-the-spec) | HW5 source [pre-delegation commit](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5/commit/4964e4fa3) (Oct 1, 2026); **copied** into final repo Nov 11/12, not a new pre-final-build prediction |
| 6. First DDR | [HW5 DDR-001 — bolt.new/Google AI Studio](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5/blob/main/docs/DDR-001.md), [final DDR log](docs/DDR-LOG.md) | Includes delegated files, tool-choice rationale, net **−2 hours**, trust boundary and human verification; original document remains in HW5 |
| 7. First context audit | [AUDIT.md](docs/AUDIT.md) | **Unfilled at Nov 12 snapshot**; first substantive audit written Nov 14 with verdict and checkable reason for each `context/` file |
| 8. Sourcing Audit (HW7) | [SOURCING-AUDIT.md](docs/SOURCING-AUDIT.md), [TOOLS.md](context/TOOLS.md) | Pre-evidence weights/Stake, vendor evidence, actual upgrade, local D1 exit test, recorded deployment |

**Known next-week limitations:** The API currently exposes a shared D1 table without authentication (use only fictional data). The next module calls for a numeric **stop guardrail** in [EVALS.md](context/EVALS.md) and [DECISION-001.md](docs/DECISION-001.md) **committed before any real-user deployment**, and a **tested rollback procedure** documented in [DEPLOY.md](docs/DEPLOY.md) plus a dated [AUDIT.md](docs/AUDIT.md) note. Those additional Module 12 controls are **not yet complete**. Prior deployment was a synthetic-data demonstration, not a claim of real-user readiness.

## November 14 readiness improvements (post-snapshot)

The professor's November 17 milestone refers to the **November 12** repo snapshot. These are **subsequent fixes**, not items represented as present in that historical snapshot:

- **All context files reconciled:** [the dated first context audit](docs/AUDIT.md) gives a verdict and reason per file. [AGENTS.md](context/AGENTS.md) now documents the real root Worker and Codespaces commands; [CLAUDE.md](context/CLAUDE.md) separates AI instructions from enforceable structures; [DESIGN.md](context/DESIGN.md) is merged into the existing [STYLE.md](context/STYLE.md) authority; [SKILLS.md](context/SKILLS.md) contains evidence-linked project practices.
- **Module 12 trust boundary:** the [current architecture addendum](context/ARCHITECTURE.md#final-project-addendum--november-14-2026-not-part-of-original-hw4-gate) maps directions of browser → Worker ↔ D1 data, developer deployments, and AI/code review. **No real/private user data is safe in the existing shared D1 API.**
- **Forward-looking go/no-go rules:** [DECISION-001](docs/DECISION-001.md) and the [EVALS appendix](context/EVALS.md#final-project-verification--prospective-stop-gate-append-only-update-2026-11-14) require zero unauthorized cross-user operations, all core tests passing, zero unresolved high/critical advisories, and a successful disposable restore before any real-user launch. This prospective rule was written **after** the fictional-data demo.
- **Recovery/runbook:** [DEPLOY.md](docs/DEPLOY.md#rollback-runbook--prepared-november-14-2026-not-yet-rehearsed) describes an explicit Cloudflare Worker rollback decision and a disposable-D1 recovery rehearsal. **No rollback and no remote D1 restore have been tested**; the verified prior exit step was a **local SQL export** only.
- **Evidence rather than invented research:** [SELF-REVIEW.md](docs/SELF-REVIEW.md) provides critique and documented weaknesses; [FEEDBACK.md](docs/FEEDBACK.md) provides a prospective consent-safe synthetic-data user task protocol, with **zero** new user sessions claimed.

**Outstanding real checks before claiming real-user readiness:** server-side user authentication and isolation, controlled cross-user negative tests, sandbox D1 import/restore, a deliberate rollback rehearsal on a *separate* Worker, new dated user feedback, and any required final presentation media. None should be claimed as completed unless actually observed. Historical HW5 screenshot/GIF evidence remains linked from the original HW5 repository and is not presented as a new final-project recording.

## AI Use

HW5 records its use of Claude Code, bolt.new, and Google AI Studio in the original DDR files. ChatGPT with a GitHub connection was used on November 11, 2026 to transfer and organize the source files, identify a narrower runtime dependency set, review vendor information and create the sourcing audit. The user subsequently ran the copied tests in Codespaces against the local Worker and reported **7 passed, 0 failed**; npm audit returned **0 vulnerabilities** after the Wrangler update. A local D1 export was also verified.

**Verification summary (Nov 12, 2026):** `npm audit` returned 0 vulnerabilities; local API `npm test` reported 7 passed/0 failed; a local D1 database export succeeded; the remote `entries` table exists; Wrangler deployed the final Worker and 3 static assets; the user manually verified live create, reload/persistence, and delete with the monthly total updating. Not yet independently checked: a live renewal-date round trip, remote database export/restore, and new GIF/video demo.

## December 11 final iteration — proposed changes (AI-assisted)

See [DDR-004](docs/DDR-004.md), [DDR-005](docs/DDR-005.md) and the [verification checklist](docs/FINAL-CHECKLIST.md). The branch changes have not been deployed or independently verified. The existing Worker URL above is historical deployment evidence. GitHub Pages must be enabled and its URL tested by the owner before claiming deployment there.

Run `npm test` with Node 22+ for isolated SQLite/DOM-double checks; for real local D1 integration, start the local Worker and run `API=http://127.0.0.1:8787 npm test`. Never direct automated writes to production.

### Complete artifact index

- [PROJECT](context/PROJECT.md)
- [USERS](context/USERS.md)
- [STYLE](context/STYLE.md)
- [STANDARDS](context/STANDARDS.md)
- [FEATURES](context/FEATURES.md)
- [ARCHITECTURE](context/ARCHITECTURE.md)
- [TOOLS](context/TOOLS.md)
- [SKILLS](context/SKILLS.md)
- [EVALS](context/EVALS.md)
- [CLAUDE](context/CLAUDE.md)
- [AGENTS](context/AGENTS.md)
- [DESIGN](context/DESIGN.md)
- [Root agent pointer](AGENTS.md), [Copilot pointer](.github/copilot-instructions.md), [audit prompt](.github/prompts/audit.prompt.md), [DDR prompt](.github/prompts/ddr.prompt.md), [PR template](.github/pull_request_template.md)
- [ADR-001](docs/ADR-001.md), [ADR-002](docs/ADR-002.md), [DDR log](docs/DDR-LOG.md), [DDR-004](docs/DDR-004.md), [DDR-005](docs/DDR-005.md)
- [Decision](docs/DECISION-001.md), [Feedback](docs/FEEDBACK.md), [Audit](docs/AUDIT.md), [Deploy](docs/DEPLOY.md), [Self-review](docs/SELF-REVIEW.md)
- [Evals](evals/), [decision metric query](evals/queries/), [historical HW5 judgment](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5/blob/main/docs/JUDGMENT.md)

**Hours spent:** approximately 17.5 personal hours, retrospectively estimated by the owner on December 13; see the breakdown below. **AI use:** ChatGPT authored the December 11 branch changes under DDR-004/005; acceptance, real observations, final decisions and personal reflection remain the owner's responsibility.

## December 11 owner-executed verification and release preparation

[Actual verification evidence](docs/VERIFICATION-2026-12-11.md): 24/24 tests passed before and after targeted Wrangler upgrade. Initial audit: 3 high findings; upgraded local checkout: 0 vulnerabilities, Wrangler 4.173.1 / Miniflare 5.20261208.1 / ws 8.23.1. The upgraded lockfile was subsequently committed in `96eef67084a92b8ebdfbdb63113560a5ffcd6dbb`. See the December 13 update below for the subsequent user study. No new production deployment verified.

[Pages release guide](docs/PAGES-DEPLOYMENT.md) (expected URL, not verified) · [Isolation options](docs/ISOLATION-OPTIONS.md) · [Three-user study guide](docs/USER-STUDY-GUIDE.md) · [Kept-human candidate](docs/HUMAN-BUILD-GUIDE.md) · [Independent judgment preparation](docs/INDEPENDENT-JUDGMENT.md) · [PR #1](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/1).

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


**December 13 retrospective counterfactual:** Owner estimates approximately 40 hours without AI versus 17.5 personal hours with AI to date: 22.5 estimated hours saved (56.25% reduction relative to 40 hours). This is a subjective whole-project comparison, not measured or allocated savings for individual DDRs, and must not be added to earlier prospective estimates. Further submission work may change the total.

## Current candidate — December 13, 2026

**Owner decision: ITERATE the fictional prototype; STOP real-data production release.** [Decision and reversal gates](docs/DECISION-001.md). The current source is a classroom prototype, not a private financial service. The historical deployed Worker is not proof that the newest candidate is deployed. [Pages release guide](docs/PAGES-DEPLOYMENT.md) describes the unverified Pages setup. Do not submit actual data to either public endpoint.

- [DDR-006 guided human implementation and visual evidence](docs/DDR-006.md): zero total after final deletion, 24/24 owner-reported local tests; prior DDR commit timing and exact AI guidance disclosed.
- [Three observed sessions and executed metric query](docs/FEEDBACK.md): 3/3 correct outcomes, 1/3 unaided, one actual-data incident, STOP. Two sessions predate remediation; exact tested versions and isolation unverified.
- [Independent judgment](docs/INDEPENDENT-JUDGMENT.md), [DDR-007](docs/DDR-007.md), [Claude response](docs/CLAUDE-REVIEW-RESPONSE.md), [prompt](docs/CLAUDE-REVIEW-PROMPT.md), [evidence supplement](docs/INDEPENDENT-EVIDENCE.md): separate source/stub review, disagreements resolved by owner; not a full independent runtime test.
- [DDR-008](docs/DDR-008.md): owner-authorized bounded corrections; price range $0.01–$10,000, cent precision, next-payment wording, input examples and five new regression tests. Owner executed 29/29 tests and npm audit returned zero vulnerabilities; [verification evidence](docs/VERIFICATION-2026-12-13.md). No new dependencies. December 14: [disposable local D1 integration](docs/VERIFICATION-2026-12-13.md#december-14--disposable-local-d1-integration) also passed 29/29.
- [Audit 2](docs/AUDIT.md): all 12 verdicts approved by owner December 13; corrections committed. [PR #1](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/1) historical; [PR #2](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/2) merged; local D1 integration passed 29/29 on December 14; dedicated Worker deployed December 14; browser and Pages verification pending.
- [Personal reflection and Homogenization Check](docs/SELF-REVIEW.md), [delegation ledger](docs/DDR-LOG.md), [final checklist](docs/FINAL-CHECKLIST.md). Estimated 17.5 personal hours and 22.5 counterfactual hours saved; not measured savings. Claude review took approximately ten minutes, not automatically added again.
- Authentication, edit workflow, broader expenses, verified recovery and rollback remain deferred or unverified. The new implementation is not represented as a passed usability gate. No studio feedback supplied for this audit.

Run `npm ci`, `npm test`, and `npm audit` on the corrected candidate. For real D1 checks use only a disposable local instance, never the public API. Owner approval is required for merge and any classroom deployment.
