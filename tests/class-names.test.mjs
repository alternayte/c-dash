import { test } from "node:test";
import assert from "node:assert/strict";

import { classNames } from "../utils/class-names.ts";

test("classNames joins truthy class names and skips false ones", () => {
  assert.equal(classNames("a", false, "b"), "a b");
});

test("classNames supports clsx nested and object inputs", () => {
  assert.equal(
    classNames("a", ["b", false, ["c"]], { d: true, e: false }),
    "a b c d"
  );
});
