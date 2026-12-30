import assert from "node:assert/strict";
import { test } from "node:test";
import type { ResumeInsight } from "../resume/resumeReading.ts";
import { getDraftProblems, parseWhyAnswer } from "./whyAnswer.ts";

const POST = "Maple Example Co. makes invoicing software for 12,000 small businesses.";
const INSIGHTS: ResumeInsight[] = [{ kind: "skill", name: "SQL", proof: "Wrote SQL reports for the finance team" }];
const read = (sentences: unknown, insights: ResumeInsight[] | null = INSIGHTS) => parseWhyAnswer(JSON.stringify({ paragraphs: [{ sentences }] }), POST, insights);
const about = (text: string, insight_id: number | null = null) => ({ text, insight_id });

test("sentences about the company and proven experience are kept", () => {
  assert.equal(
    read([about("Maple Example Co. helps 12,000 small businesses."), about("I wrote SQL reports for a finance team.", 0), about("I want to build that with you.")]),
    "Maple Example Co. helps 12,000 small businesses. I wrote SQL reports for a finance team. I want to build that with you.",
  );
});

test("experience without an insight behind it is dropped", () => {
  const claims = ["I led a team.", "I've shipped apps.", "I have used invoicing tools.", "I managed budgets.", "My experience fits."];
  assert.equal(read(claims.map((claim) => about(claim))), null);
  assert.equal(read([about("I led a team.", 9)]), null);
  assert.equal(read([about("I wrote reports.", 0)], null), null);
});

test("made-up numbers and names are dropped even with an insight", () => {
  assert.equal(read([about("I wrote 40 reports.", 0), about("I wrote Python reports.", 0), about("I like invoicing.")]), "I like invoicing.");
});

test("an answer in the wrong format is rejected", () => {
  for (const sentences of [null, "text", [null, 5, {}]]) assert.equal(read(sentences), null);
  assert.equal(parseWhyAnswer("Sure! Here it is", POST, null), null);
});

test("paragraphs stay apart, and an empty one is left out", () => {
  const paragraphs = [[about("I like invoicing.")], [about("I led a team.")], [about("I want to start with billing — then reports.")]];
  const answer = JSON.stringify({ paragraphs: paragraphs.map((sentences) => ({ sentences })) });
  assert.equal(parseWhyAnswer(answer, POST, INSIGHTS), "I like invoicing.\n\nI want to start with billing, then reports.");
});

test("saying what you need or want is not a claim", () => {
  const text = "First I need to learn how the team works.";
  assert.equal(read([about(text)]), text);
});

test("short drafts and AI phrases count as problems", () => {
  const long = "word ".repeat(160);
  assert.equal(getDraftProblems(long, true), 0);
  assert.equal(getDraftProblems("word ".repeat(110).trim(), true), 2);
  assert.equal(getDraftProblems("A short answer.", false), 0);
  assert.equal(getDraftProblems(`${long} I am passionate and this aligns with me`, true), 2);
});

test("a licence or ability the resume does not show is dropped, even with an insight named", () => {
  assert.equal(read([about("I hold a valid forklift licence."), about("I can lift 23 kg.", 0), about("I hold a forklift license.", 0)]), null);
  assert.equal(read([about("I spent 5 years in product management.", 0)]), null);
  const licence: ResumeInsight[] = [{ kind: "skill", name: "Forklift", proof: "Forklift licence" }];
  assert.equal(read([about("I hold a forklift license.", 0)], licence), "I hold a forklift license.");
});

test("stiff sentences and unchecked numbers count as problems", () => {
  assert.equal(getDraftProblems("I want this. I like that. I hope so.", false), 1);
  assert.equal(getDraftProblems("I want this. The team is small. I hope so.", false), 0);
  assert.equal(getDraftProblems("Working here fits. Learning is good. Managing is too.", false), 1);
  assert.equal(getDraftProblems("The team has twelve people.", false), 1);
});
