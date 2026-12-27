import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { sortUsersByName } from "../../utils/sort-users.ts";

const users = [
  { id: 104, name: "dave" },
  { id: 102, name: "Bob" },
  { id: 101, name: "alice" },
  { id: 103, name: "Caroline" },
];

test("sorting orders users alphabetically by name ignoring case", () => {
  assert.deepEqual(
    sortUsersByName(users).map((user) => user.name),
    ["alice", "Bob", "Caroline", "dave"]
  );
});

test("sorting does not mutate the original list", () => {
  const original = [...users];
  sortUsersByName(users);
  assert.deepEqual(users, original);
});

test("sorting keeps the original order for equal names ignoring case", () => {
  const equalNames = [
    { id: 1, name: "sam" },
    { id: 2, name: "SAM" },
  ];
  assert.deepEqual(
    sortUsersByName(equalNames).map((user) => user.id),
    [1, 2]
  );
});

test("the users page has a Sort by name button that toggles sorting", () => {
  const source = readFileSync(
    new URL("../../pages/users/index.tsx", import.meta.url),
    "utf8"
  );
  assert.match(source, /Sort by name/);
  assert.match(source, /setSortByName\(!sortByName\)/);
  assert.match(source, /sortByName \? sortUsersByName\(items\) : items/);
  assert.match(
    source,
    /filterUsersByName\(sortedItems, filter\)/
  );
});
