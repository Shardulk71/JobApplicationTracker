import assert from "node:assert/strict";
import { test } from "node:test";
import { getLeadSearch } from "./leadSearch.ts";

const PROFILE = { school: "Rotman", degree: "MBA" };

test("searches use the company, city and school", () => {
  const search = getLeadSearch({ company: "Stripe", location: "Toronto" }, PROFILE);
  assert.equal(search.exaQuery, "PM at Stripe Toronto Rotman MBA");
  assert.equal(
    new URL(search.googleUrl).searchParams.get("q"),
    'site:linkedin.com/in "product manager" Stripe Rotman MBA',
  );
  assert.equal(new URL(search.linkedInUrl).searchParams.get("keywords"), '"product manager" Stripe Rotman');
});

test("remote jobs and unknown schools are left out", () => {
  const search = getLeadSearch({ company: "Linear", location: "Remote" }, { school: null, degree: null });
  assert.equal(search.exaQuery, "PM at Linear");
});

test("company names cannot change the link", () => {
  const search = getLeadSearch({ company: "A&B #1", location: "" }, { school: null, degree: null });
  assert.equal(new URL(search.linkedInUrl).searchParams.get("keywords"), '"product manager" A&B #1');
});
