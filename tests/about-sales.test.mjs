import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/about.tsx", import.meta.url), "utf8");

test("the about page shows the sales phone line", () => {
  assert.ok(source.includes("<p>Sales: +44 20 7946 0000</p>"));
});
