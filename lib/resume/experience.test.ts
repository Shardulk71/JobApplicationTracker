import assert from "node:assert/strict";
import { test } from "node:test";
import { compareYears, getYears } from "./experience.ts";

const NOW = new Date(2026, 11, 15);

test("years add up across jobs, and overlapping time counts once", () => {
  assert.equal(getYears([{ start: "2020", end: "2024" }], NOW), 4);
  assert.equal(getYears([{ start: "2020-01", end: "2020-12" }], NOW), 1);
  assert.equal(getYears([{ start: "2025-01", end: "present" }], NOW), 2);
  assert.equal(getYears([{ start: "2022", end: "2025" }, { start: "2020", end: "2023" }], NOW), 5);
  assert.equal(getYears([{ start: "2018", end: "2019" }, { start: "2021", end: "2022" }], NOW), 2);
});

test("dates that cannot be used give no answer", () => {
  assert.equal(getYears([], NOW), null);
  assert.equal(getYears([{ start: "2024", end: "2020" }], NOW), null);
  assert.equal(getYears([{ start: "last spring", end: "present" }], NOW), null);
});

test("half of the years needed is partly", () => {
  assert.deepEqual([5, 3, 1.5, 1].map((years) => compareYears(years, 3)), ["has", "has", "partly", "missing"]);
});
