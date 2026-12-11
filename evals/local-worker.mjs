// DDR-004: local test adapter, not a Cloudflare D1 emulator or a production test.
// Uses Node 22+ built-in SQLite and the repository schema; no secrets or network.
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import worker from "../worker.js";

const db = new DatabaseSync(":memory:");
db.exec(readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));

function prepare(sql, values = []) {
  return {
    bind: (...parameters) => prepare(sql, parameters),
    all: async () => ({ results: db.prepare(sql).all(...values) }),
    run: async () => {
      const result = db.prepare(sql).run(...values);
      return { meta: { changes: Number(result.changes) } };
    },
  };
}
export function request(path, init) {
  return worker.fetch(new Request(new URL(path, "http://local.test"), init), { DB: { prepare } });
}
export function close() { db.close(); }
