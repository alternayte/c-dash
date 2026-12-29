import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/about.tsx", import.meta.url), "utf8");

test("the opening hours line is the last line of the about page", () => {
  const hours = "<p>The office is open from 09:00 to 17:00.</p>";
  const hoursIndex = source.indexOf(hours);
  assert.notEqual(hoursIndex, -1);
  const layoutEnd = source.indexOf("</Layout>");
  assert.notEqual(layoutEnd, -1);
  const afterHours = source.slice(hoursIndex + hours.length, layoutEnd).trim();
  assert.equal(afterHours, "");
});

test("the sample data line appears before the opening hours line", () => {
  const sampleData = source.indexOf("The users on the users page are sample data.");
  const hours = source.indexOf("The office is open from 09:00 to 17:00.");
  assert.notEqual(sampleData, -1);
  assert.notEqual(hours, -1);
  assert.ok(sampleData < hours);
});
