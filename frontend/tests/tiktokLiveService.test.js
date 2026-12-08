import test from "node:test";
import assert from "node:assert/strict";
import { buildLiveAuthHeaders } from "../src/services/tiktokLiveService.js";

const makeStorage = (value) => ({ getItem: (key) => (key === "shotlang_jwt_token" ? value : null) });

test("buildLiveAuthHeaders adds Bearer token and keeps base headers (happy path)", () => {
  const headers = buildLiveAuthHeaders({ "Content-Type": "application/json" }, makeStorage("abc.def.ghi"));
  assert.deepEqual(headers, { "Content-Type": "application/json", Authorization: "Bearer abc.def.ghi" });
});

test("buildLiveAuthHeaders trims whitespace around the stored token", () => {
  assert.equal(buildLiveAuthHeaders({}, makeStorage("  tok  ")).Authorization, "Bearer tok");
});

test("buildLiveAuthHeaders omits Authorization when token missing, empty or non-string", () => {
  assert.deepEqual(buildLiveAuthHeaders({}, makeStorage(null)), {});
  assert.deepEqual(buildLiveAuthHeaders({}, makeStorage("   ")), {});
  assert.deepEqual(buildLiveAuthHeaders({}, makeStorage(123)), {});
  assert.deepEqual(buildLiveAuthHeaders({}, null), {});
});

test("buildLiveAuthHeaders tolerates null base headers and does not mutate input", () => {
  const base = { "X-Test": "1" };
  const out = buildLiveAuthHeaders(base, makeStorage("t"));
  assert.equal(base.Authorization, undefined);
  assert.equal(out["X-Test"], "1");
  assert.deepEqual(buildLiveAuthHeaders(null, makeStorage(null)), {});
});

test("buildLiveAuthHeaders swallows storage errors (e.g. blocked localStorage)", () => {
  const throwing = { getItem: () => { throw new Error("SecurityError"); } };
  assert.deepEqual(buildLiveAuthHeaders({ a: "b" }, throwing), { a: "b" });
});
