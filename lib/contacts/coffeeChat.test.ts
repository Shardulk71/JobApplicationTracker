import assert from "node:assert/strict";
import { test } from "node:test";
import { getGmailSearchUrl, getRoleAtCompany, getRoleText, getSentText, isStatusChange, parseNotes, toContact, type CoffeeChatRow } from "./coffeeChat.ts";

const NOW = new Date("2026-12-30T12:00:00Z");
const ROW: CoffeeChatRow = {
  id: "1", name: "Ada Sample", role: "Founder", company: "Maple Example", job_id: "2", status: "reachedOut",
  matches: ["pastCompany", "school"], profile_url: null, notes: null, reached_out_at: new Date("2026-12-28T12:00:00Z"),
};

test("a coffee chat has a time but no message, because the app cannot see it", () => {
  const contact = toContact(ROW, NOW);
  assert.deepEqual([contact.latestMessage, contact.lastActivity, contact.channel], [null, "2d ago", null]);
});

test("someone who left is not shown with a role at the company", () => {
  assert.equal(getRoleText(toContact(ROW, NOW), "Maple Example"), "Founder · Used to work at Maple Example");
  assert.equal(getRoleText({ role: null, leftCompany: false }, "Maple Example"), "Role not confirmed");
  assert.equal(getRoleAtCompany(toContact(ROW, NOW)), "Founder · Used to work at Maple Example");
  assert.equal(getRoleAtCompany(toContact({ ...ROW, matches: [] }, NOW)), "Founder @ Maple Example");
});

test("a coffee chat says what they share with the user", () => {
  assert.deepEqual(toContact(ROW, NOW).commonGround, ["Same school"]);
});

test("only real statuses are accepted", () => {
  for (const status of ["reachedOut", "inTalks", "agreed", "offeredToRefer", "declined", null]) assert.ok(isStatusChange(status));
  for (const status of ["saved", "toString", "", undefined, {}]) assert.ok(!isStatusChange(status));
});

test("notes keep their lines, and empty ones are removed", () => {
  assert.deepEqual(parseNotes(" Ask about growth\n- team size \n"), { notes: "Ask about growth\n- team size" });
  assert.deepEqual(parseNotes("  \n"), { notes: null });
  for (const value of ["a".repeat(5001), null, {}]) assert.ok("error" in parseNotes(value));
});

test("Gmail is searched for the whole name", () => {
  assert.equal(getGmailSearchUrl('Ada "Al" Sample'), "https://mail.google.com/mail/u/0/#search/%22Ada%20Al%20Sample%22");
});

test("the time reads as part of the sentence", () => {
  assert.deepEqual(["Just now", "2d ago", "Dec 22, 2026"].map(getSentText), ["Sent just now", "Sent 2d ago", "Sent Dec 22, 2026"]);
});
