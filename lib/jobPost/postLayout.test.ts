import assert from "node:assert/strict";
import { test } from "node:test";
import { applyLayout, checkLayout, getNumberedPost } from "./postLayout.ts";

const POST = "Job ID 42\n\nWhat you do\nWrite SQL\nPay: $90,000\nWe build tools.";
const range = (from: number, to: number, kind: string) => ({ from, to, kind });

test("lines keep the number they have in the saved post, without contact details", () => {
  assert.equal(getNumberedPost("Developer\n\n Write to sam@example.com"), "[1] Developer\n[3] Write to [email removed]");
  const people = "Developer\nMeet the hiring team\nSam Example\nAbout the job\nBuild";
  assert.equal(getNumberedPost(people), "[1] Developer\n[4] About the job\n[5] Build");
});

test("each line gets a label, and blank lines get none", () => {
  const layout = [range(1, 2, "clutter"), range(3, 3, "heading"), range(4, 5, "list"), range(6, 99, "paragraph")];
  assert.deepEqual(checkLayout(layout, POST, []), ["clutter", null, "heading", "list", "list", "paragraph"]);
});

test("pay and anything the job asks for are never hidden", () => {
  const layout = [range(1, 5, "clutter"), range(6, 6, "paragraph")];
  assert.deepEqual(checkLayout(layout, POST, ["SQL"]), ["clutter", null, "clutter", "paragraph", "paragraph", "paragraph"]);
});

test("suggested people are hidden, though the AI never saw them", () => {
  const post = "Developer\nMeet the hiring team\nSam Example\nAbout the job\nBuild";
  const layout = [range(1, 1, "heading"), range(4, 4, "heading"), range(5, 5, "paragraph")];
  assert.deepEqual(checkLayout(layout, post, ["Sam"]), ["heading", "clutter", "clutter", "heading", "paragraph"]);
});

test("an answer that skips lines, hides everything or is broken is not used", () => {
  assert.equal(checkLayout([range(1, 3, "paragraph")], POST, []), null);
  assert.equal(checkLayout([range(1, 6, "clutter")], "a\nb\nc\nd\ne\nf", []), null);
  assert.equal(checkLayout([range(1, 6, "title"), null, { from: "1" }], POST, []), null);
  assert.equal(checkLayout("no", POST, []), null);
  assert.equal(checkLayout(undefined, POST, []), null);
});

test("a very long line is not a heading", () => {
  assert.deepEqual(checkLayout([range(1, 1, "heading")], "x".repeat(200), []), ["paragraph"]);
});

test("the post is saved without clutter, with marks for headings and list items", () => {
  const layout = checkLayout([range(1, 1, "clutter"), range(3, 3, "heading"), range(4, 5, "list"), range(6, 6, "paragraph")], POST, []);
  assert.equal(applyLayout(POST, layout), "## What you do\n- Write SQL\n- Pay: $90,000\nWe build tools.");
  assert.equal(applyLayout(POST, null), POST);
  assert.equal(applyLayout("Build things\nEasy Apply", null), "Build things");
  assert.equal(applyLayout("Easy Apply", null), "Easy Apply");
});

test("bullets are replaced, and a bullet broken over two lines is joined", () => {
  assert.equal(applyLayout("• Write a report after\neach shift\n•Train staff", ["list", "list", "list"]), "- Write a report after each shift\n- Train staff");
  const long = "• Write a report after\neach shift and send it\nto the site manager";
  assert.equal(applyLayout(long, ["list", "list", "list"]), "- Write a report after each shift and send it to the site manager");
  assert.equal(applyLayout("Gather needs\nwrite stories", ["list", "list"]), "- Gather needs\n- write stories");
});

test("marks never make a post too long to save", () => {
  const post = "x\n".repeat(20_000).trim();
  assert.equal(applyLayout(post, post.split("\n").map(() => "list")), post);
});
