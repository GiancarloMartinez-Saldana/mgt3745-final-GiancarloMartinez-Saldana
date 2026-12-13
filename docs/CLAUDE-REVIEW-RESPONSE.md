# Claude revised review — owner-supplied response

Received December 13, 2026. Model/version not supplied. Original response retained below; reported executions are Claude's claims, not ChatGPT's independent reproduction.

---

I'll read the attached bundle from disk to check the code and documents directly.

### Revised independent evaluation (candidate 351dec6, bundle supplied by owner)

**How I verified.** Three kinds of evidence appear below.

- **Inspected:** I read the source text in the bundle.
- **I ran:** I extracted `app.js` and `worker.js` to a scratch folder and ran them with stub DOM and stub DB objects, in a local sandbox with no network and no live API. I also compared the two `app.js` copies and recomputed the contrast ratios.
- **Owner-reported:** test runs, screenshots and sessions that I only read about.

I did not run `npm test`, because the bundle lacks `evals/local-worker.mjs`, the 4-test metric test file and `package-lock.json`. The owner's 24/24 result therefore remains owner-reported. I could not view the DDR-006 images, so the $0.00 screenshots are unseen.

| #  | Criterion                                        | Verdict                              | Evidence                                                                                                                                                                                                                                                                                                                                                           | Limitations                                                                                                                                                                                                                                                                                                             |
| -- | ------------------------------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1  | Correct list and total, including empty $0.00    | **Yes** (candidate code)             | **Inspected:** `renderNotes()` sets the total unconditionally from `reduce(...,0)` and shows the empty-state text. **I ran:** with `[]` the total read "Total monthly spend: $0.00" and the empty state stayed visible. `0.1+0.2` rendered $0.30.                                                                                                                  | No automated test covers the empty or last-delete state: all 5 UI tests start with 2 rows. The unbounded-price defect (row 7) makes the total show "$∞" for 2×1e308 and "$0.00" for a $0.004 row. A stub is not a browser. The 2-second criterion was never timed. The live site was not shown to be running this code. |
| 2  | Optional renewal date, persistence after refresh | **Partially**                        | **Inspected and ran:** the Worker accepts a null/absent date and rejects `0000-01-01` with a 400. The date is stored via `bind` and rendered in `<time>` with a UTC-safe format. Owner tests cover store, return and no-date.                                                                                                                                      | DEPLOY.md says the live renewal-date round trip "was not separately checked" on the final Worker. The Oct 2 live check was on the older HW4 Worker. Persistence tests use in-memory SQLite, not D1. P1 needed help at the date and persistence steps.                                                                   |
| 3  | Intuitive use without instructions               | **Partially**                        | The form has labels, an "(optional)" tag and help text. Add and delete were unaided for 3/3 participants. Only 1 of 3 completed the full cycle unaided (`feedback-metrics.json`).                                                                                                                                                                                  | n=3. Two sessions predate the Dec 11 fixes. The tested version and DB were not recorded. Wording confusion (P2, P3) and a missed instruction (P1) were reported.                                                                                                                                                        |
| 4  | Value sufficient for regular adoption            | **No** (not demonstrated)            | 0 "very disappointed", 1 somewhat, 2 not. P1 expressed use, P2 conditional, P3 declined.                                                                                                                                                                                                                                                                           | n=3, and the participants are not the profiled student users. P1's interest rests on real data entered into an unisolated system.                                                                                                                                                                                       |
| 5  | Trustworthy with private financial data          | **No**                               | **I ran:** an unauthenticated `GET /entries` returned 200 and an unauthenticated `DELETE /entries/1` returned 204. The Worker has no auth, and the code comment itself says CORS does not protect "the table from curl". The guardrail breach is on record: 1 request and 1 entry.                                                                                 | The UI warning ("Use fictional…") was present and did not prevent the incident. Deletion of P1's data can't be verified, and the Cloudflare request metadata, logs and backups can't be checked. The older Worker sharing this D1 may still be live; I can't verify that.                                               |
| 6  | Real-world production readiness                  | **No**                               | There is no auth, no row cap or rate limit, and no observability: the 500 handler swallows the error with no logging.                                                                                                                                                                                                                                              | The three-gate decision rule (DECISION-001) is unmet. Edit is not built.                                                                                                                                                                                                                                                |
| 7  | Input validation and understandable errors       | **Partially**                        | **Inspected and ran:** the service name is 1–200 characters (type-checked), the price must be a finite number > 0, the date must be a real calendar date, and malformed JSON gets a readable 400. Messages are plain.                                                                                                                                              | There is no price ceiling or cent precision. I ran 1e308 (accepted → "$∞" total) and 0.001 (accepted). `worker.js` itself says one bad price "would corrupt every user's total". `aria-invalid` stays stale after the user fixes one field.                                                                             |
| 8  | Failed requests, data preserved, truthful UI     | **Yes**                              | **I ran:** a failed initial read gives a blank total, the empty state hidden, and the "may be out of date" message. **Inspected:** inputs are cleared only after a successful save, and a thrown POST gives "Could not confirm the save…".                                                                                                                         | After a post-write read failure, the old total stays visible, but it is flagged as possibly stale. Automated tests cover only 2 failure scenarios. A 400/500 on POST and a failed delete are untested by automation.                                                                                                    |
| 9  | Parameterized SQL and safe rendering             | **Yes**                              | **I ran:** the stub DB saw exactly three constant SQL strings. A hostile name `x'); DROP TABLE entries;--` arrived only as a bound parameter. **Inspected:** there is no `innerHTML` in `app.js`; all user text uses `textContent`.                                                                                                                                | Real D1 was not exercised. `public/index.html` and `public/styles.css` were not bundled. No CSP or security headers are set.                                                                                                                                                                                            |
| 10 | Style and accessibility constraints              | **Partially**                        | **I ran:** I recomputed contrast and it matches STYLE.md: white on primary 12.68, text on background 13.67, error 8.12, focus ring 3.93, border 6.01. **Inspected:** the CSS tokens match STYLE.md and raw hex appears only in `:root`. The form has labels, `aria-describedby`, `role=alert/status`, 44px targets, 16px minimum text, and no modals or animation. | No browser, keyboard, screen-reader, zoom or mobile test exists, and the UI tests disclaim it. Focus moves to the name field after delete. Stale `aria-invalid` as in row 7. The Worker serves `public/`, but the CSS and HTML I read were the root copies. Only the two `app.js` copies are confirmed identical.       |
| 11 | Deployment, recovery, rollback, RAT              | **No** (earlier-version deploy only) | DEPLOY.md: a Nov 12 deploy of an earlier version, a fictional-data smoke test, and a local-only export.                                                                                                                                                                                                                                                            | Rollback and restore have not been run. The Dec 11 notes say there was no live deployment. This candidate is not shown to be deployed. No RAT was performed.                                                                                                                                                            |

