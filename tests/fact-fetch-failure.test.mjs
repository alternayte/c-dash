import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../components/Fact.tsx", import.meta.url), "utf8");

test("the fact load handler catches a failed fetch", () => {
  assert.match(source, /try\s*{[\s\S]*await fetch\(route\)[\s\S]*}\s*catch\s*{[\s\S]*setText\('Not known'\)/);
});
