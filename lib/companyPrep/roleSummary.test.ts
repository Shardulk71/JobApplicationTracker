import assert from "node:assert/strict";
import { test } from "node:test";
import { checkSentences, parseSummary } from "./roleSummary.ts";

const POST = "Data Analyst at Maple Example Co.\nBuild Tableau dashboards with the finance team.\n5+ years, $110K. Travel 10% of the time. AI tools and Node.js.";

test("sentences whose numbers and names are in the post are kept, in order", () => {
  const sentences = [
    "You join Maple Example Co. as a data analyst.",
    "  You build Tableau\ndashboards. ",
    "It asks for 5+ years and AI-based work in Node.js.",
  ];
  assert.equal(
    checkSentences(sentences, POST),
    "You join Maple Example Co. as a data analyst. You build Tableau dashboards. It asks for 5+ years and AI-based work in Node.js.",
  );
});

test("a sentence with a made-up number or name is dropped", () => {
  const sentences = ["You work with finance.", "You need 7 years.", "You report to Sam.", "You travel 100% of the time.", "3 people are on the team."];
  assert.equal(checkSentences(sentences, POST), "You work with finance.");
});

test("a made-up name at the start of a sentence is caught", () => {
  assert.equal(checkSentences(["Microsoft owns the company.", "Maple Example Co. has a finance team.", "This is a data job.", "Travel is 10% of the time."], POST), "Maple Example Co. has a finance team. This is a data job. Travel is 10% of the time.");
});

test("several sentences in one item are checked one by one", () => {
  const item = "You join Maple Example Co. The team uses Tableau. That's one tool. You report to Sam.";
  assert.equal(checkSentences(["At Maple Example Co. you build dashboards. That is the job. You report to Sam."], POST), "At Maple Example Co. you build dashboards. That is the job.");
  assert.match(checkSentences([item], POST) ?? "", /That's one tool\.$/);
});

test("nothing usable means no summary", () => {
  for (const value of [null, "text", [], [""], [5, null], ["You report to Sam."], ["x".repeat(500)]]) {
    assert.equal(checkSentences(value, POST), null);
  }
});

test("only a JSON answer is read", () => {
  const read = (company_summary: unknown) => parseSummary(JSON.stringify({ summary: ["You work with finance."], company_summary }), POST);
  assert.deepEqual(read(["Maple Example Co. builds AI tools."]), {
    summary: "You work with finance.",
    companySummary: "Maple Example Co. builds AI tools.",
  });
  assert.equal(read([])?.companySummary, "");
  assert.equal(read(["It has 900 staff."])?.companySummary, "");
  assert.equal(parseSummary("Here is a summary", POST), null);
});
