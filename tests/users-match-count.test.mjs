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

test("the Filter by name field has a 2px blue border", () => {
  assert.match(
    source,
    /<input[\s\S]*?id="filter-by-name"[\s\S]*?style=\{\{ border: '2px solid blue'/
  );
});

test("the Clear filter button has a 2px blue border", () => {
  assert.match(
    source,
    /<button[\s\S]*?style=\{\{ border: '2px solid blue'[\s\S]*?>\s*Clear filter/
  );
});
