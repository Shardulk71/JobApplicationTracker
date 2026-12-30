import assert from "node:assert/strict";
import { test } from "node:test";
import { getNextStep } from "./nextStep.ts";

test("the next step fits the chat's status, then how the person was contacted", () => {
  assert.equal(getNextStep({ status: "agreed", channel: "linkedin" }), "Prep Notes");
  assert.equal(getNextStep({ status: "declined", channel: "email" }), "Archive");
  assert.equal(getNextStep({ status: "reachedOut", channel: "linkedin" }), "Mark as Replied");
  assert.equal(getNextStep({ status: "inTalks", channel: "email" }), "Reply");
});
