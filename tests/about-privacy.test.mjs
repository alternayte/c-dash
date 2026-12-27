import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/about.tsx", import.meta.url), "utf8");

test("the about page shows the privacy line about no personal data", () => {
  const noData = source.includes("This app stores no personal data.");
  const storesName = source.includes("This app stores your name on this device.");
  assert.ok(noData);
  assert.ok(!storesName);
  assert.equal(noData !== storesName, true);
});
