import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJobLink } from "./jobLink.ts";

test("the link is optional", () => {
  assert.deepEqual(parseJobLink("  "), { url: null });
});

test("web addresses are kept, with https added when it is missing", () => {
  assert.deepEqual(parseJobLink(" https://example.com/jobs/1?ref=a "), { url: "https://example.com/jobs/1?ref=a" });
  assert.deepEqual(parseJobLink("HTTP://example.com/a"), { url: "http://example.com/a" });
  assert.deepEqual(parseJobLink("www.example.com/jobs"), { url: "https://www.example.com/jobs" });
});

test("anything that is not a plain web address is refused", () => {
  const values = [
    "javascript:alert(1)",
    "javascript:alert(1)//example.com",
    "data:text/html,hi",
    "ftp://example.com",
    "mailto:sam@example.com",
    "https://linkedin.com@example.com",
    "not a link",
    "word",
    "https://",
    null,
    {},
  ];
  for (const value of values) assert.ok("error" in parseJobLink(value), String(value));
});

test("a link must fit in the database", () => {
  assert.ok("url" in parseJobLink(`https://example.com/${"x".repeat(1980)}`));
  assert.ok("error" in parseJobLink(`https://example.com/${"x".repeat(1981)}`));
});
