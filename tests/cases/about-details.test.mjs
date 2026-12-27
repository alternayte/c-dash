import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../../pages/about.tsx", import.meta.url), "utf8");

test("the about page has a details toggle that starts hidden", () => {
  assert.match(source, /useState\(false\)/);
  assert.match(source, /'Show details'/);
  assert.match(source, /'Hide details'/);
  assert.match(source, /c-dash shows crypto symbols, configs and strategies\./);
  assert.match(source, /showDetails\s*&&/);
});

test("the details toggle button has a visible border", () => {
  assert.match(source, /border:\s*'1px solid/);
});
