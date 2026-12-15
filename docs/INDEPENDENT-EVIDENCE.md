# Independent reviewer evidence supplement — December 13, 2026

Owner-supplied observations and test evidence, organized by ChatGPT. This file omits the owner's judgments and AI recommendations. Candidate source: 351dec620b191496509c0a61390a6cdabcc1e8e5. Earlier runs were not all on this exact commit.

## December 12 owner-executed tests

Command: `npm test` (isolated tests, after the owner synchronized the two JS files). The original output listed these 24 passing checks; per-test timing and shell prompt are omitted.

- Zero observations never imply a passed guardrail.
- Score real-shaped records as counts and enforce the stop rule.
- All three fixture sessions must complete unaided for the demo threshold.
- Refuse partial or unconsented observations instead of treating missing fields as false.
- Pages and Worker JS are identical and Pages targets the final API.
- F-01 and F-05: list, total, date, literal text, delete and refreshed total.
- F-05: save an optional date and show the new total.
- U-HW4-6: a failed initial load does not display a false empty state.
- U-HW4-6: a successful write followed by a failed read shows uncertainty.
- STANDARDS: a missing database returns a generic 500.
- STANDARDS: internal database error details never reach the client.
- U-HW4-0: GET returns all entries in creation order.
- U-HW4-5: missing entry text rejected.
- E-HW4-1: valid entry stored.
- U-HW4: invalid price rejected with reason.
- O-HW5-1 + S-HW5-4: renewal date stored and returned.
- E-HW5-2: valid entry without renewal date stored with no date.
- U-HW5-3: invalid calendar date rejected with reason.
- F-01/F-05: deleting a saved entry removes it from list.
- U-HW4-5: whitespace-only and overlong service names rejected.
- STANDARDS: parameterized SQL stores hostile-looking text literally.
- GitHub Pages origin allowed; arbitrary origins not granted CORS.
- API list response not cacheable.
- Malformed JSON returns readable 400.

Recorded summary (exact timing not independently recoverable):
```text
ℹ tests 24
ℹ suites 0
ℹ pass 24
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

December 12 owner-provided visual verification: [empty](img/DDR-006-empty-dashboard.png), [added](img/DDR-006-subscription-added.png), [deleted](img/DDR-006-subscription-deleted.png), [refresh](img/DDR-006-refresh.gif), [server failure](img/DDR-006-server-failure.png). Source modification commit eb16a9d68b9f8b2bea90043ee553739b78426ffc. Earlier December 11 audit/integration results and historical deployment are separate; no latest production deployment, access-control test, verified restore or rollback is claimed.

## De-identified observation notes supplied by owner

Three consenting participants; local Codespaces preview reported; exact tested version, database binding and forwarded-port visibility not recorded. Two sessions predate December 11 remediation and standardized task guide. Actual private inputs and prices are excluded.

| Task | P1 | P2 | P3 |
|---|---|---|---|
| Add first | Unaided | Unaided | Unaided |
| Add second | Unaided | Unaided | Unaided |
| Identify total | Unaided | With help | Unaided |
| Add third and date | With help | Unaided | Unaided |
| Refresh | Unaided | With help | Unaided |
| Identify persisted entries, date, total | With help | Unaided | Unaided |
| Delete | Unaided | Unaided | Unaided |
| Identify remaining entries and total | Unaided | Unaided | Unaided |

- P1 teacher, Dec 13: ease 5/5; liked simplicity, renewal instructions missed, requested edit button and visual improvements; would use for organization; not disappointed if unavailable. Actual subscription data entered, owner reports known records removed afterward.
- P2 professor, Dec 10: ease 4/5; liked simplicity; wording confusing; wanted examples under fields, sometimes entered optional date unnecessarily; might use for broader recurring expenses, actual data only if secure; somewhat disappointed because replacing a populated tool would be inconvenient. No actual-data entry reported.
- P3 student, Dec 10: ease 5/5; liked updating total; renewal wording unclear; already tracks spending and would not switch; not disappointed. No actual-data entry reported.

Owner later confirmed all three ultimately identified correct outcomes, without retained exact spoken totals. This does not erase the reported assistance at earlier checkpoints. Structured request flags count P1 actual-use affirmative, P2 conditional future interest not a current request, and P3 declined; no separate spontaneous-request log.

## December 13 owner terminal output — metric query at d98e82d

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

Historical prospective usability threshold: 3/3 unaided; no actual private data or private-data requests without isolation. Recovery gate: successful disposable restore. Security gate: zero unauthorized cross-user operations and zero high/critical advisories. No access-control, restore or rollback evidence is claimed. The exact private database target in the observation sessions is unknown.

## December 14 provenance correction

Removed an exact historical duration because the original transcript was not available for confirmation in this pass. The 24/24 owner-reported count remains supported by prior records. The original reviewer response is preserved unchanged; this correction is not a new independent evaluation.
