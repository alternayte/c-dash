import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/users/index.tsx", import.meta.url),
  "utf8"
);

test("the users page shows the access line", () => {
  assert.match(source, /Ask The platform team for access\./);
});

test("the users page places the access line after the user count paragraph", () => {
  const countMatch = source.match(
    /<p>\s*\{formatUserCount\(filteredItems\.length, filter \? items\.length : undefined\)\}\s*<\/p>/
  );
  const accessIndex = source.indexOf("Ask The platform team for access.");
  assert.ok(countMatch);
  assert.notEqual(accessIndex, -1);
  assert.ok(countMatch.index + countMatch[0].length <= accessIndex);
});
