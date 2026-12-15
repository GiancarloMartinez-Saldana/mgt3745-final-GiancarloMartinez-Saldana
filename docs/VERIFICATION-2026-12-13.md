# December 13 verification — DDR-008

The owner fast-forwarded their Codespace from ba585db to e9527556d03b547805b4b92ab9356c18bd5b7b7c and supplied actual terminal output for the following commands. This is owner-executed evidence, not independent execution by ChatGPT.

| Command | Observed result |
|---|---|
| npm ci | 85 packages added, 86 audited, 18s; 0 vulnerabilities |
| npm test | 29 passed, 0 failed, 0 skipped, 676.186139 ms |
| npm audit | found 0 vulnerabilities |

All five new DDR-008 tests passed:
- E-HW4-2 verified empty list and final deletion show zero (5.288483ms).
- Invalid prices never POST; corrected field clears aria-invalid (4.349801ms).
- Rejected save preserves input and displayed list (2.549961ms).
- Failed delete preserves visible entries (4.188029ms).
- Enforce bounded cent-precision prices at the API (4.594569ms).

Verbatim summary:

```text
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 676.186139
found 0 vulnerabilities
```

Warnings: node-domexception@1.0.0 deprecated; Node SQLite experimental. Neither is a test failure. No dependency security finding was reported. This default suite uses isolated SQLite, direct handler and DOM/network doubles; it is not a browser, actual D1 or production test.

GitHub metadata checked after receipt of the transcript confirms [PR #2](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/2) was merged (merge commit `84512b785100f316a7d1142be859d6c997fe0005`). ChatGPT did not merge it. The relative timing of the test run and merge is not established. Current evidence does not establish data isolation, latest live deployment, verified recovery or rollback. Owner's production STOP remains in effect.

Next verification: initialize a fresh temporary local D1 persistence directory; run the Worker locally on loopback, then `API=http://127.0.0.1:8791 npm test` in another terminal. Do not run tests against remote or shared private data.

## December 14 — disposable local D1 integration

The owner pulled commit 8158dc1d2e93c51bf0292c8ef5e7f2d64cf4ca00, created a fresh /tmp/mgt3745-test.zVsiuw persistence directory using mktemp, and initialized schema.sql via Wrangler 4.173.1 with --local and --persist-to. Wrangler explicitly reported local resource location and one command executed successfully. The first server-start command was accidentally concatenated twice and rejected as Unknown argument: dev. The first integration run consequently returned 15 passed / 14 failed, all HTTP failures ECONNREFUSED 127.0.0.1:8791; no HTTP assertion was exercised in that failed run.

After retrying server startup using the same disposable directory and loopback port, the owner supplied the successful response and test output:

```text
$ curl -i http://127.0.0.1:8791/entries
HTTP/1.1 200 OK
Content-Length: 2
Content-Type: application/json
Cache-Control: no-store
Vary: Origin
access-control-allow-headers: content-type
access-control-allow-methods: GET, POST, DELETE, OPTIONS

[]
```

`API=http://127.0.0.1:8791 npm test` (command as instructed; pasted prompt had a duplicated trailing fragment, but npm test output and HTTP timings establish the observed successful run):

```text
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1328.39374
```

14 API tests exercised local Wrangler/D1 via HTTP; 15 others used fixtures, DOM/network doubles or direct error handlers. This confirms local integration for the corrected candidate, not production access control or a real browser check. The initial fresh database response contained no rows; it does not verify deletion of actual participant records from any earlier database. Final post-test empty response not yet supplied. No remote database operation or deployment was performed in this verification. The existing shared D1 remains outside the approved fictional-only release boundary; production STOP unchanged.

### December 14 post-integration cleanup check

Owner repeated `curl -i http://127.0.0.1:8791/entries` after the integration suite: HTTP/1.1 200 OK, Content-Length: 2, Content-Type: application/json, Cache-Control: no-store, response body `[]`. The disposable local database was empty after test cleanup. This does not verify deletion of earlier participant records from any other database. Owner fast-forwarded to 1605cd30372e70d703386428aa093a63ff51216e; git status --short reported only an untracked temporary claude-review-bundle.txt, which must not be committed. No new deployment approval received at this point.
