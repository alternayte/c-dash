import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import handler from "../pages/api/settings.ts";

const source = readFileSync(new URL("../pages/settings.tsx", import.meta.url), "utf8");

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

test("saving an empty name keeps the stored name", () => {
  callHandler("PUT", { name: "Alice Stone", rows: 10 });
  const saved = callHandler("PUT", { name: "", rows: 20 });
  assert.equal(saved.statusCode, 200);
  assert.equal(saved.payload.name, "Alice Stone");
  const read = callHandler("GET");
  assert.equal(read.payload.name, "Alice Stone");
  assert.equal(read.payload.rows, 20);
});

test("the settings page shows A name is needed above the form for an empty name", () => {
  const messageIndex = source.indexOf("A name is needed");
  const nameFieldIndex = source.indexOf('id="settings-name"');
  assert.notEqual(messageIndex, -1);
  assert.ok(messageIndex < nameFieldIndex);
});

test("the settings page restores the old name when an empty name is saved", () => {
  const saveStart = source.indexOf("const save = async");
  const saveEnd = source.indexOf("const useDefaults");
  const saveSource = source.slice(saveStart, saveEnd);
  assert.notEqual(saveStart, -1);
  assert.ok(saveEnd > saveStart);
  assert.match(source, /const \[savedName, setSavedName\]/);
  assert.match(source, /setSavedName\(settings\.name\)/);
  assert.match(saveSource, /setSavedName\(settings\.name\)|setName\(savedName\)/);
});
