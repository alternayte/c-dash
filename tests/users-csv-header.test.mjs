import { test } from "node:test";
import assert from "node:assert/strict";

import { usersToCsv } from "../utils/users-csv.ts";

test("the CSV text begins with the header line ID,Name", () => {
  assert.equal(usersToCsv([{ id: 1, name: "Alice" }]).split("\n")[0], "ID,Name");
});
