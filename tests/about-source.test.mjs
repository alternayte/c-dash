import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/about.tsx", import.meta.url), "utf8");

test("the about page names the data source after the intro paragraph", () => {
  const intro = source.indexOf("This is the about page");
  const sourceNote = source.indexOf("The symbols come from the Atmos API.");
  assert.notEqual(intro, -1);
  assert.notEqual(sourceNote, -1);
  assert.ok(sourceNote > intro);
});

test("the about page says the prices are examples", () => {
  assert.match(source, /<p>The prices are examples\.<\/p>/);
});

test("the about page says the users data is sample data after the last line", () => {
  const sampleData = source.indexOf("The users on the users page are sample data.");
  const goHome = source.indexOf("Go home");
  assert.notEqual(sampleData, -1);
  assert.notEqual(goHome, -1);
  assert.ok(sampleData > goHome);
});
