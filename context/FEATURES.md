# Features and specification

## Context

Streaming viewers who already subscribe to multiple platforms face two related but distinct frictions: they lose track of what they're actually paying for (both interviewees underestimated their subscription count when asked directly), and when they can't quickly find something appealing, they default to a low-risk rewatch or leave the platform entirely rather than searching harder (INT-01's Gilmore Girls fallback, INT-02's shift to YouTube). A related thread from INT-02 is a shift toward wanting to watch with focus and in order, rather than passively or out of sequence. The desired progress is for a viewer to make an intentional, low friction choice about what to watch and what to pay for, without needing to open five apps or mentally track five bills.

## Users

PROFILE-01 — College student who shares streaming accounts with roommates and family. Frequently can't decide what to watch and defaults to rewatching a familiar comfort show (Gilmore Girls) rather than risk disappointment on something new. Budget-conscious, shared-account friction includes ads on a roommate's cheaper tier and repeated logouts from an out-of-state location. Evidence: INT-01, JOB-01.
PROFILE-02 — Fraternity member with mostly personal subscriptions. Has shifted from casual, out of order childhood viewing to watching with deliberate focus and intent. Follows a structured decision path (time available → format → Recommended/My List → browse) and, when nothing fits, switches platforms (YouTube), waits, or pirates rather than adding a new subscription. Evidence: INT-02, JOB-02.

## Final-project implementation boundary (reconciled 2026-11-14)

This document **preserves the broader September 2026 HW3 product concept** and its original acceptance criteria for traceability. Not every listed feature is implemented. The final project's working, verified subset is **F-01** (manual subscription list and monthly total), **F-05** (name, price, optional renewal date), validation, and create/read/delete using a Cloudflare Worker and shared D1 database. The final app **does not** implement **F-02** safe picks, **F-03** mood/format search, **F-04** usage nudges, or **F-06** explanation-based recommendations. It also **does not edit** an existing subscription; delete-and-readd is the available workaround. Historical Behavior steps 3–7 and the related Acceptance rows are **deferred, not silently PASS**. HW5 verification records below remain historical evidence; the final repository independently passed seven local Worker API tests on November 12, and the user confirmed live save/reload/delete with fictional data.

The reason for the narrowed scope is in [the final project decision](../docs/ADR-001.md) and [PROJECT.md](PROJECT.md): a small, inspectable cost-awareness prototype, rather than a catalog/recommendation engine or a private financial account. **This reconciliation was written after the November 12 milestone snapshot; it does not change the original September spec or its prediction history.**

## Scope (original broader product proposal)

Included behavior:

A dashboard where a user manually enters or confirms which streaming services they subscribe to and at what price.
A single search/browse view that lets a user filter by mood and format (short vs. long form) across the services they've entered.
A "pick for me" flow with two modes: a low-risk familiar pick, or a filtered new suggestion matched to available time and format.
Visibility into estimated monthly spend across entered subscriptions.

Non-goals:

