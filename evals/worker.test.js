// evals/worker.test.js
// The code eval. Run with npm test, or API=http://127.0.0.1:8787 npm test for local D1.
// Each test names the EARS row it checks (context/FEATURES.md).
//
// HW5 integration: the template's starter tests posted { text }, but this
// app's table stores { service, price } (HW4). They are adapted here; the
// assertions are unchanged.
import { test, after } from "node:test";
import assert from "node:assert/strict";

// DDR-004: npm test defaults to a fresh, in-memory SQLite database and calls
// the actual Worker handler. Set API only for a separately running LOCAL Worker
// to verify real D1 integration. The default never contacts a deployed database.
const API = process.env.API;
if (API && !["localhost", "127.0.0.1", "[::1]"].includes(new URL(API).hostname)) {
  throw new Error("Integration tests mutate entries. Use a local isolated Worker URL only.");
}
const local = API ? null : await import("./local-worker.mjs");
const request = API ? (path, init) => fetch(new URL(path, API), init) : local.request;

// Delete only rows created by this run; never point automated writes at production.
const createdIds = [];

async function post(body) {
  return request("/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function listEntries() {
  const res = await request("/entries");
  assert.equal(res.status, 200);
  return res.json();
}

// POST an entry with a unique name, then find it in GET.
async function createAndFind(fields) {
  const service = "eval-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
  const res = await post({ service, price: 1, ...fields });
  assert.equal(res.status, 201, "valid entry is accepted");
  const found = (await listEntries()).find(e => e.service === service);
  assert.ok(found, "posted entry appears in GET");
  createdIds.push(found.id);
  return found;
}

after(async () => {
  try {
    for (const id of createdIds) {
      const response = await request("/entries/" + id, { method: "DELETE" });
      assert.ok([204, 404].includes(response.status), "cleanup succeeds or row is already removed");
    }
  } finally {
    local?.close();
  }
});

test("EARS U-HW4-0: THE SYSTEM SHALL return all entries in creation order (GET /entries is 200 + array)", async () => {
  const res = await request("/entries");
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(Array.isArray(body));
  for (let i = 1; i < body.length; i++) assert.ok(body[i].id > body[i - 1].id, "ids ascending");
});

test("EARS U-HW4-5: IF the entry text is missing, THEN THE SYSTEM SHALL reject it (POST {} is 400)", async () => {
  const res = await request("/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}",
  });
  assert.equal(res.status, 400);
  assert.ok((await res.text()).length > 0, "400 carries a reason");
});

test("EARS E-HW4-1: WHEN a valid entry is submitted, THE SYSTEM SHALL store it (POST then GET shows it)", async () => {
  const entry = await createAndFind({});
  assert.equal(entry.price, 1);
});

test("EARS U-HW4: IF a submitted price is not a number greater than 0, THEN THE SYSTEM SHALL reject it and say why", async () => {
  for (const price of [0, -3, "12"]) {
    const res = await post({ service: "eval-bad-price", price });
    assert.equal(res.status, 400, `price ${JSON.stringify(price)} is rejected`);
    assert.match(await res.text(), /price/);
  }
});

// ---- HW5: the delegated feature (F-05 renewal date) ----------------------

test("EARS O-HW5-1 + S-HW5-4: WHERE an entry includes a renewal date, THE SYSTEM SHALL store it on the server and return it", async () => {
  const entry = await createAndFind({ renewal_date: "2026-10-15" });
  assert.equal(entry.renewal_date, "2026-10-15");
});

test("EARS E-HW5-2: WHEN a valid entry is submitted without a renewal date, THE SYSTEM SHALL store it with no date", async () => {
  const entry = await createAndFind({});
  assert.equal(entry.renewal_date, null);
});

test("EARS U-HW5-3: IF a renewal date is not a real YYYY-MM-DD date, THEN THE SYSTEM SHALL reject it and say why", async () => {
  for (const renewal_date of ["2026-02-30", "10/15/2026", "2026-13-01", 20261015]) {
    const res = await post({ service: "eval-bad-date", price: 1, renewal_date });
    assert.equal(res.status, 400, `renewal_date ${JSON.stringify(renewal_date)} is rejected`);
    assert.match(await res.text(), /renewal date/);
  }
  const names = (await listEntries()).map(e => e.service);
  assert.ok(!names.includes("eval-bad-date"), "nothing with a bad date was stored");
});

test("F-01 / F-05: deleting a saved entry removes it from the list", async () => {
  const entry = await createAndFind({ price: 9.99 });
  const response = await request("/entries/" + entry.id, { method: "DELETE" });
  assert.equal(response.status, 204);
  assert.ok(!(await listEntries()).some(row => row.id === entry.id));
  assert.equal((await request("/entries/" + entry.id, { method: "DELETE" })).status, 404);
});

test("U-HW4-5: reject whitespace-only and overlong service names", async () => {
  for (const service of ["   ", "x".repeat(201)]) {
    const response = await post({ service, price: 1 });
    assert.equal(response.status, 400);
    assert.match(await response.text(), /service name/);
  }
});

test("STANDARDS: parameterized SQL stores hostile-looking text literally", async () => {
  const service = "eval-" + Date.now() + "-'; DROP TABLE entries; --";
  const response = await post({ service, price: 3.25 });
  assert.equal(response.status, 201);
  const entry = (await listEntries()).find(row => row.service === service);
  assert.ok(entry);
  createdIds.push(entry.id);
  assert.equal(entry.price, 3.25);
});

test("GitHub Pages origin is allowed; arbitrary origins are not granted CORS", async () => {
  const origin = "https://giancarlomartinez-saldana.github.io";
  const options = { method: "OPTIONS", headers: { origin, "access-control-request-method": "POST" } };
  const response = await request("/entries", options);
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), origin);
  assert.match(response.headers.get("access-control-allow-methods"), /POST/);
  const other = await request("/entries", { ...options, headers: { ...options.headers, origin: "https://example.invalid" } });
  assert.equal(other.headers.get("access-control-allow-origin"), null);
  // CORS is not an authentication or authorization test.
});

test("API list response is not cacheable", async () => {
  const response = await request("/entries");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control") ?? "", /no-store/);
});

test("malformed JSON returns a readable 400", async () => {
  const response = await request("/entries", {
    method: "POST", headers: { "content-type": "application/json" }, body: "{"
  });
  assert.equal(response.status, 400);
  assert.match(await response.text(), /JSON/);
});

test("DDR-008: enforce bounded cent-precision prices at the API", async () => {
  for (const price of [0.001, 0.004, 1.234, 10000.01, 1e308]) {
    const res = await post({ service: "eval-bad-price-ddr008", price });
    assert.equal(res.status, 400, "reject " + price);
    assert.match(await res.text(), /price/);
  }
  assert.ok(!(await listEntries()).some(row => row.service === "eval-bad-price-ddr008"));
  for (const price of [0.01, 19.99, 10000]) {
    const row = await createAndFind({ price });
    assert.equal(row.price, price);
  }
});
