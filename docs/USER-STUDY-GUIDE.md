# Three real observed sessions — facilitator guide (DDR-005)

Prospective protocol, no sessions claimed. Owner conducts and records actual observations. Existing STOP decision remains in force; before recruiting, owner must explicitly approve the fictional-only study boundary, verify the sandbox and applicable gates. Do not use a shared database with unknown records. Do not collect private billing data. Prefer a dedicated empty fictional-only deployed sandbox. Study is not a private-data rollout.

Recruit three distinct consenting adult streaming users; use role only (e.g. student, working adult). Run separately, starting with an empty fictional list. Record actual date, deployment URL/commit, consent, initial state and role. Ask: "I'm testing the dashboard, not you. Use only fictional values. May I observe and record anonymous notes for my course repository? You can stop at any time." Do not coach; record any help requested/given.

## Task card

1. Add Demo Stream A, $10.00/month, no date.
2. Add Demo Stream B, $15.50/month, no date. Ask which services and what total are shown.
3. Add Demo Stream C, $8.25/month, renewal January 15, 2027.
4. Reload. Ask which services, renewal date and total are shown.
5. Delete Demo Stream B; ask remaining services and total.
6. Remove only known synthetic rows from this session. Never inspect or delete unexpected rows; stop instead.

Facilitator-only expected values: $25.50 after two; $33.75 after three; $18.25 after B removed; empty list after cleanup ($0 mathematical total, currently blank in UI). Do not reveal expected answers. Record wrong answers, delays and problems honestly.

Ask exactly: **"How would you feel if you could no longer use this?"** Record very / somewhat / not disappointed and optional exact de-identified reason. Ask what confused them, what they would change, and whether they would want to use real data. Never enter real data; record any request as a guardrail event and stop that workflow.

## Record after each session

In [FEEDBACK.md](FEEDBACK.md), record role, date, consent, URL/version, completed steps, actual stated totals/list/date, assistance, exact disappointment answer, de-identified feedback, private-data request/entry incidents and cleanup status. Use counts, not percentages for fewer than ten participants.

In [feedback-metrics.json](feedback-metrics.json), add one genuine record per distinct consenting participant using the fields described in [query instructions](../evals/queries/README.md). outcomeCorrect means correctly identified listed services AND totals; completedUnaided means save/read/reload/delete without assistance. Record observed privateDataEntered and requestedPrivateData booleans accurately. Do not guess missing values. If a session is incomplete, record that in FEEDBACK and explain exclusion from structured scoring. Run `node evals/queries/score-feedback.mjs docs/feedback-metrics.json` and preserve actual output. Zero observed incidents does not establish global database privacy.

No observations, quotes, consent or measurements are prefilled.
