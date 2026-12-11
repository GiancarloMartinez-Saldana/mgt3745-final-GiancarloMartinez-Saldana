// DDR-004: these fixtures are invented to test the scoring code, not user feedback.
import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreFeedback } from "./queries/score-feedback.mjs";
const fixture = { role: "synthetic fixture", date: "2026-12-11", consent: true,
  outcomeCorrect: true, completedUnaided: true, requestedPrivateData: false,
  privateDataEntered: false, disappointment: "somewhat" };
test("zero observations never imply a passed guardrail", () => {
  const result = scoreFeedback([]);
  assert.equal(result.sessions, 0);
  assert.equal(result.outcome.correctListAndMonthlyTotal, null);
  assert.equal(result.guardrail.status, "NOT MEASURED");
  assert.equal(result.demoTaskThreshold, "INSUFFICIENT SESSIONS");
});
test("score real-shaped records as counts and enforce the stop rule", () => {
  const result = scoreFeedback([fixture, { ...fixture, completedUnaided: false, requestedPrivateData: true }]);
  assert.equal(result.sessions, 2);
  assert.equal(result.leadingIndicator.unaidedSaveReadReloadDelete, 1);
  assert.equal(result.guardrail.status, "STOP");
  assert.equal(result.demoTaskThreshold, "STOP");
});
test("all three fixture sessions must complete unaided for the demo threshold", () => {
  assert.equal(scoreFeedback([fixture, fixture, fixture]).demoTaskThreshold, "MET FOR OBSERVED SESSIONS");
  assert.equal(scoreFeedback([fixture, fixture, { ...fixture, completedUnaided: false }]).demoTaskThreshold, "NOT MET");
});
test("refuse partial or unconsented observations instead of treating missing fields as false", () => {
  assert.throws(() => scoreFeedback([{ ...fixture, consent: false }]), TypeError);
  assert.throws(() => scoreFeedback([{ ...fixture, outcomeCorrect: undefined }]), TypeError);
});
