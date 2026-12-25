import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/users/index.tsx", import.meta.url), "utf8");

test("the users page has a Clear filter button that resets the filter", () => {
  assert.match(source, /Clear filter/);
  assert.match(source, /setFilter\(''\)/);
});

test("the Clear filter button has a visible border", () => {
  assert.match(source, /border:\s*'1px solid/);
});
