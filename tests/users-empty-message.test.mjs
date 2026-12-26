import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/users/index.tsx", import.meta.url),
  "utf8"
);

test("the users page shows a message when no user matches the filter", () => {
  assert.match(source, /No user matches the filter\./);
  assert.match(
    source,
    /filteredItems\.length\s*>\s*0\s*\?\s*\(\s*<List items=\{filteredItems\} \/>\s*\)\s*:\s*\(\s*<p>No user matches the filter\.<\/p>\s*\)/
  );
});
