# DECISION-001: Keep the final project as a fictional-data prototype until access-control gates pass

**Decision created:** November 14, 2026; **not** represented as a decision committed before the November 12 demonstration. This is a **forward-looking** measurable stop rule for any *new* real-user deployment after this commit.

## Default action, owner, and deadline

**Default: STOP real-user collection; keep the existing public application as a fictional-data classroom demonstration.** The project owner is accountable for enabling any real-user rollout. Review the evidence and decide whether to advance or remain stopped before the **November 19, 2026 deployment-evidence milestone**. If no reliable evidence is available, default remains **STOP**. No external live user is recruited or directed to enter private account details before passing all gates.

The API has no authentication and all records are shared in one D1 table. The app's source and warning are public, but a warning is **not** access control.

## Pre-deployment prediction and measurements (committed before future real-user evidence)

**Prediction Stake (Tight, prospective, November 14):** In the present implementation, an unauthenticated person with the public Worker URL can retrieve the full shared `/entries` list. This prediction is supported by inspection of `worker.js` but **must not be described as a newly performed adversarial test**. Resolution requires a controlled authorization test if authentication is added. An access-control change cannot be claimed retroactive to the November 12 demonstration.

| Test / metric | Baseline and method | Advance threshold | Guardrail / STOP threshold |
|---|---|---|---|
| **Private data in shared unauthenticated D1** | Architecture/code inspection: endpoints have no user auth, shared database; use fictional records | **0 personal or sensitive records**, and permission checks enforced for any later real-user deployment | **1 or more** private records collected without authentication = STOP and respond to exposure |
| **Cross-user read/write access** | Before real-user release, test with two independent synthetic identities. Unauthorized GET/POST/DELETE requests must be blocked at server | **0 unauthorized data access or mutations** in all cross-user negative tests | **Any** unauthorized cross-user read/write/delete = STOP |
| **Core API reliability** | Run `API=http://127.0.0.1:8787 npm test` locally against isolated D1 after each code change | **7/7** tests passing (or all updated equivalent tests) | **Any failing required test** = STOP |
| **Dependency security** | `npm audit` on locked package tree | **0 high/critical** unresolved findings; evaluate moderate/low with documented disposition | **1 or more high/critical** unresolved findings = STOP |
| **Data-recovery rehearsal** | On a disposable/sandbox database, export SQL then restore and check schema/data | Successful read-back of at least **1 synthetic record** after restore | **Any** failed restore, missing row, or unapproved live-database mutation = STOP |
| **Human feedback on narrow cost-tracking job** | Future task observation, count successful uses, not invented interviews. Recommend `n>=3` consenting adults using synthetic data | **3/3** users complete save, refresh, monthly-total reading, delete unaided for initial demo readiness (not proof of product-market fit) | **Any** user asks to use real billing data without adequate isolation = STOP that workflow |

## Evaluation plan

**Automated gate:** the seven API tests in [evals/worker.test.js](../evals/worker.test.js). **Human gate:** in a browser, submit synthetic data; read/list/refresh/delete; inspect authorization behavior if real-user identities are added. **Recovery gate:** on a new isolated D1 instance, export and import and compare row counts. The current known 641-byte local export demonstrates **only a local export**, not restore.

**Evidence retention:** Record the exact command, date, observed test count, outcome, and relevant safe logs in [EVALS.md](../context/EVALS.md) and [DEPLOY.md](DEPLOY.md). Do not commit a real database export or credential.

## Resolution (not yet reached)

- **Known November 12 demo evidence:** seven local API tests passed, `npm audit` returned 0 vulnerabilities, and a live browser save/reload/delete of fictional data worked. These support a classroom demo, **not** authenticated real-user readiness.
- **Unverified:** two-user authorization tests (no auth exists), successful import/restore, independent user task observations, and a rehearsed Worker rollback.
- **Current decision as of November 14: STOP real-user/private-data rollout.** A later decision may change to ship only after dated evidence meets **all** thresholds above. Reversal trigger: any guardrail breach, Cloudflare policy change, or newly discovered data exposure.

See the architecture's [trust boundary](../context/ARCHITECTURE.md), the [DDR boundaries](DDR-LOG.md), and the [deployment runbook](DEPLOY.md).

## December 11 measurement tooling (AI-authored under DDR-004/005)

The original criteria and stop decision remain unchanged. Run `node evals/queries/score-feedback.mjs docs/feedback-metrics.json` to count actual observed sessions against the prospective demo-task threshold. See [query instructions](../evals/queries/README.md). Empty input is not measured; no result or new release decision is asserted here.

