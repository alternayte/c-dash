import { test } from "node:test";
import assert from "node:assert/strict";

import { filterUsersByName } from "../utils/filter-users.ts";

const users = [
  { id: 101, name: "Alice" },
  { id: 102, name: "Bob" },
  { id: 103, name: "Caroline" },
  { id: 104, name: "Dave" },
];

test("an empty filter returns every user", () => {
  assert.deepEqual(
    filterUsersByName(users, ""),
    users
  );
});

test("the filter matches a name substring ignoring case", () => {
  assert.deepEqual(
    filterUsersByName(users, "car"),
    [{ id: 103, name: "Caroline" }]
  );
  assert.deepEqual(
    filterUsersByName(users, "ALI"),
    [{ id: 101, name: "Alice" }]
  );
});

test("the filter returns no users when no name matches", () => {
  assert.deepEqual(
    filterUsersByName(users, "zzz"),
    []
  );
});
