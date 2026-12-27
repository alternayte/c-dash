import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const listDetail = readFileSync(
  new URL("../../components/ListDetail.tsx", import.meta.url),
  "utf8"
);

test("the user detail shows the ID with a Hide ID button by default", () => {
  assert.match(listDetail, /useState\(true\)/);
  assert.match(listDetail, /\{showId && <p>ID: \{user\.id\}<\/p>\}/);
  assert.match(listDetail, /\{showId \? 'Hide ID' : 'Show ID'\}/);
});

test("the Hide ID button toggles the ID and has a visible border", () => {
  assert.match(listDetail, /onClick=\{\(\) => setShowId\(!showId\)\}/);
  assert.match(listDetail, /border:\s*'1px solid currentColor'/);
});
