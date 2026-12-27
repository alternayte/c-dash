import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";

const source = readFileSync(
  new URL("../pages/api/settings.ts", import.meta.url),
  "utf8"
);

const loadHandler = () => {
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });
  const module = { exports: {} };
  new Function("exports", "module", "require", outputText)(
    module.exports,
    module,
    createRequire(import.meta.url)
  );
  return module.exports.default;
};

const call = (handler, method, body) => {
  let status;
  let payload;
  const req = { method, body };
  const res = {
    status(code) {
      status = code;
      return this;
    },
    json(value) {
      payload = value;
      return this;
    },
  };
  handler(req, res);
  return { status, payload };
};

test("a save with a null name keeps the stored name and stores the rows", () => {
  const handler = loadHandler();
  const put = call(handler, "PUT", { name: null, rows: 20 });
  assert.equal(put.status, 200);
  assert.equal(put.payload.rows, 20);
  const get = call(handler, "GET");
  assert.equal(get.status, 200);
  assert.equal(get.payload.name, "Alice Stone");
  assert.equal(get.payload.rows, 20);
});

test("a save with a one-word name still fails as before", () => {
  const handler = loadHandler();
  assert.throws(() => call(handler, "PUT", { name: "Alice", rows: 20 }));
});
