import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/configs/index.tsx", import.meta.url),
  "utf8"
);

test("the configs page says each config sets one bot", () => {
  assert.match(source, /<p>Each config sets one bot\.<\/p>/);
  assert.doesNotMatch(source, /Start each config with/);
});

test("the configs page keeps its Configs heading", () => {
  assert.match(source, /<div>Configs<\/div>/);
});

test("the configs page has a Go home link to / at the end", () => {
  assert.match(
    source,
    /<Link href="\/">\s*<a>Go home<\/a>\s*<\/Link>\s*<\/p>\s*<\/SimpleSidebarLayout>/
  );
});