The app does not log into or scrape streaming accounts via credentials; all subscription data is user-entered.
The app does not stream, host, or link to pirated content, regardless of what INT-02 reported doing.
The app does not execute cancellations or any payment action on the user's behalf, it surfaces information, the user acts on it elsewhere.
The app does not attempt to solve account sharing/login kickout problems (INT-01's HBO Max out-of-state issue), that's a platform side limitation, not something this app can fix.

### Kano hypotheses
Provide at least six features. For each, name the user segment, date, category, and evidence-based reasoning. These are tentative hypotheses, not validated survey findings.

| Feature ID | Feature | Kano hypothesis | Segment / date | Evidence and reasoning |
|---|---|---|---|---|
| F-01 |Subscription cost dashboard (all entered services + total monthly spend)|Must-be|Both segments/ 9/10/26|Both participants underestimated their own subscription count by 1–2 services when asked directly (INT-01: guessed 5, actual 7; INT-02: guessed 4, actual 5). Its absence is already causing quiet confusion; without it, users are surprised by their own spend.|
| F-02 |"Pick for me" - safe mode (surfaces a familiar/rewatched title)|Attractive|PROFILE-01 / 9/10/26|INT-01 described defaulting to Gilmore Girls ~99% of the time as a compromise, not a genuine first choice, an explicit low-effort, low-risk shortcut matches her reported workaround directly.|
| F-03 |Cross-platform mood/format filter (short vs. long-form, across all entered services)|Performance|PROFILE-02/ 9/10/26|INT-02 already performs this filtering manually and sequentially (time available → format → Recommended tab → My List → browse) inside a single app; consolidating it across apps is a direct extension of an existing behavior, and more coverage should map to more satisfaction.|
| F-04 |Per-service "last opened" usage nudges (e.g., "you haven't opened this in 60 days")|Reverse|PROFILE-01 / 9/10/26|INT-01 explicitly said she doesn't consider any subscription useless even if underused, framing each as providing unique value "even if not a lot." A nudge implying she should reconsider low-usage services works against that stated attitude and risks feeling judgmental rather than helpful.|
| F-05 |Manual subscription entry with price and renewal date|Must-be|Both segments / 9/10/26|This is the underlying data source that makes F-01 possible at all; without it, the cost dashboard cannot function. Neither participant mentioned wanting this specifically, which is typical of Must-be features, its absence would be the noticeable failure, not its presence.|
| F-06 |"Why I picked this" reasoning shown on suggestions (e.g., "You've watched this 3 times before" or "Matches: 20 min, comedy, on a service you already pay for")|Attractive|Both segments / 9/10/26|Neither participant asked for this, but it targets what both distrust about picking something new, INT-01 says new choices are "disappointing"; INT-02 relies on curated sources ("been told its good/recommended") rather than blind browsing. A visible reason turns a suggestion into something closer to a trusted recommendation instead of another blind gamble.|

## Behavior

1. On first use, the user manually enters each streaming service they subscribe to, its monthly price, and (optionally) its renewal date (F-05).
2. The dashboard displays the full list of entered services and a running total of monthly spend (F-01).
3. From the dashboard, the user selects "What should I watch?" and chooses one of two modes: Safe pick or Something new.
4. If Safe pick is chosen, the system returns one title (or a select few) that the user has marked as a past favorite and if they have none then the system will choose frequently rewatched, at random or by recency (F-02).
5. If Something new is chosen, the user selects a mood/format filter (short vs. long form; a small set of genre tags), and the system returns a filtered list of titles drawn only from the services the user has entered (F-03).
6. If the filtered list in step 5 returns zero results, the system displays a message stating no matches were found in the user's current subscriptions, rather than silently returning nothing or suggesting an unowned service.
7. Whenever the system returns a suggested title in either mode, it displays a one-line reason for that suggestion alongside it (F-06).
8. The user can, at any time, edit or remove a subscription entry, which immediately updates the spend total in step 2.

## Constraints

Platform: Web application, responsive for mobile browser use; no native app required for this spec.
Data: All subscription and price data is user-entered and self-reported; the system does not verify accuracy against any billing source.
Privacy: No streaming account credentials are collected, stored, or transmitted at any point.
Scope limit: The system does not access or index actual streaming catalogs; the "Something new" filter (F-03) operates only over content the user has manually tagged or a static demo dataset, not a live catalog integration.
Timing: The dashboard total (step 2) shall reflect an edited entry (step 8) without requiring a page reload.

## Acceptance

- Ubiquitous: The system shall not display, link to, or reference pirated content sources at any point in the "Something new" or "Safe pick" flows.
- Event-driven: When a user adds a new subscription entry with a price, the system shall update the total monthly spend shown on the dashboard within 2 seconds.
- State-driven: While a subscription list contains zero entered services, the system shall disable the "What should I watch?" button rather than allow the user to reach an empty Safe pick or Something new flow.
- Unwanted: If a mood/format filter returns zero matching titles, then the system shall display a message stating no matches were found, rather than an empty screen or a suggestion outside the user's entered services.
- Optional: Where a subscription entry includes a renewal date, the system shall display that date alongside the service in the dashboard list.
- Unwanted: If a submitted service name is empty or a submitted price is not a positive number, then the system shall display a distinct error message for each case and shall not save the entry.
- State-driven: While a save operation fails, the system shall preserve the entry in the input field and shall not modify the previously saved list or total.

## Handoff reflection

I asked a reader (Claude) to check FEATURES.md against the "could two competent people disagree" test. Three real gaps surfaced. First, Behavior step 4 never defines whether "favorite" is user-marked or system-inferred, and separately gives two conflicting selection rules ("at random or by recency"). Second, Behavior and Acceptance contradicted each other on F-06: Behavior implies a reason is always shown, while the Optional acceptance criterion implies it's sometimes absent. I revised step 4 to have an order of operations and reconciled F-06 to actually be optional instead of a more important feature. Smaller gaps remain unresolved: the empty-subscription-list state referenced in Acceptance never appears in the numbered Behavior sequence, and the zero-favorites edge case for Safe pick isn't handled anywhere. These are acceptable remaining limits for this pass, but a future revision should walk Behavior and Acceptance side by side to confirm every acceptance criterion maps to an explicit step.


## Verification

**Scope note:** Per ADR-001 and the assignment's "choose small" guidance, only F-01 (subscription cost dashboard) and F-05 (manual subscription entry) were selected for the HW3 build. Statements tied to unselected features (F-02 Safe pick, F-03 filtering, F-06 reasoning display) are marked CANNOT TEST YET, since those flows were never implemented this cycle.

| # | Acceptance statement | Result | Evidence / reason |
|---|---|---|---|
| 1 | Ubiquitous: no pirated content sources referenced in Safe pick / Something new flows | CANNOT TEST YET | Neither flow (F-02/F-03) was built this cycle; out of scope per ADR-001. |
| 2 | Event-driven: adding a subscription updates total spend within 2 seconds | PASS | Added three subscriptions (netflix $20, hulu $13, spotify $15); total updated to $48.00 immediately on each addition. See [screenshot](../docs/subscription-dashboard.png). |
| 3 | State-driven: "What should I watch?" disabled with zero entries | CANNOT TEST YET | This button belongs to the F-02/F-03 flow, not built this cycle. |
| 4 | Unwanted: zero filter matches show a no-matches message | CANNOT TEST YET | Mood/format filter (F-03) not built this cycle. |
| 5 | Optional: renewal date displayed alongside service when given | FAIL | No renewal date field exists in `index.html`/`app.js`. Genuine gap between Behavior step 1 and shipped code. |
| 6 | Unwanted: invalid service name or price rejected with a distinct error, entry not saved | PASS | Tested empty service name and $0/negative price separately; each produced a distinct, correct error message and no invalid entry was saved. |
| 7 | State-driven: failed save preserves the entry and leaves prior list/total unchanged | PASS | Tested with `?failSave` in the URL; correct error message shown, entry remained in the input field, and the previously saved list and total were unmodified. |

## HW4: Acceptance additions (EARS)

HW4 moves F-01/F-05 storage from localStorage to Cloudflare D1 (ADR-002). These statements cover the new server and the failures it brings. Each Worker endpoint quotes its statement in a comment in `worker.js`.

- **U-HW4-0 (Ubiquitous):** THE SYSTEM SHALL return all saved subscriptions in creation order.
- **E-HW4-1 (Event-driven):** WHEN a valid subscription is submitted, THE SYSTEM SHALL store it on the server and confirm it on the page.
- **E-HW4-2 (Event-driven):** WHEN the user removes a subscription, THE SYSTEM SHALL delete it on the server so the total no longer includes it.
- **S-HW4-3 (Ubiquitous):** THE SYSTEM SHALL return stored subscriptions to any browser, including one whose site data was cleared.
- **U-HW4 (Unwanted, the HW4 validation rule in `worker.js`):** IF a submitted price is not a number greater than 0, THEN THE SYSTEM SHALL reject it and say why. *Why it's on the server too:* the page already checks this (HW3 statement 6), but anyone can `POST` with `curl`. One bad price would corrupt the total every user sees. The D1 column has `CHECK (price > 0)` as a backstop.
- **U-HW4-5 (Unwanted):** IF the service name is missing, empty, or longer than 200 characters, THEN THE SYSTEM SHALL reject it and say why.
- **U-HW4-6 (Unwanted):** IF the server can't be reached or returns an error, THEN THE SYSTEM SHALL tell the user on the page, keep what they typed, and not throw in the console.

## HW4: Verification

**How it was walked (9/24/26):** against `npm run dev` (the real `worker.js` on wrangler's local D1 emulator), with the page served on `http://127.0.0.1:5500`. Browser steps were scripted with Playwright (Chromium). Worker responses were checked with `curl`. The three rows a user can see (return entries in order, store a valid entry, survive a cleared cache) were then re-walked on the deployed Worker on 9/24/26 and passed (see [docs/see-it-work-deployed.gif](../docs/see-it-work-deployed.gif)). The other rows stand on the local walk of the same `worker.js`.

| Statement | HW3 verdict | HW4 verdict | Reason / evidence |
|---|---|---|---|
| Return entries in order (U-HW4-0) | PASS | PASS | `GET /entries` returned `[]` when empty, then rows in id order after three `POST`s. |
| Store valid entry (E-HW4-1) | PASS | PASS | `POST {"service":"Netflix","price":20}` returned `201`. The page showed Netflix, Hulu, and Spotify with a total of $48.00. |
| Reject missing text / invalid name (U-HW4-5) | PASS (page only) | PASS | The page rejects an empty name before sending. The server rejects a missing name and a 201-character name with `400 service name must be 1-200 characters`. |
| **Reject non-positive price (U-HW4, new rule)** | PASS (page only) | PASS | `price: 0`, `-3`, and `"12"` (a string) each returned `400 price must be a number greater than 0`. A forced 400 on the page showed "Could not save: price must be a number greater than 0. Your entry is still here." and kept the input. |
| Survive cleared cache (S-HW4-3) | CANNOT TEST YET | PASS | Cleared all site data for the page origin (cookies, localStorage, and the rest), reloaded, and all three entries plus the $48.00 total came back. A second, fresh browser profile saw the same three. See [docs/see-it-work-deployed.gif](../docs/see-it-work-deployed.gif). |
| Delete updates total (E-HW4-2) | PASS | PASS | Deleting Hulu took the total to $35.00. `DELETE /entries/99` returned `404 no such entry`. |
| Server unreachable (U-HW4-6) | — | PASS | Simulated with `?serverDown` (the page points at port 9, where nothing listens). The page showed "Could not reach the server. Your subscriptions are safe; try again shortly." and nothing was thrown in the console. See [docs/server-unreachable.png](../docs/server-unreachable.png). DevTools → Network → Offline works on the deployed page too. |
| Server returns 500 (U-HW4-6) | — | PASS | Ran the Worker with no D1 binding: it returned `500 server error: no D1 binding. Check database_id...`. A forced 500 on the page showed "Could not load your subscriptions (server said 500). Try reloading." |
| Server returns 400 (U-HW4-6) | — | PASS | Invalid JSON returned `400 body must be JSON`. A `null` body returned `400 body must be a JSON object`. The page shows the server's reason (see the price row). |
| User values can't rewrite the SQL | — | PASS | A service name of `x'); DROP TABLE entries;--` was stored as plain text and the table survived, because every value goes through `bind()`. |
| HTML in a name is not executed | PASS | PASS | A name of `<img src=x onerror=alert(1)>` rendered as text, with no `<img>` in the DOM (`textContent`). |
| CORS limited to my page | — | PASS | A preflight from `http://127.0.0.1:5500` got `Access-Control-Allow-Origin` echoed back. A preflight from `https://evil.example` got no allow-origin header, so the browser blocks it. |
| Second client writes to the same table | — | DEFERRED | Two browsers do share one table (verified above), but there's no per-user separation or conflict handling. ADR-002 defers private lists to ADR-003. |
| HW3 #1 (Ubiquitous): no pirated content in Safe pick / Something new | CANNOT TEST YET | CANNOT TEST YET | Still true for the same reason: F-02/F-03 were never built (ADR-001 scope). Moving storage to a server doesn't create those flows. |
| HW3 #2 (Event-driven): adding a subscription updates the total within 2 seconds | PASS | PASS | The total now comes back from the server after each save. In the scripted local run each add showed the new total before the next step. On the deployed page the $48.00 total loaded with the list (see the GIF). Not timed with a stopwatch against the 2-second limit. |
| HW3 #3 (State-driven): "What should I watch?" disabled with zero entries | CANNOT TEST YET | CANNOT TEST YET | The button belongs to F-02/F-03, which are still not built. |
| HW3 #4 (Unwanted): zero filter matches show a no-matches message | CANNOT TEST YET | CANNOT TEST YET | The mood/format filter (F-03) is still not built. |
| HW3 #5 (Optional): renewal date shown | FAIL | FAIL | Still not built. Out of scope for HW4, which changed where data lives, not what is collected. |
| HW3 #6 (Unwanted): invalid name or price rejected with a distinct message, not saved | PASS | PASS | The page still gives a distinct message for an empty name and for a $0 or negative price, and sends nothing. The Worker now enforces the same two rules with its own 400 messages (rows above). |
| HW3 #7 (State-driven): a failed save keeps the entry and leaves the list and total unchanged | PASS | PASS | HW3 tested this with `?failSave`. In HW4 a forced 400 from the server showed "Could not save: … Your entry is still here." The typed name stayed in the input, and the list and total were not redrawn. |

## AI assistance
I asked it to help me have arrows for clear visuals. It also helped me organize all my points to develop my kano hypotheses and other structural details. Lastly I made a new chat and dropped in all of the assignment info and what I wrote and asked it to be my peer because it is late on a Thursday (I hope this is allowed), and I knew it would be a more thorough check anyways.

**HW4:** Claude Code (Anthropic's coding agent, run from claude.ai) drafted the HW4 statements and ran the verification walk above: `curl` against the local Worker, plus a scripted Playwright browser. The verdicts come from that run's output, not from reading the code. The deployed-URL walk is still mine to do.

## HW5: The delegated feature (rows marked for the tool)

**Feature:** F-05 renewal date. HW3 statement #5 has been FAIL since HW3
because no renewal-date field was ever built. HW5 delegates it. The rows
marked **[HW5 DELEGATE]** are the ones the tool is asked to implement; every
other row in this file is context and must keep passing.

- **O-HW5-1 (Optional) [HW5 DELEGATE]:** WHERE a subscription entry includes a renewal date, THE SYSTEM SHALL display that date alongside the service in the dashboard list. *(HW3 #5, unchanged wording.)*
- **E-HW5-2 (Event-driven) [HW5 DELEGATE]:** WHEN a valid subscription is submitted without a renewal date, THE SYSTEM SHALL store it and show it with no date, exactly as before.
- **U-HW5-3 (Unwanted) [HW5 DELEGATE]:** IF a submitted renewal date is not a real calendar date in `YYYY-MM-DD` form, THEN THE SYSTEM SHALL reject the entry and say why.
- **S-HW5-4 (Ubiquitous) [HW5 DELEGATE]:** THE SYSTEM SHALL store the renewal date on the server with the rest of the entry, so it survives a cleared cache like the name and price do (ADR-002).

Out of scope for HW5: reminders before a renewal, sorting by renewal date,
editing an existing entry's date (delete and re-add instead).

## HW5: Verification

**How it was walked (October 1, 2026):** against `npm run dev` (the HW5
`worker.js` on wrangler's local D1, after running
`migrations/0001_add_renewal_date.sql` on a copy of the HW4 table), with the
page served on `http://127.0.0.1:5500` and driven in Chromium by Playwright.
`npm test` ran the same rows as code. **Deployed, October 2, 2026:** after
`npm run db:migrate` (1 query, the 5 existing rows kept with no date) and
`npm run deploy`, `npm test` against
`https://mgt3745-hw4.mgt3745-hw4-giancarlo.workers.dev` passed 7 of 7
([docs/npm-test.png](../docs/npm-test.png)), so the Worker rows below hold on
the live table too. The page row (O-HW5-1) was then walked by hand on the
deployed page. "PASS (local)" remains only on the XSS row, which was not
re-run live.

| Statement | HW4 verdict | HW5 verdict | Reason / evidence |
|---|---|---|---|
| O-HW5-1: renewal date shown when given (HW3 #5) | FAIL | PASS | Netflix saved with 2026-10-15 shows "Renews October 15, 2026" under its price in a `<time datetime="2026-10-15">`. A browser set to Los Angeles time shows the same day, not Oct 14. See [docs/renewal-date.png](../docs/renewal-date.png). | **Deployed, October 2:** I saved "Test", $1, with a renewal date on the live page; "Renews …" showed under it and was still there after a reload; then I deleted it. After bolt-001 was integrated and fixed (DDR-001), the same walk was repeated locally in New York and Berlin time and passed, and I recorded it on the live page ([docs/see-it-work-renewal.gif](../docs/see-it-work-renewal.gif)).
| E-HW5-2: no date still saves, shown with no date | — | PASS | Peacock saved with the date left empty: 201, row shows no "Renews" line, `renewal_date` is `null` in GET. eval #6. |
| U-HW5-3: bad date rejected with a reason | — | PASS | `2026-02-30`, `10/15/2026`, `2026-13-01` and the number `20261015` each return `400 renewal date must be a real date in YYYY-MM-DD form`, nothing stored (eval #7). A forced bad date on the page showed "Could not save: renewal date must be… Your entry is still here." and kept the typed name. |
| S-HW5-4: date stored on the server | — | PASS | A fresh browser context (no site data) shows all three renewal dates, because they come from GET, not the browser. eval #5. |
| HTML in a name is not executed (with a date) | PASS | PASS (local) | `<img src=x onerror=alert(1)>` with a date saved: no `<img>` in the list. |
| HW4 rows (order, store, price rule, missing name) | PASS | PASS | evals #1–#4, unchanged assertions. |
| Same evals against the HW4 Worker | — | 4 of 7 | The three HW5 tests fail on the HW4 Worker, so they test the feature, not the setup. |

## December 11 candidate verification

[Owner-run isolated tests](../docs/VERIFICATION-2026-12-11.md) passed 24/24, including F-01/F-05 and E-HW4-2. No new feature scope accepted. The last-deletion empty total remains blank; [kept-human candidate](../docs/HUMAN-BUILD-GUIDE.md) is reserved for owner implementation. Historical timing and browser results are not reclassified as fresh production evidence.

## December 13 current candidate (DDR-006/008)

The December 11 blank-total statement above is historical. The owner modified the dashboard to show $0.00 after a verified empty read and final deletion; see [DDR-006](../docs/DDR-006.md). Claude reported reproducing the empty result with a stub. DDR-008 adds regression coverage, not yet executed. **U-DDR008-1:** IF a submitted monthly price is not a finite USD number from $0.01 through $10,000 inclusive, with at most two decimal places, THEN THE SYSTEM SHALL reject it and explain the allowed range. **O-DDR008-2:** WHERE a user knows their next payment date, THE SYSTEM SHALL allow them to enter it optionally; otherwise the field may be blank. The interface now labels it Next payment date; the stored column remains renewal_date. F-01/F-05 remain the implemented scope; edit, recommendations and broader expenses remain deferred. No new production verdict is implied.

## December 14 deployment boundary

Current F-01/F-05 classroom implementation uses dedicated D1 (ADR-003); no private-data use. DDR-008 price/date requirements passed local tests; 29/29 including local D1, current classroom deployment confirmed. Final live browser and Pages verification pending. Historical recommendations remain excluded.
