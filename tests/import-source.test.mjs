import { test } from "node:test";
import assert from "node:assert/strict";
import handler from "../pages/api/import.ts";

const allowed = [
  "The users come from: csv file.",
  "The users come from: directory.",
];

test("the import route answers 200 with the user source", () => {
  for (let i = 0; i < 50; i += 1) {
    let status;
    let body;
    const res = {
      status(code) {
        status = code;
        return this;
      },
      json(payload) {
        body = payload;
        return this;
      },
    };
    handler({}, res);
    assert.equal(status, 200);
    assert.ok(allowed.includes(body.text), `unexpected text: ${body.text}`);
  }
});
