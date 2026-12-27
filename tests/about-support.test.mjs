import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/about.tsx", import.meta.url), "utf8");

test("the about page shows the support phone line before the sample data line", () => {
  const support = source.indexOf("Support: +44 20 7946 0000");
  const sampleData = source.indexOf("The users on the users page are sample data.");
  assert.notEqual(support, -1);
  assert.notEqual(sampleData, -1);
  assert.ok(support < sampleData);
});
