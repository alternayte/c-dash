import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/users/index.tsx", import.meta.url),
  "utf8"
);

test("the users page shows how many users match the filter", () => {
  assert.match(
    source,
    /Showing \{filteredItems\.length\} of \{items\.length\} users/
  );
});

test("the Filter by name field has a visible border", () => {
  assert.match(
    source,
    /id="filter-by-name"[\s\S]*?border:\s*'1px solid currentColor'/
  );
});

test("the Clear filter button has a visible border", () => {
  assert.match(source, /border:\s*'1px solid currentColor'/);
});
