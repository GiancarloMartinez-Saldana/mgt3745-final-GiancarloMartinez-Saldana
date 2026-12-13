# Decision metric query (DDR-004)

Run from the repository root:

```bash
node evals/queries/score-feedback.mjs docs/feedback-metrics.json
```

The observation file now contains three owner-reported consenting sessions (December 10 and 13, 2026). Earlier empty input was not evidence of a passed guardrail. See [FEEDBACK.md](../../docs/FEEDBACK.md) for provenance, limitations and request-field coding. The script computes the outcome, leading indicator, observed guardrail incidents, disappointment counts, and the prospective demo task threshold from [PROJECT.md](../../context/PROJECT.md) and [DECISION-001](../../docs/DECISION-001.md). It never reads the live database or transmits data. Each row represents one distinct consenting participant; the owner must check this manually.

Required fields (no names, private subscription data, or identifying details): `role` (non-identifying role), `date` (YYYY-MM-DD), `consent` (true), `outcomeCorrect` (correct list AND total), `completedUnaided` (save/read/reload/delete), `requestedPrivateData` (boolean), `privateDataEntered` (boolean), and `disappointment` (very / somewhat / not). Only actual measured yes/no answers belong here; if an answer is missing, obtain it or document the incomplete session in [FEEDBACK.md](../../docs/FEEDBACK.md), not a guessed false value. Match records to the qualitative log by role/date without identifiers. Zero incidents observed in a limited set of sessions is not a test of access control or the entire D1 database. Final release decisions remain with the owner.

The scoring tests use clearly labeled synthetic fixtures; fixtures are not participant data.
