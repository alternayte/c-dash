import { test } from "node:test";
import assert from "node:assert/strict";

import { usersToCsv } from "../../utils/users-csv.ts";

const users = [
  { id: 101, name: "Alice" },
  { id: 102, name: "Bob" },
];

test("the CSV text begins with the header line id,name", () => {
  assert.equal(usersToCsv(users).split("\n")[0], "id,name");
});

test("the CSV text contains one row per user with that user's id and name", () => {
  const lines = usersToCsv(users).split("\n");
  assert.deepEqual(lines, ["id,name", "101,Alice", "102,Bob"]);
});

test("the CSV builder escapes commas and quotes in names", () => {
  assert.deepEqual(
    usersToCsv([{ id: 7, name: 'Doe, "Jane"' }]).split("\n"),
    ["id,name", '7,"Doe, ""Jane"""']
  );
});
