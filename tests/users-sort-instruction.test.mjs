import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/users/index.tsx", import.meta.url),
  "utf8"
);

test("the users page shows the sort instruction", () => {
  assert.match(source, /Use Sort by name to order the list\./);
});

test("the users page places the sort instruction above the list of users", () => {
  const instructionIndex = source.indexOf(
    "Use Sort by name to order the list."
  );
  const listIndex = source.search(/<List items=\{filteredItems\} \/>/);
  assert.notEqual(instructionIndex, -1);
  assert.notEqual(listIndex, -1);
  assert.ok(instructionIndex < listIndex);
});
