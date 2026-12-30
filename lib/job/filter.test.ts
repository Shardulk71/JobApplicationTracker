import assert from "node:assert/strict";
import { test } from "node:test";
import { SAMPLE_CONTACTS, SAMPLE_JOBS } from "../data/sample/sampleData.ts";
import { filterByStatus, searchJobs } from "./filter.ts";

const ids = (items: { id: string }[]) => items.map((item) => item.id);

test("filters jobs and contacts by status", () => {
  assert.equal(filterByStatus(SAMPLE_JOBS, "all").length, 12);
  assert.deepEqual(ids(filterByStatus(SAMPLE_JOBS, "screening")), ["stripe", "plaid"]);
  assert.deepEqual(ids(filterByStatus(SAMPLE_CONTACTS, "agreed")), ["akib", "lena"]);
});

test("search matches the title and company, in any order and case", () => {
  assert.deepEqual(ids(searchJobs(SAMPLE_JOBS, "STRIPE")), ["stripe"]);
  assert.deepEqual(ids(searchJobs(SAMPLE_JOBS, "figma design")), ["figma"]);
  assert.deepEqual(ids(searchJobs(SAMPLE_JOBS, "stripe growth")), []);
});

test("an empty search returns everything", () => {
  assert.equal(searchJobs(SAMPLE_JOBS, "   ").length, 12);
});