### Outdated or contradictory documentation

- **FEATURES.md (Dec 11 section):** it says the last-deletion total "remains blank", but the code now shows $0.00. DDR-006 and the code are newer.
- **DEPLOY.md:** it reports 0 vulnerabilities at Wrangler 4.161.0, but VERIFICATION-2026-12-11 recorded 3 high findings at 4.161.0 and 0 only after the upgrade to 4.173.1. DEPLOY.md also still cites "7/7" tests and DECISION-001's gate does too, against the current 24.
- **Remote lockfile:** VERIFICATION says the remote still pinned 4.161.0. `package.json` now shows 4.173.1, but I can't check the lockfile.
- **`worker.js` comment:** it says the bare root URL returns entries. With `[assets]` serving `index.html` (an assumption: `public/index.html` was not bundled), `/` likely serves the page.
- **ARCHITECTURE.md:** it says `worker.js` is "about 100 lines". The file is now about 160. The "ACTIVE in Module 3" header is stale, though the addendum partly flags it.
- **Deploy name mismatch:** the Oct 2 live check used the HW4 Worker name, while DEPLOY.md concerns the final Worker.
- **Hand-built claim (DDR-006):** its own supplement says the implementation was "guided human editing", so the claim is for the instructor to judge.
- **Metrics scorer:** `demoTaskThreshold` returns STOP whenever a private-data request is observed, even with 3/3 unaided sessions. The usability gate is separately not met (1 of 3), but the STOP label mixes the two gates.

### (a) Most serious gaps

1. No access control, and a real-data incident has already happened.
2. No recovery, rollback or RAT evidence. The deploy is of an earlier version, and the final Worker's live renewal-date round trip has not been checked.
3. The usability gate was missed (1 of 3 unaided), and two sessions were on pre-remediation code.
4. Unbounded price and unlimited rows let anyone distort the shared total.
5. Test coverage gaps and stale documentation (see the contradiction list above).

### (b) Verdict

- **Fictional-data prototype: ITERATE** (unchanged, but closer). The inspection and my stub runs raise confidence in the core spec: total, empty $0.00, validation, SQL safety and truthful failure handling. Two items block a SHIP label on this version: the pre-registered 3/3 unaided threshold was not met, and the validation hole (row 7). It becomes a defensible SHIP-as-class-demo once fixed and retested, with the shared-data warning kept.
- **Real-data deployment: STOP.** Nothing in the bundle changes this: no auth, an unauthenticated read and delete confirmed in code, one guardrail breach, and no recovery evidence.

### (c) What would change the judgment

- **Toward SHIP-as-demo:**&#x20;
  - Cap price and cent precision, on both server and client.
  - Add a row cap.
  - Add automated tests for the empty/last-delete state and for a 400 on save.
  - Clear `aria-invalid` when a field is fixed.
  - Update the contradicted docs.
  - Deploy this exact commit, then run a smoke test with a renewal date.
  - Run 3 or more fresh fictional-data sessions on that commit, recording the version and database, with 3/3 unaided.
- **Toward real-data:** all of the following.&#x20;
  - Per-user auth.
  - A cross-user access test with zero unauthorized operations.
  - A passing disposable D1 restore.
  - A rehearsed rollback.
  - Retirement of the old Worker sharing the DB.
  - Verified deletion of P1's data.
- **For accessibility claims:** keyboard and screen-reader runs and zoom/mobile checks.

### (d) Files accessed and what I could not verify

- **Read from the bundle:** `PROJECT.md`, `FEATURES.md`, `ARCHITECTURE.md`, `STANDARDS.md`, `STYLE.md`, `app.js`, `public/app.js`, `index.html`, `styles.css`, `worker.js`, `schema.sql`, `wrangler.toml`, `package.json`, the three test files, `score-feedback.mjs`, `VERIFICATION-2026-12-11.md`, `feedback-metrics.json`, `DDR-006.md` and `DEPLOY.md`. Plus INDEPENDENT-EVIDENCE.md from earlier.
- **I ran:** the stub DOM and stub DB runs, the `app.js` comparison and the contrast computation.
- **Not verified:**&#x20;
  - `npm test` (missing `local-worker.mjs`, the 4-test metric test file and `package-lock.json`).
  - Real D1, the live site, and a real browser.
  - The DDR-006 images.
  - The `public/` copies of the HTML and CSS.
  - Whether 351dec6 contains commit eb16a9d.
  - Everything the owner reports about sessions and past deployments.
  - The linked files: `ADR-001`, `ADR-002`, `DECISION-001`, `HUMAN-BUILD-GUIDE`, `AUDIT.md`, `SOURCING-AUDIT.md` and the other docs the bundle mentions.
