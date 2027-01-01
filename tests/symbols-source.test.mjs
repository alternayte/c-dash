import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/symbols/index.tsx", import.meta.url), "utf8");

test("the symbols page names the data source under the Symbols heading", () => {
  const heading = source.indexOf("Symbols</div>");
  const sourceNote = source.indexOf("The symbols come from the Atmos API.");
  assert.notEqual(heading, -1);
  assert.notEqual(sourceNote, -1);
  assert.ok(sourceNote > heading);
});
