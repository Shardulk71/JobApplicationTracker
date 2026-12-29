import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDay, formatTimeAgo, getFirstName, getInitials, getTimeGreeting, isSameText, joinParts, pluralize, shorten } from "./text.ts";

test("initials use the first and last names", () => {
  assert.equal(getInitials("Akib Rahman"), "AR");
  assert.equal(getInitials("  Ana Maria  Lopez "), "AL");
  assert.equal(getInitials("priya"), "P");
  assert.equal(getInitials(""), "");
});

test("only one item is singular", () => {
  assert.equal(pluralize(1, "job"), "1 job");
  assert.equal(pluralize(0, "job"), "0 jobs");
});

test("time ago gets less exact, then becomes a date", () => {
  const now = new Date("2026-12-28T12:00:00Z");
  const ago = (minutes: number) => formatTimeAgo(new Date(now.getTime() - minutes * 60_000), now);
  assert.equal(ago(0), "Just now");
  assert.equal(ago(59), "59m ago");
  assert.equal(ago(60), "1h ago");
  assert.equal(ago(24 * 60), "1d ago");
  assert.equal(ago(10 * 24 * 60), "Dec 18, 2026");
});

test("a first name is the first word", () => {
  assert.equal(getFirstName(" Akib  Rahman"), "Akib");
});

test("blank parts leave no stray separator", () => {
  assert.equal(joinParts(["Acme", "", undefined, "$90K"]), "Acme · $90K");
  assert.equal(joinParts(["Toronto", null], " / "), "Toronto");
});

test("text is compared without case or outer spaces", () => {
  assert.equal(isSameText(" SQL ", "sql"), true);
  assert.equal(isSameText("SQL", "SQL Server"), false);
});

test("the greeting follows the time of day", () => {
  const at = (hour: number) => getTimeGreeting(new Date(2026, 0, 1, hour));
  assert.deepEqual([at(11), at(12), at(18)], ["Good morning", "Good afternoon", "Good evening"]);
});

test("long text is cut after a whole word", () => {
  assert.equal(shorten("Built reports", 13), "Built reports");
  assert.equal(shorten("Built reports, then dashboards", 18), "Built reports…");
  assert.equal(shorten("abcdef", 3), "abc…");
});

test("a day shows its year only when it is not this year", () => {
  const now = new Date(2026, 11, 29);
  assert.equal(formatDay(new Date(2026, 11, 22), now), "Dec 22");
  assert.equal(formatDay(new Date(2025, 11, 22), now), "Dec 22, 2025");
});
