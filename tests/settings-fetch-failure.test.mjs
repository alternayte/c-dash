import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/settings.tsx", import.meta.url), "utf8");

test("the settings page catches a failed settings request", () => {
  assert.match(source, /try\s*{[\s\S]*await fetch\('\/api\/settings'\)[\s\S]*}\s*catch\s*{/);
  assert.match(source, /if\s*\(!response\.ok\)\s*{\s*return/);
});
