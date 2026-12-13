# Real-user task feedback — observed sessions and limitations

**Recorded December 13, 2026.** Three distinct consenting participants observed by the project owner. ChatGPT organized the owner-supplied observations under DDR-005; it did not conduct the sessions or invent measurements. Earlier September problem interviews are not counted here.

## Study conditions and provenance

- P1: December 13; P2 and P3: December 10. All sessions were reported to use a local Codespaces preview. Exact tested commit, forwarded URL, database target, initial empty state and access configuration were not recorded.
- The December 10 sessions preceded the December 11 remediation and facilitator guide. The owner reported task outcomes retrospectively using the eight-task recording sheet. Do not represent all three as identical scripted trials of the final build.
- Consent was reported for anonymous feedback. Only role codes and non-identifying usability information are published. Personal subscription names, exact real prices and personal spending details are omitted.
- The November 14 safety boundary prohibited private data; the dedicated fictional-only sandbox was not documented as approved or verified before these sessions. See [DECISION-001](DECISION-001.md).

## Observed task performance

A = unaided; H = with help, as reported by the owner. No task was marked failed. Task labels describe the workflow, not proof that each participant used identical fictional inputs.

| Task | P1 teacher | P2 professor | P3 student |
|---|---|---|---|
| Add first subscription | A | A | A |
| Add second subscription | A | A | A |
| Identify monthly total | A | H | A |
| Add third subscription and renewal date | H | A | A |
| Refresh | A | H | A |
| Identify persisted entries, date and total | H | A | A |
| Delete a subscription | A | A | A |
| Identify remaining entries and total | A | A | A |
| **Unaided tasks** | **6/8** | **6/8** | **8/8** |

## De-identified participant observations

| Participant | Date | Consent | Ease (1–5) | Likely use | Disappointment |
|---|---|---|---|---|---|
| P1 — high school teacher | 2026-12-13 | Yes | 5 | Yes | Not disappointed |
| P2 — college professor | 2026-12-10 | Yes | 4 | Maybe | Somewhat disappointed |
| P3 — college student | 2026-12-10 | Yes | 5 | No | Not disappointed |

- **P1:** Had no established subscription tracking method. Liked the straightforward interface and saw value for organizing recurring bills. Missed renewal instructions and needed help setting the date; wanted an edit button and more engaging visuals. Not disappointed because the participant manages without this tool already.
- **P2:** Tracked recurring costs informally and had previously paid for an unused service. Liked simplicity; wording and lack of examples were barriers. Sometimes entered an optional date unnecessarily. Might use it for a wider range of recurring expenses; would consider actual information only with clear security. Somewhat disappointed because replacing a populated tool would be inconvenient.
- **P3:** Already used a notes-based method and monitored spending closely; had previously overpaid for a recurring service. Liked the updating total; renewal terminology was unclear. Would not switch because the current tracking method meets the need. Not disappointed for the same reason.

The exact question asked was reported as **“How would you feel if you could no longer use this website?”** Counts: very disappointed 0; somewhat disappointed 1; not disappointed 2. Reasons above are paraphrases, not fabricated verbatim quotations.

## Metrics and interpretation

| Measure | Observed | Interpretation |
|---|---|---|
| Outcome: correctly identify listed subscriptions and monthly total | 3/3, per owner's December 13 clarification | Exact spoken totals/list/date not retained; P1 used actual inputs; P1 and P2 earlier task logs include assistance. Clarified final correctness does not establish every earlier checkpoint was unaided. |
| Leading indicator: unaided save/read/reload/delete cycle | 1/3 | Below prospective 3/3 threshold |
| Task-level unaided completion | 20/24 | Two participants needed help; all tasks recorded as completed |
| Ease of use | Mean 4.67/5 (5, 4, 5) | Small sample; descriptive only |
| Guardrail: no actual private financial/subscription data | 1 entry incident | STOP; known records reportedly removed afterward |
| Disappointment | 0 very / 1 somewhat / 2 not | Weak adoption signal; usability is not product-market fit |

The outcome booleans in [feedback-metrics.json](feedback-metrics.json) reflect the owner's later confirmation of correct outcomes, not reconstructed exact numerical answers. The request field uses the owner's combined desire/request question: P1 affirmative actual-data use is counted as a positive flag, P2 expressed conditional future interest only (no present-use request reported), and P3 declined. No separate spontaneous request log exists. The entry incident independently triggers STOP regardless of request classification.

## Privacy incident and response

P1 used actual subscription information and costs, contrary to the fictional-only protocol. Owner confirmed removal of the known records afterward and reported the local Codespaces preview as the environment. This is a guardrail breach, not proof of public exposure: the precise database binding and port visibility are unverified. Do not publish the records, inspect unrelated data, or claim a verified purge or absence of exposure. Stop real-data testing; owner should verify local-only binding and restricted port visibility, and confirm known-record cleanup without copying private data. Any further study requires a verified fictional-only environment and prospective owner approval.

## Proposed iteration and owner decision

1. Clarify renewal-date terminology and make optional status prominent; add examples near fields. Wording/instructions were raised by all three.
2. Consider an edit action (one explicit request), then visual refinements and possible wider recurring-expense scope. Retest the same fictional tasks after changes.
3. Do not enable real-data use without access control and isolation. Recommend ITERATE for the fictional prototype and maintain STOP for private-data rollout. Owner decision and independent judgment remain pending; see [DECISION-001](DECISION-001.md).

## Historical collection plan (retained for provenance)

November 14 plan: three consenting adult users, fictional entries only, save/read/reload/delete and optional date; prospective threshold 3/3 unaided, no actual private data. December 11 [facilitator guide](USER-STUDY-GUIDE.md) added standardized test values, consent script and metric instructions. The earlier empty metric file was not evidence of successful testing. This December 13 record supersedes its empty status without backdating the new evidence.

## December 13 owner-executed metric query

After switching from main to the remediation branch and fast-forwarding to `d98e82decd9340c1e0daf2e42d5c4d1701994dd7`, the owner ran `node evals/queries/score-feedback.mjs docs/feedback-metrics.json` in Codespaces and supplied this terminal output:

```json
{
  "sessions": 3,
  "outcome": {
    "correctListAndMonthlyTotal": 3
  },
  "leadingIndicator": {
    "unaidedSaveReadReloadDelete": 1
  },
  "guardrail": {
    "privateDataRequestsObserved": 1,
    "privateDataEntryIncidentsObserved": 1,
    "status": "STOP"
  },
  "disappointment": {
    "very": 0,
    "somewhat": 1,
    "not": 2
  },
  "demoTaskThreshold": "STOP",
  "limitation": "Observed sessions only. Does not establish authentication, global database privacy, recovery, or a production release decision."
}
```

The earlier query on main returned zero because the newer observation file was not present there. The successful execution on the remediation branch confirms the query result, not independent verification of the observations or backend isolation. The owner retains final decision authority.
