import assert from "node:assert/strict";
import { test } from "node:test";
import type { ResumeInsight } from "../resume/resumeReading.ts";
import { getBackground, hasBackground, isSameOrganization } from "./background.ts";

const insight = (kind: ResumeInsight["kind"], organization?: string): ResumeInsight => ({ kind, name: "x", proof: "x", organization });

test("lists each school and past employer once, without this job's company", () => {
  const insights = [
    insight("role", "Birch Sample Inc."), insight("role", "Birch Sample"), insight("role", "Maple Example"),
    insight("role"), insight("degree", "Elm University"), insight("skill", "Not a place"),
  ];
  assert.deepEqual(getBackground(insights, { company: "Maple Example Inc." }), { schools: ["Elm University"], employers: ["Birch Sample Inc."] });
  assert.equal(hasBackground(getBackground(null, { company: "Maple Example" })), false);
});

test("similar names are not the same place", () => {
  assert.ok(!isSameOrganization("New York University", "York University"));
  assert.ok(!isSameOrganization("Square Enix", "Square"));
  assert.ok(!isSameOrganization("Birch", ""));
  assert.ok(!isSameOrganization("University of California, Davis", "University of California, Berkeley"));
  assert.ok(!isSameOrganization("School of Management, Elm University", "School of Management, Oak University"));
});

test("the same place can be written in several ways", () => {
  assert.ok(isSameOrganization("Rotman School of Management, University of Toronto", "University of Toronto"));
  assert.ok(isSameOrganization("University of Toronto", "Rotman School of Management, University of Toronto"));
  assert.ok(isSameOrganization("Université de Montréal", "Universite de Montreal"));
  assert.ok(isSameOrganization("Birch Sample Canada", "Birch Sample Inc."));
  assert.ok(isSameOrganization("The Elm School", "Elm School"));
});
