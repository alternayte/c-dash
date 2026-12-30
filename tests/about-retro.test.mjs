import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/about.tsx", import.meta.url), "utf8");

test("the about page shows the Factoree retro line before the sample data line", () => {
  const retro = source.indexOf("The Factoree retro reads the ended runs.");
  const sampleData = source.indexOf("The users on the users page are sample data.");
  assert.notEqual(retro, -1);
  assert.notEqual(sampleData, -1);
  assert.ok(retro < sampleData);
});
