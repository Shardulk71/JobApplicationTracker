import assert from "node:assert/strict";
import { test } from "node:test";
import { getShortCompanyName } from "./companyName.ts";

test("the company name leaves out its city and legal ending", () => {
  assert.equal(getShortCompanyName({ company: "Ubisoft Montréal", location: "Montreal, QC" }), "Ubisoft");
  assert.equal(getShortCompanyName({ company: "Birch Sample, Inc.", location: "" }), "Birch Sample");
  assert.equal(getShortCompanyName({ company: "Toronto", location: "Toronto, ON" }), "Toronto");
  assert.equal(getShortCompanyName({ company: "Bank of Montreal", location: "Montreal, QC" }), "Bank of Montreal");
  assert.equal(getShortCompanyName({ company: "Université de Montréal Inc.", location: "Montreal, QC" }), "Université de Montréal");
});