## December 11 evidence update (not final decision)

[Observed test/audit results](VERIFICATION-2026-12-11.md): 24/24 isolated tests pass; initial audit fails, upgraded local checkout audit passes with 0 vulnerabilities. Remote lockfile, local D1 integration, cross-user isolation, recovery and actual participant measures not verified. Default STOP remains; owner must personally approve any bounded fictional-only study exception and resolve final decision.

## December 13 observed-user evidence (DDR-005; owner decision pending)

The owner reported three consenting local Codespaces-preview observations: two on December 10 and one on December 13. [De-identified observation record](FEEDBACK.md) and [metric input](feedback-metrics.json) preserve the task-level reports and later clarification. The exact tested commit and backend target are unknown; the earlier two sessions predate the December 11 remediation and standardized guide.

- Outcome: 3/3 correct list and total per later owner confirmation, with exact spoken answers not retained.
- Leading indicator: 1/3 completed the overall cycle unaided (20/24 individual tasks unaided); the prospective 3/3 target was not met.
- Guardrail: one participant entered actual subscription data, with known records reportedly removed afterward. STOP remains applicable; no public exposure or verified purge is claimed. Conditional future interest in secure use is not a present-use request.
- Disappointment: 0 very, 1 somewhat, 2 not. Mean ease 4.67/5; ease alone does not establish adoption.

**AI recommendation, not owner resolution:** ITERATE the fictional prototype (clarify wording, optional dates and examples; consider edit), retain STOP for private-data rollout. No further real-data testing. Before another observed session, verify fictional-only isolation and obtain a prospective owner-approved exception; authentication, recovery and deployment gates remain unverified. The owner must record final decision, rationale, next test and reversal trigger. No historical criteria have been rewritten.

## December 13 executed metric query

The owner successfully ran the decision query in Codespaces at `d98e82d`. [Terminal output and provenance](FEEDBACK.md#december-13-owner-executed-metric-query) are recorded verbatim. The query returned 3 sessions, 3 correct outcomes, 1 unaided cycle, 1 private-data request flag, 1 entry incident, and STOP for the guardrail and demo threshold. The request-field interpretation and study limitations remain as documented in FEEDBACK.md. This is measured evidence for the existing stop rule, not the owner's final resolution or verification of production access controls.

## December 13, 2026 — final owner decision

Giancarlo Martinez-Saldana explicitly selected **ITERATE for the fictional-data prototype** and **STOP for the real-world production release**. This is the owner's final product verdict for this iteration, not approval to deploy a new build or collect private data.

The decision is supported by [observed user feedback and executed metrics](FEEDBACK.md), [owner reflection](SELF-REVIEW.md), and the [independent judgment comparison and resolution](INDEPENDENT-JUDGMENT.md). All three participants ultimately identified the correct list and monthly total, but only one completed the full cycle unaided, below the 3/3 threshold. One actual-data entry incident triggered the guardrail, and no participant reported being very disappointed if the app disappeared. The independent reviewer confirmed useful core behavior in source/stub checks but identified validation gaps and absent current production evidence. The owner agreed with the review's qualifications concerning renewal persistence, adoption, and privacy.

**Next iteration recommendation (AI-prepared; implementation approval separate):** improve clarity of renewal instructions, validate monetary input, and add focused regression tests before expanding features. Verify the next candidate locally and only in an isolated fictional-data environment with prospective owner approval. Keep the original numeric gates in force. A change to the demo verdict requires evidence meeting the prospective usability and guardrail thresholds; a change to the production STOP requires verified authentication and per-user isolation, zero unauthorized cross-user access, passing tests, zero unresolved high/critical advisories, successful disposable recovery and appropriate rollback evidence. Stop again on a guardrail breach or newly discovered exposure. No gate is waived by this decision.

The owner reported approximately 10 minutes spent on the independent Claude evaluation; see [DDR-007](DDR-007.md). The independent review did not verify a live release. Classroom submission is distinct from real-data release.

## December 14 owner classroom deployment exception

The owner explicitly authorized a fictional-data-only classroom deployment using a dedicated database and reaffirmed production STOP. This is not a SHIP verdict, new user-study approval, or permission to reuse historical data. See [ADR-003](ADR-003.md) and [DDR-009](DDR-009.md). Implementation and verification pending; retain all prior gate results.
