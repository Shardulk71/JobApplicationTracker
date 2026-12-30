import assert from "node:assert/strict";
import { test } from "node:test";
import { getBaseRole, getContactQuery, getContactSearch, getSearchLinks, parseContacts } from "./contactSearch.ts";

const JOB = { title: "Senior Product Manager, Billing", company: "Maple Example Inc.", location: "Montréal, QC" };
const NOBODY = { school: null };

type Position = [title: string, company: string, to?: string];
function profile(name: string, positions: Position[], more: { url?: string; location?: string; schools?: string[] } = {}) {
  return {
    url: more.url ?? `https://linkedin.com/in/${name.toLowerCase().replace(/\s/g, "-")}`,
    entities: [
      {
        properties: {
          name,
          location: more.location ?? null,
          workHistory: positions.map(([title, company, to]) => ({ title, company: { name: company }, dates: { to: to ?? null } })),
          educationHistory: (more.schools ?? []).map((school) => ({ institution: { name: school } })),
        },
      },
    ],
  };
}

test("the role leaves out the level and the team", () => {
  assert.equal(getBaseRole("Senior Product Manager, Billing"), "Product Manager");
  assert.equal(getBaseRole("Sr. Staff Engineer - Payments"), "Engineer");
  assert.equal(getBaseRole("Full-Stack Developer"), "Full-Stack Developer");
  assert.equal(getBaseRole("Lead"), "Lead");
});

test("the search starts with the role, company, city and school", () => {
  assert.equal(getContactQuery(JOB, { school: "Rotman" }), "Product Manager at Maple Example, Montréal, Rotman");
  assert.equal(getContactQuery({ ...JOB, location: "Remote" }, NOBODY), "Product Manager at Maple Example");
});

test("Google and LinkedIn get the same words, which cannot change the link", () => {
  const links = getSearchLinks("Analyst at A&B #1, Toronto");
  assert.equal(new URL(links.google).searchParams.get("q"), "site:linkedin.com/in Analyst A&B #1 Toronto");
  assert.equal(new URL(links.linkedIn).searchParams.get("keywords"), "Analyst A&B #1 Toronto");
});

test("empty and very long searches are refused", () => {
  for (const query of ["  ", "a".repeat(201), null, { query: "x" }]) assert.equal(getContactSearch(query), null);
});

test("shows what each person has in common", () => {
  const answer = {
    results: [
      profile("Ada Sample", [["Group Product Manager", "Maple Example"]], { location: "Montreal, Quebec", schools: ["Rotman School of Management"] }),
      profile("Ben Sample", [["Founder", "Birch Co"], ["Designer", "Maple Example", "2024-01-01"]]),
    ],
  };
  const contacts = parseContacts(answer, JOB, { school: "Rotman" });
  assert.deepEqual(contacts?.map(({ role, matches }) => [role, matches]), [
    ["Group Product Manager", ["company", "role", "school", "city"]],
    ["Founder", ["pastCompany"]],
  ]);
});

test("leaves out people with no tie to the company, and similar company names", () => {
  const answer = { results: [profile("Cy Sample", [["Product Manager", "Maple Examples Group"]]), profile("Di Sample", [])] };
  assert.deepEqual(parseContacts(answer, JOB, NOBODY), []);
});

test("lists a person once, and ignores broken or unsafe results", () => {
  const job: Position[] = [["Analyst", "Maple Example"]];
  const answer = {
    results: [
      profile("Ed Sample", job),
      profile("Ed Sample", job, { url: "https://ca.linkedin.com/in/ed-sample/?trk=1" }),
      profile("Flo Sample", job, { url: "javascript:alert(1)" }),
      profile(" ", job),
      null,
      { url: "https://example.com", entities: "none" },
    ],
  };
  assert.deepEqual(parseContacts(answer, JOB, NOBODY)?.map((contact) => contact.profileUrl), ["https://www.linkedin.com/in/ed-sample"]);
  assert.equal(parseContacts({ error: "busy" }, JOB, NOBODY), null);
  assert.equal(parseContacts(null, JOB, NOBODY), null);
});
