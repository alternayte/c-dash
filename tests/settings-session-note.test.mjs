import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/settings.tsx", import.meta.url), "utf8");

test("the settings page shows the session note under the Settings heading", () => {
  const headingIndex = source.indexOf("Settings</h1>");
  const noteIndex = source.indexOf("The values go back to the defaults when the server restarts.");

  assert.notEqual(headingIndex, -1);
  assert.notEqual(noteIndex, -1);
  assert.ok(noteIndex > headingIndex);
});
