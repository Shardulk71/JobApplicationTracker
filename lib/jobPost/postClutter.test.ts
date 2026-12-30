import assert from "node:assert/strict";
import { test } from "node:test";
import { findClutter } from "./postClutter.ts";

const INTRO = "Maple Example Co. makes invoicing software for small businesses across Canada. ".repeat(3).trim();
const keep = (...lines: string[]) => {
  const clutter = findClutter(lines);
  return lines.filter((_, index) => !clutter[index]);
};

test("the site's header, buttons and footer are clutter", () => {
  const header = ["Product Manager", "Toronto, ON · Reposted 2 weeks ago · Over 100 applicants", "Easy Apply", "About the job"];
  const footer = ["Set alert for similar jobs", "Data Analyst", "$70,000/yr"];
  assert.deepEqual(keep(...header, INTRO, "… more", ...footer), [INTRO]);
});

test("LinkedIn's company box is clutter, but a post's own section is not", () => {
  assert.deepEqual(keep(INTRO, "About the company", "Maple Example Co.", "12,345 followers", "Follow"), [INTRO]);
  assert.deepEqual(keep(INTRO, "About the company", "We build tools."), [INTRO, "About the company", "We build tools."]);
});

test("requirements above \"About the job\" are kept, without the buttons", () => {
  const lists = ["Minimum qualifications", "3 years with data", "Preferred qualifications", "SQL"];
  assert.deepEqual(keep("Apply", "Share", ...lists, "About the job", INTRO), [...lists, "About the job", INTRO]);
  const bullet = "• You have led a small team";
  assert.deepEqual(keep("Apply", bullet, "About the job", INTRO), [bullet, "About the job", INTRO]);
});

test("a company's own post is never cut short", () => {
  const post = [INTRO, "About the job", "You save jobs and share ideas.", "Apply by May 1 to join us."];
  assert.deepEqual(keep(...post), post);
  assert.deepEqual(keep("Similar jobs", "We build things."), ["Similar jobs", "We build things."]);
});
