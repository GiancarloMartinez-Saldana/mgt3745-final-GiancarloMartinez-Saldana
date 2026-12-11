// DDR-004: force internal failures without contacting Cloudflare.
import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../worker.js";

test("STANDARDS: a missing database returns a generic 500", async () => {
  const response = await worker.fetch(new Request("http://local.test/entries"), {});
  assert.equal(response.status, 500);
  assert.equal(await response.text(), "server error: database unavailable");
});

test("STANDARDS: internal database error details never reach the client", async () => {
  const response = await worker.fetch(new Request("http://local.test/entries"), {
    DB: { prepare() { throw new Error("synthetic internal detail"); } }
  });
  assert.equal(response.status, 500);
  assert.equal(await response.text(), "server error: unable to complete request");
});
