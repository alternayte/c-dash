import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/symbols/index.tsx", import.meta.url),
  "utf8"
);

test("the symbols page shows the wrong price contact line", () => {
  assert.match(source, /Report a wrong price to nate@example\.com\./);
});

test("the symbols page places the wrong price contact line after the symbols list", () => {
  const listMatch = source.match(/<SymbolsList\s*\/>/);
  const lineIndex = source.indexOf("Report a wrong price to nate@example.com.");
  assert.ok(listMatch);
  assert.notEqual(lineIndex, -1);
  assert.ok(listMatch.index + listMatch[0].length <= lineIndex);
});
