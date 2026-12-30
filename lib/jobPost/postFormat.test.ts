import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPost } from "./postFormat.ts";

const JOB = { title: "Product Manager", company: "Maple Example Co." };

test("marks become headings and lists, and other lines are paragraphs", () => {
  const post = "We are a small team.\n\n## Why this team\n- Ships weekly\n- talks to customers\nJoin us.";
  assert.deepEqual(formatPost(post, JOB), [
    { type: "paragraph", text: "We are a small team." },
    { type: "heading", text: "Why this team" },
    { type: "list", items: ["Ships weekly", "talks to customers"] },
    { type: "paragraph", text: "Join us." },
  ]);
});

test("the title and company at the top are left to the page header", () => {
  assert.deepEqual(formatPost("## Product manager\nMaple Example Co.\nWe build things.", JOB), [{ type: "paragraph", text: "We build things." }]);
});

test("a post the AI could not sort is still readable", () => {
  assert.deepEqual(formatPost("Duties\n• Plan\n•Build", JOB), [
    { type: "paragraph", text: "Duties" },
    { type: "list", items: ["Plan", "Build"] },
  ]);
  assert.deepEqual(formatPost(" \n", JOB), []);
});
