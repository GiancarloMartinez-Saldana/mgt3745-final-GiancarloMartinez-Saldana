// DDR-004: execute actual frontend JS against a minimal DOM/network double.
// These are not browser, live deployment, accessibility, or real-user tests.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
const source = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
const rootSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const usd = value => value.toLocaleString(undefined, { style: "currency", currency: "USD" });
const finalApi = "https://mgt3745-final-subscriptions.mgt3745-hw4-giancarlo.workers.dev";
function element() {
  return {
    value: "", textContent: "", hidden: false, children: [], handlers: {},
    validity: { badInput: false },
    append(...items) { this.children.push(...items); },
    replaceChildren(...items) { this.children = items; },
    addEventListener(name, handler) { this.handlers[name] = handler; },
    attributes: {},
    setAttribute(name, value) { this.attributes[name] = value; },
    removeAttribute(name) { delete this.attributes[name]; }, focus() {},
  };
}
async function setup({ failRead = false, empty = false, failSave = false, failDelete = false } = {}) {
  const ids = ["note-form", "note-input", "price-input", "renewal-input", "note-list",
    "note-error", "save-status", "empty-state", "spend-total"];
  const elements = Object.fromEntries(ids.map(id => [id, element()]));
  let rows = [
    { id: 1, service: "Demo A", price: 10, renewal_date: "2026-12-25" },
    { id: 2, service: "<img onerror=alert(1)>", price: 15.49, renewal_date: null },
  ];
  if (empty) rows = [];
  let nextId = 3;
  let rejectReads = failRead;
  const requests = [];
  async function fetch(url, init = {}) {
    requests.push({ url, init });
    if (!init.method) return rejectReads ? new Response("unavailable", { status: 500 }) : Response.json(rows);
    if (init.method === "DELETE") {
      if (failDelete) return new Response("unavailable", { status: 500 });
      rows = rows.filter(row => row.id !== Number(url.split("/").at(-1)));
      return new Response(null, { status: 204 });
    }
    if (init.method === "POST") {
      if (failSave) return new Response("price rejected", { status: 400 });
      rows.push({ id: nextId++, ...JSON.parse(init.body) });
      return new Response(null, { status: 201 });
    }
    throw new Error("unexpected method");
  }
  runInNewContext(source, {
    window: { location: { hostname: "giancarlomartinez-saldana.github.io",
      port: "", origin: "https://giancarlomartinez-saldana.github.io", search: "" } },
    document: { querySelector: selector => elements[selector.slice(1)], createElement: element },
    URLSearchParams, fetch,
  });
  await new Promise(resolve => setImmediate(resolve));
  return { elements, requests, failReads() { rejectReads = true; } };
}
test("Pages and Worker JS are identical and Pages targets the final API", async () => {
  assert.equal(rootSource, source);
  for (const file of ['index.html', 'styles.css']) {
    assert.equal(readFileSync(new URL('../' + file, import.meta.url), 'utf8'),
      readFileSync(new URL('../public/' + file, import.meta.url), 'utf8'), file + ' mirror');
  }
  const { requests } = await setup();
  assert.equal(requests[0].url, finalApi + "/entries");
});
test("F-01 and F-05: list, total, date, literal text, delete and refreshed total", async () => {
  const { elements } = await setup();
  const list = elements["note-list"];
  assert.equal(list.children.length, 2);
  assert.equal(elements["spend-total"].textContent, "Total monthly spend: " + usd(25.49));
  assert.equal(list.children[0].children[2].dateTime, "2026-12-25");
  assert.match(list.children[1].children[0].textContent, /<img onerror=alert\(1\)>/);
  await list.children[0].children[1].handlers.click();
  assert.equal(list.children.length, 1);
  assert.equal(elements["spend-total"].textContent, "Total monthly spend: " + usd(15.49));
});
test("F-05: save an optional date and show the new total", async () => {
  const { elements } = await setup();
  elements["note-input"].value = "Demo C";
  elements["price-input"].value = "4.51";
  elements["renewal-input"].value = "2027-01-02";
  await elements["note-form"].handlers.submit({ preventDefault() {} });
  assert.equal(elements["note-list"].children.length, 3);
  assert.equal(elements["note-list"].children[2].children[2].dateTime, "2027-01-02");
  assert.equal(elements["spend-total"].textContent, "Total monthly spend: " + usd(30));
});
test("U-HW4-6: a failed initial load does not display a false empty state", async () => {
  const { elements } = await setup({ failRead: true });
  assert.equal(elements["empty-state"].hidden, true);
  assert.match(elements["note-error"].textContent, /could not refresh/i);
});
test("U-HW4-6: a successful write followed by a failed read shows uncertainty", async () => {
  const { elements, failReads } = await setup();
  failReads();
  elements["note-input"].value = "Demo C";
  elements["price-input"].value = "4.51";
  await elements["note-form"].handlers.submit({ preventDefault() {} });
  assert.match(elements["save-status"].textContent, /saved, but the list could not refresh/i);
  assert.equal(elements["note-list"].children.length, 2);
  assert.match(elements["note-error"].textContent, /out of date/i);
});

test("DDR-008: E-HW4-2 verified empty list and final deletion show zero", async () => {
  const { elements } = await setup({ empty: true });
  const list = elements["note-list"], total = elements["spend-total"];
  assert.equal(total.textContent, "Total monthly spend: " + usd(0));
  assert.equal(elements["empty-state"].hidden, false);
  elements["note-input"].value = "Demo";
  elements["price-input"].value = "0.01";
  await elements["note-form"].handlers.submit({ preventDefault() {} });
  assert.equal(total.textContent, "Total monthly spend: " + usd(0.01));
  await list.children[0].children[1].handlers.click();
  assert.equal(list.children.length, 0);
  assert.equal(total.textContent, "Total monthly spend: " + usd(0));
  assert.equal(elements["empty-state"].hidden, false);
});
test("DDR-008: invalid prices never POST; corrected field clears aria-invalid", async () => {
  const { elements, requests } = await setup();
  const price = elements["price-input"];
  elements["note-input"].value = "Demo";
  for (const value of ["0", "0.001", "1.234", "10000.01", "1e308", "-1"]) {
    price.value = value;
    await elements["note-form"].handlers.submit({ preventDefault() {} });
    assert.equal(price.attributes["aria-invalid"], "true");
    assert.match(elements["note-error"].textContent, /monthly price/);
  }
  assert.equal(requests.filter(r => r.init.method === "POST").length, 0);
  price.value = "10000";
  price.handlers.input();
  assert.equal(price.attributes["aria-invalid"], undefined);
  await elements["note-form"].handlers.submit({ preventDefault() {} });
  assert.equal(requests.filter(r => r.init.method === "POST").length, 1);
});
test("DDR-008: rejected save preserves input and displayed list", async () => {
  const { elements } = await setup({ failSave: true });
  elements["note-input"].value = "Demo";
  elements["price-input"].value = "9.99";
  await elements["note-form"].handlers.submit({ preventDefault() {} });
  assert.equal(elements["note-input"].value, "Demo");
  assert.equal(elements["price-input"].value, "9.99");
  assert.equal(elements["note-list"].children.length, 2);
  assert.match(elements["note-error"].textContent, /could not save/i);
});
test("DDR-008: failed delete preserves visible entries", async () => {
  const { elements } = await setup({ failDelete: true });
  await elements["note-list"].children[0].children[1].handlers.click();
  assert.equal(elements["note-list"].children.length, 2);
  assert.equal(elements["spend-total"].textContent, "Total monthly spend: " + usd(25.49));
  assert.match(elements["note-error"].textContent, /could not delete/i);
});
