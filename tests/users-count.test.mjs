import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { formatUserCount } from "../utils/format-user-count.ts";

test("the count uses the plural word for zero users", () => {
  assert.equal(formatUserCount(0), "0 users");
});

test("the count uses the singular word for one user", () => {
  assert.equal(formatUserCount(1), "1 user");
});

test("the count uses the plural word for several users", () => {
  assert.equal(formatUserCount(4), "4 users");
});

test("the count includes the total when a filter is active", () => {
  assert.equal(formatUserCount(3, 4), "3 of 4 users");
});

test("the count uses the singular total when there is one user", () => {
  assert.equal(formatUserCount(1, 1), "1 of 1 user");
});

test("the count includes zero shown users when a filter matches nothing", () => {
  assert.equal(formatUserCount(0, 4), "0 of 4 users");
});

test("the users page shows the count of filtered users and the total", () => {
  const source = readFileSync(
    new URL("../pages/users/index.tsx", import.meta.url),
    "utf8"
  );
  assert.match(
    source,
    /<p>\s*\{formatUserCount\(filteredItems\.length, filter \? items\.length : undefined\)\}\s*<\/p>/
  );
});
