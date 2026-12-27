import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/api/tip.ts", import.meta.url), "utf8");

test("the tip handler picks an index inside the tips array", () => {
  assert.match(source, /const tip = TIPS\[Math\.floor\(Math\.random\(\) \* TIPS\.length\)\]/);
  assert.ok(!source.includes("Math.random() * 4"));
});
