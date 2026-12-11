# December 11 verification evidence (DDR-004/005)

Owner provided two actual Codespaces terminal transcripts in ChatGPT. AI transcribed them; these are owner-executed checks, not independent grading. Branch was ai/final-rubric-remediation; inspected remote head was 9b34a5ef7fb4bc89b5fed6a61e073b0b25a3fe57, though the transcript did not print a SHA.

| Command | Initial result | After owner upgraded Wrangler locally |
|---|---|---|
| npm ci | 40 packages added, 41 audited; 3 high findings | 85 packages added, 86 audited; 0 vulnerabilities |
| npm test | 24 pass, 0 fail, 0 skipped; 2451.51259 ms | 24 pass, 0 fail, 0 skipped; 941.128584 ms |
| npm audit | 3 high; ws via miniflare and wrangler | 0 vulnerabilities |
| npm ls wrangler miniflare ws | Remote original lockfile: 4.161.0 / 5.20261110.2-beta / 8.21.0 | 4.173.1 / 5.20261208.1 / 8.23.1 |
| node evals/queries/score-feedback.mjs docs/feedback-metrics.json | 0 sessions; outcome, leading, guardrail and disappointment counts null; NOT MEASURED; INSUFFICIENT SESSIONS | Not rerun in supplied second transcript |

Initial audit advisory: [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr), ws 8.0.0–8.22.2, high severity memory exhaustion DoS via automatic pong responses. The three reported findings were a transitive development dependency chain, not proof of a production compromise. Owner ran targeted `npm install --save-dev --save-exact wrangler@4.173.1`, then clean install, tests, audit and dependency tree. The initial gate failed; the upgraded local checkout passed. **At the time of this record the upgraded package.json and lockfile have not reached GitHub; the remote still pins 4.161.0.** Owner must commit both actual npm-generated files and push, then confirm clean checkout/retest. No integrity hashes were invented.

The upgraded install warned that node-domexception@1.0.0 is deprecated. Node also warned that SQLite is experimental. Neither warning was a failing test or an npm audit vulnerability. Track deprecation without removing transitive packages blindly.

## Scope of verification

24 tests cover 4 metric fixture checks, 5 DOM/network-double UI checks, 2 Worker error checks and 13 Worker API checks using in-memory SQLite. They cover F-01/F-05 totals, dates, persistence across simulated requests, deletion, input validation, error handling, CORS and cache policy. No real D1, browser, live release, independent grader or user sessions were verified by these runs. No production verdict is claimed. Previous historical records remain unchanged.

## Evidence excerpt after upgrade

```text
ℹ tests 24
ℹ suites 0
ℹ pass 24
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 941.128584
found 0 vulnerabilities
└─┬ wrangler@4.173.1
  └─┬ miniflare@5.20261208.1
    └── ws@8.23.1
```

Decision remains subject to all existing gates in [DECISION-001](DECISION-001.md), not merely the clean audit.
