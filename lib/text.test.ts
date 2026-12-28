import assert from "node:assert/strict";
import { test } from "node:test";
import { getInitials, pluralize } from "./text.ts";

test("initials use the first and last names", () => {
  assert.equal(getInitials("Akib Rahman"), "AR");
  assert.equal(getInitials("  Ana Maria  Lopez "), "AL");
  assert.equal(getInitials("priya"), "P");
  assert.equal(getInitials(""), "");
});

test("only one item is singular", () => {
  assert.equal(pluralize(1, "job"), "1 job");
  assert.equal(pluralize(0, "job"), "0 jobs");
});
