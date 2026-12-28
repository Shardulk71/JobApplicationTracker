import assert from "node:assert/strict";
import { test } from "node:test";
import { findInText } from "./textSearch.ts";

test("finds a value and returns it as the text writes it", () => {
  assert.equal(findInText("We use Node.js  and\nC++ daily", "node.js and c++"), "Node.js and C++");
  assert.equal(findInText("Bachelor’s degree, full–time", "bachelor's degree, full-time"), "Bachelor’s degree, full–time");
});

test("does not find part of a word, or something that is not text", () => {
  assert.equal(findInText("JavaScript", "Java"), null);
  assert.equal(findInText("Any text", "  "), null);
  assert.equal(findInText("5 years", 5), null);
  assert.equal(findInText("x".repeat(301), "x".repeat(301)), null);
});
