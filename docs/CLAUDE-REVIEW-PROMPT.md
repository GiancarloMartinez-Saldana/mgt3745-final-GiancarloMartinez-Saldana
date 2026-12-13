# Claude independent review prompt — DDR-007

Copy the prompt below into a fresh Claude conversation after DDR-007 is committed. Record the actual model. Do not provide the owner's pre-recorded judgments or ChatGPT's recommendation before the review. If a linked source cannot be opened, attach the specific public file or paste its text; do not include credentials or participant financial details.

---

You are an independent, read-only reviewer of my MGT 3745 final project, a streaming subscription cost tracker. Evaluate the evidence, not my grade or another AI's opinion. The candidate is pinned at commit 351dec620b191496509c0a61390a6cdabcc1e8e5. Do not modify files, call the live API, or access any participant data. Do not read the owner's judgment or decision recommendation before producing your own assessment.

Inspect these exact candidate files:
- [Requirements and EARS](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/context/FEATURES.md)
- [Project measures](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/context/PROJECT.md)
- [Architecture](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/context/ARCHITECTURE.md)
- [Standards](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/context/STANDARDS.md)
- [Style](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/context/STYLE.md)
- [Frontend](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/app.js), [Worker frontend](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/public/app.js), [HTML](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/index.html), [CSS](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/styles.css)
- [Backend](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/worker.js), [schema](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/schema.sql), [Wrangler configuration](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/wrangler.toml)
- [UI tests](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/evals/ui.test.js), [API tests](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/evals/worker.test.js), [error tests](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/evals/worker-errors.test.js), [metric scoring](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/evals/queries/score-feedback.mjs)
- [Owner-recorded verification](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/docs/VERIFICATION-2026-12-11.md), [structured observations](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/blob/351dec620b191496509c0a61390a6cdabcc1e8e5/docs/feedback-metrics.json)
- The separately attached INDEPENDENT-EVIDENCE.md contains de-identified observation notes and owner-supplied terminal evidence. Treat historical tests and reported observations as evidence, not your own executed tests.

Return a table with verdict (Yes / Partially / No / Insufficient evidence), evidence (file/line or specific supplied observation), and limitations for each:
1. Correct list and monthly spending calculation, including empty total.
2. Optional renewal date and persistence after refresh.
3. Intuitive use without instructions.
4. Value sufficient for regular adoption.
5. Trustworthiness with private financial information.
6. Readiness for real-world production.
7. Input validation and understandable errors.
8. Failed requests and preservation of data / truthful UI.
9. Parameterized SQL and safe rendering.
10. Style and accessibility constraints.
11. Actual deployment, recovery, rollback, and RAT/production evidence.

Then state: (a) the most serious gaps, (b) whether the observed outcome, leading indicator and guardrail justify SHIP, ITERATE or STOP, distinguishing fictional prototype from real-data deployment, (c) what evidence would change that judgment, and (d) which files you actually accessed and what you could not verify. Do not claim to have run tests or accessed a site unless you actually did. No invented results. Keep the response concise enough to record in a course portfolio.

---

## Follow-up after GitHub fetch rate limit

Owner was instructed to upload a text bundle generated by git show at the original candidate commit, containing the specified context/source/test files plus package.json, DDR-006 and DEPLOY.md. The follow-up prompt supplied to the owner was:

I have attached the source code, specification, architecture, tests, deployment documentation, and verification evidence directly to bypass GitHub's fetch rate limit.

Please repeat your original independent evaluation of all 11 criteria using these additional materials.

Specifically:
- Verify the empty-dashboard $0.00 functionality against app.js and DDR-006.
- Inspect the actual code for validation, error handling, SQL safety, and safe rendering.
- Evaluate styling and accessibility based on the HTML and CSS.
- Distinguish source-code inspection from independently executed testing.
- Identify any outdated or contradictory documentation.
- Reassess your SHIP, ITERATE, or STOP verdict based on the additional evidence.

Maintain your independence and do not assume any unverified requirement has passed. Return the complete revised evaluation table, supporting evidence, limitations, and final recommendations.
