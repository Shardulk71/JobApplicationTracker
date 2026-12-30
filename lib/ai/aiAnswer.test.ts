import assert from "node:assert/strict";
import { test } from "node:test";
import { parseAnswer } from "./aiAnswer.ts";

test("only a JSON object counts as an answer", () => {
  assert.deepEqual(parseAnswer('{"skills":[]}'), { skills: [] });
  for (const answer of ["", "Sorry, I cannot", '{"skills":[', "null", "5"]) assert.equal(parseAnswer(answer), null);
});
