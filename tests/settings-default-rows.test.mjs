import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/settings.tsx", import.meta.url), "utf8");

test("using the default rows focuses the rows per page input that exists", () => {
  assert.ok(!source.includes("rows-preview"));
  assert.match(source, /id="settings-rows"/);
  assert.match(source, /getElementById\('settings-rows'\)\?\.focus\(\)/);
});
