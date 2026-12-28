import assert from "node:assert/strict";
import { test } from "node:test";
import { formatTimeAgo, getInitials, pluralize } from "./text.ts";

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
