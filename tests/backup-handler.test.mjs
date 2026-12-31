import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../pages/api/backup.ts", import.meta.url), "utf8");

test("the backup handler picks an index inside its days array", () => {
  assert.match(source, /const place = DAYS\[Math\.floor\(Math\.random\(\) \* DAYS\.length\)\]/);
  assert.ok(!source.includes("Math.random() * 4"));
});
