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

test("saving 100 rows per page answers 200 and stores 100 rows", () => {
  const { statusCode, payload } = callHandler("PUT", { name: "Ann Lee", rows: 100 });
  assert.equal(statusCode, 200);
  assert.equal(payload.rows, 100);
});

test("reading settings after saving 100 rows per page keeps 100 rows", () => {
  callHandler("PUT", { name: "Ann Lee", rows: 100 });
  const { statusCode, payload } = callHandler("GET");
  assert.equal(statusCode, 200);
  assert.equal(payload.rows, 100);
});
