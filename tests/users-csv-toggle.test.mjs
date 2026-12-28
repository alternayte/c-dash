import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/users/index.tsx", import.meta.url),
  "utf8"
);

test("the users page CSV button toggles the CSV text", () => {
  assert.match(source, /setShowCsv\(!showCsv\)/);
  assert.match(source, /showCsv \? 'Hide the CSV' : 'Show as CSV'/);
  assert.match(source, /\{showCsv && \(\s*<textarea/);
});
