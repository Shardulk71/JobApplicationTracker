import assert from "node:assert/strict";
import { test } from "node:test";
import { getRoleText, isTrackedStatus, toContact, type CoffeeChatRow } from "./coffeeChat.ts";

const NOW = new Date("2026-12-30T12:00:00Z");
const ROW: CoffeeChatRow = {
  id: "1", name: "Ada Sample", role: "Founder", company: "Maple Example", job_id: "2", status: "reachedOut",
  matches: ["pastCompany", "school"], profile_url: null, reached_out_at: new Date("2026-12-28T12:00:00Z"),
};

test("a coffee chat says only what the user recorded", () => {
  const contact = toContact(ROW, NOW);
  assert.deepEqual([contact.latestMessage, contact.lastActivity, contact.channel], ["Waiting for a reply", "2d ago", null]);
  assert.equal(toContact({ ...ROW, status: "inTalks" }, NOW).latestMessage, "They replied");
});

test("someone who left is not shown with a role at the company", () => {
  assert.equal(getRoleText(toContact(ROW, NOW), "Maple Example"), "Founder · Used to work at Maple Example");
  assert.equal(getRoleText({ role: null, leftCompany: false }, "Maple Example"), "Role not confirmed");
});

test("only steps the app can track are accepted", () => {
  for (const status of ["reachedOut", "inTalks", null]) assert.ok(isTrackedStatus(status));
  for (const status of ["agreed", "", undefined, {}]) assert.ok(!isTrackedStatus(status));
});
