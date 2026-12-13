# Independent judgment evaluation preparation (DDR-005)

Independent comparison not performed; initial owner assessment recorded below. Owner must commit a prior DDR for any new AI grader before opening that tool; use a grader not responsible for this branch implementation. Give the exact candidate commit/diff, relevant EARS, raw terminal output, actual raw de-identified feedback records and deployment evidence; do not substitute a summary for raw data. Owner independently answers before comparing.

| Check | Owner | Independent grader | Evidence |
|---|---|---|---|
| F-01 list and correct monthly total | Pending | Pending | |
| F-05 valid optional date and persistence | Pending | Pending | |
| Invalid input rejected with reason | Pending | Pending | |
| Failed saves preserve data and show errors | Pending | Pending | |
| SQL bound; user text rendered safely | Pending | Pending | |
| Styling and accessibility constraints | Pending | Pending | |
| Actual deployment and rollback evidence | Pending | Pending | |
| RAT and production verdict supported by raw evidence | Pending | Pending | |

Record grader/tool/model, actual prompt, date, disagreements and resolution. The historical HW5 judgment remains available at https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5/blob/main/docs/JUDGMENT.md and explicitly notes limited independence of the original grader. No new verdict is asserted.

## December 13, 2026 — owner's personal judgment before independent comparison

Owner responses supplied directly in chat; wording lightly organized by ChatGPT under DDR-005. No independent grader has been consulted for this evaluation yet.

| Question | Owner verdict | Owner's reasoning |
|---|---|---|
| Does the website correctly display subscriptions and calculate monthly spending? | Yes | It works correctly in personal testing. |
| Does the optional renewal date work and remain saved after refreshing? | Yes | It works correctly in personal testing. |
| Is the website intuitive enough to use without instructions? | Partially | More internet-experienced users can navigate it, but instructions could be improved. |
| Does the website provide enough value to encourage regular use? | Partially | It is almost too simple to provide substantial benefit. |
| Would you trust the current website with private financial information? | Yes, conditional on perceived private server; not on Cloudflare or another public host | The owner distinguishes perceived private local hosting from public hosting. |
| Is the application ready for a real-world production release? | No | It could be released technically, but the owner expects limited use because the current functionality offers insufficient value. |

**Evidence and security qualification (AI documentation note, not a change to the owner's answer):** The owner's confidence in a perceived private server is not verification of privacy. The current application lacks authentication and per-user separation; a Codespaces preview may be forwarded, and the actual study database binding and port visibility remain unverified. One actual-data entry incident triggered the STOP rule even though known records were reportedly removed. Do not enter private financial data in the current app. See [FEEDBACK.md](FEEDBACK.md), [DECISION-001.md](DECISION-001.md), and [DDR-006](DDR-006.md). Local functionality and production readiness are separate judgments.

The technical checks in the preparation table above that were not directly answered remain pending personal judgment; the six answers here are the owner's initial assessment, not a completed independent comparison. A separate evaluator, prospective DDR, actual prompt, evidence, and comparison are still required.
