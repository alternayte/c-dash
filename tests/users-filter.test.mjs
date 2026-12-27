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
  assert.deepEqual(filterUsersByName(users, ""), users);
});

test("the filter matches a name substring ignoring case", () => {
  assert.deepEqual(filterUsersByName(users, "car"), [{ id: 103, name: "Caroline" }]);
  assert.deepEqual(filterUsersByName(users, "ALI"), [{ id: 101, name: "Alice" }]);
});

test("the filter returns no users when no name matches", () => {
  assert.deepEqual(filterUsersByName(users, "zzz"), []);
});

test("the filter ignores spaces at the start and end", () => {
  assert.deepEqual(filterUsersByName(users, " alice "), [{ id: 101, name: "Alice" }]);
});

test("a filter of only spaces returns every user", () => {
  assert.deepEqual(filterUsersByName(users, "   "), users);
});

test("spaces between two words still count", () => {
  const named = [
    { id: 201, name: "Alice Bob" },
    { id: 202, name: "Alice" },
  ];
  assert.deepEqual(filterUsersByName(named, "alice bob"), [{ id: 201, name: "Alice Bob" }]);
});
