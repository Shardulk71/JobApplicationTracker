import assert from "node:assert/strict";
import { test } from "node:test";
import { getPostError } from "./jobPost.ts";

test("a pasted post must have text and fit in the database", () => {
  assert.equal(getPostError("  \n "), "Paste the job post first");
  assert.equal(getPostError("x".repeat(50_000)), undefined);
  assert.equal(getPostError("x".repeat(50_001)), "This is too long. Paste only the job post");
});
