import assert from "node:assert/strict";
import { test } from "node:test";
import { getPostError, removeSuggestedPeople } from "./jobPost.ts";

test("a pasted post must have text and fit in the database", () => {
  assert.equal(getPostError("  \n "), "Paste the job post first");
  assert.equal(getPostError("x".repeat(50_000)), undefined);
  assert.equal(getPostError("x".repeat(50_001)), "This is too long. Paste only the job post");
});

test("people LinkedIn suggests are not sent, but the job post is untouched", () => {
  const post = (people: string) => `Developer\nAcme\n${people}About the job\nBuild things`;
  assert.equal(removeSuggestedPeople(post("People you can reach out to\nSam Example\n• 2nd\nConnect\n")), post(""));
  assert.equal(removeSuggestedPeople(post("Meet the hiring team\nSam Example\n")), post(""));
  const other = "Developer\nMeet the hiring team\nWe are friendly";
  assert.equal(removeSuggestedPeople(other), other);
});
