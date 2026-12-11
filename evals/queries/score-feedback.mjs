// DDR-004: rerunnable counts from owner-recorded, de-identified observations.
// An empty input is missing evidence, not proof of zero guardrail breaches.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function scoreFeedback(rows) {
  if (!Array.isArray(rows)) throw new TypeError("Expected an array of observation records");
  const fields = ["outcomeCorrect", "completedUnaided", "requestedPrivateData", "privateDataEntered"];
  for (const row of rows) {
    if (!row || typeof row.role !== "string" || !row.role.trim() ||
        typeof row.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(row.date) ||
        row.consent !== true || fields.some(key => typeof row[key] !== "boolean") ||
        !["very", "somewhat", "not"].includes(row.disappointment)) {
      throw new TypeError("Each record needs role, date, consent, four measured booleans, and a disappointment answer");
    }
  }
  const n = rows.length;
  const count = key => rows.filter(row => row[key]).length;
  const requested = count("requestedPrivateData");
  const entered = count("privateDataEntered");
  return {
    sessions: n,
    outcome: { correctListAndMonthlyTotal: n ? count("outcomeCorrect") : null },
    leadingIndicator: { unaidedSaveReadReloadDelete: n ? count("completedUnaided") : null },
    guardrail: {
      privateDataRequestsObserved: n ? requested : null,
      privateDataEntryIncidentsObserved: n ? entered : null,
      status: !n ? "NOT MEASURED" : requested || entered ? "STOP" : "NO INCIDENT OBSERVED IN THESE SESSIONS",
    },
    disappointment: Object.fromEntries(["very", "somewhat", "not"].map(answer =>
      [answer, n ? rows.filter(row => row.disappointment === answer).length : null])),
    demoTaskThreshold: requested || entered ? "STOP" : n < 3 ? "INSUFFICIENT SESSIONS" :
      count("completedUnaided") === n ? "MET FOR OBSERVED SESSIONS" : "NOT MET",
    limitation: "Observed sessions only. Does not establish authentication, global database privacy, recovery, or a production release decision.",
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const path = process.argv[2] || "docs/feedback-metrics.json";
  console.log(JSON.stringify(scoreFeedback(JSON.parse(readFileSync(path, "utf8"))), null, 2));
}
