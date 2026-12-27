import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/configs/index.tsx", import.meta.url),
  "utf8"
);

test("the configs page shows the marker as readable text", () => {
  assert.match(
    source,
    /Start each config with\s*\{\s*'<!-- marker -->'\s*\}/
  );
});

test("the configs page keeps its Configs heading", () => {
  assert.match(source, /<div>Configs<\/div>/);
});
