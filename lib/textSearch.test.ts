import assert from "node:assert/strict";
import { test } from "node:test";
import { findBulletPoints, findInText, findSentence } from "./textSearch.ts";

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

test("a sentence is found from its opening words, even across lines", () => {
  const text = "• Built REST APIs in ASP.NET Core and tuned\nslow queries, saving 35%.\n• Led planning\n• Wrote tests\nJira";
  const apis = "Built REST APIs in ASP.NET Core and tuned slow queries, saving 35%";
  assert.equal(findSentence(text, "Built REST APIs"), apis);
  assert.equal(findSentence(text, "• Built REST APIs in ASP.NET Core with a mistake"), apis);
  assert.equal(findSentence(text, "Led planning"), "Led planning");
  assert.equal(findSentence(text, "Wrote tests"), "Wrote tests");
});

test("a sentence that is not in the text is not found", () => {
  assert.equal(findSentence("Led planning", "Managed a team"), null);
  assert.equal(findSentence("Built REST APIs in ASP.NET Core", "Built REST tools in Java"), null);
  assert.equal(findSentence("Led planning", " • "), null);
  assert.equal(findSentence("Led planning", null), null);
});

test("bullet points are found in the styles PDFs and Word leave behind", () => {
  const text = "Developer 2020 - 2024\n• Built APIs with\nnew tools\n●\nLed planning.\n\uF0B7 Wrote tests\n- Fixed bugs\nEducation";
  assert.deepEqual(findBulletPoints(text), ["Built APIs with new tools", "Led planning", "Wrote tests", "Fixed bugs"]);
  assert.deepEqual(findBulletPoints("No bullets - here"), []);
});
