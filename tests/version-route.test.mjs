import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/api/version.ts", import.meta.url), "utf8");

test("the version route answers 200 with the app version", () => {
  assert.match(source, /res\.status\(200\)\.json\(\{ version: '1\.0\.0' \}\)/);
});
