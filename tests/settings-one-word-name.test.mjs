import { test } from "node:test";
import assert from "node:assert/strict";

import handler from "../pages/api/settings.ts";

const callHandler = (method, body) => {
  let statusCode;
  let payload;
  const req = { method, body };
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(value) {
      payload = value;
      return this;
    },
  };
  handler(req, res);
  return { statusCode, payload };
};

test("saving a one-word name answers 200 and stores the name", () => {
  const { statusCode, payload } = callHandler("PUT", { name: "Alice", rows: 10 });
  assert.equal(statusCode, 200);
  assert.equal(payload.name, "Alice");
  assert.equal(payload.initials, "A");
});

test("saving a one-word name and reading settings keeps the name", () => {
  callHandler("PUT", { name: "Alice", rows: 10 });
  const { statusCode, payload } = callHandler("GET");
  assert.equal(statusCode, 200);
  assert.equal(payload.name, "Alice");
});

test("saving a multi-word name uses the first letter of each of the first two words", () => {
  const { statusCode, payload } = callHandler("PUT", { name: "Alice Stone", rows: 10 });
  assert.equal(statusCode, 200);
  assert.equal(payload.initials, "AS");
});
