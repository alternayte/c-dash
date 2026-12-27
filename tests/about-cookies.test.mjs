import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/about.tsx", import.meta.url), "utf8");

test("the about page shows the no cookies line after the no personal data line", () => {
  const noDataIndex = source.indexOf("This app stores no personal data.");
  const noCookiesIndex = source.indexOf("This app sets no cookies.");

  assert.notEqual(noDataIndex, -1);
  assert.notEqual(noCookiesIndex, -1);
  assert.ok(noCookiesIndex > noDataIndex);
});
