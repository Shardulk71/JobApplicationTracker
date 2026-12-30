import assert from "node:assert/strict";
import { test } from "node:test";
import { getBaseRole, getContactQuery, getContactSearches, getGoogleSearchUrl, getLinkedInSearchUrl, parseContacts } from "./contactSearch.ts";

const JOB = { title: "Senior Product Manager, Billing", company: "Maple Example Inc.", location: "Montréal, QC" };
const NONE = { schools: [], employers: [] };
const MINE = { schools: ["Rotman School of Management"], employers: ["Birch Co"] };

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

test("the search starts with the role, company and city", () => {
  assert.equal(getContactQuery(JOB), "Product Manager at Maple Example, Montréal");
  assert.equal(getContactQuery({ ...JOB, location: "Remote" }), "Product Manager at Maple Example");
});

test("the first search is for people with a shared past, and the wider one sends only the words", () => {
  const queries = (background: typeof MINE, scope: "shared" | "everyone") => getContactSearches("PM at Maple", JOB, background, scope)?.map(({ query }) => query);
  assert.deepEqual(queries(MINE, "shared"), [
    "PM at Maple, studied at Rotman School of Management",
    "Maple Example, studied at Rotman School of Management",
    "PM at Maple, previously worked at Birch Co",
  ]);
  assert.deepEqual(queries(MINE, "everyone"), ["PM at Maple"]);
  assert.deepEqual(queries(NONE, "shared"), ["PM at Maple"]);
});

test("the shared search leaves out people with nothing in common, and joins its answers", () => {
  const ada = profile("Ada Sample", [["Analyst", "Maple Example"]], { schools: ["Rotman School of Management"] });
  const ben = profile("Ben Sample", [["Analyst", "Maple Example"], ["Clerk", "Birch Co", "2020-01-01"]]);
  const cy = profile("Cy Sample", [["Product Manager", "Maple Example"]]);
  const names = (scope: "shared" | "everyone") => parseContacts([{ results: [ada, cy] }, null, { results: [ben, ada] }], JOB, MINE, scope)?.map(({ name }) => name);
  assert.deepEqual(names("shared"), ["Ada Sample", "Ben Sample"]);
  assert.deepEqual(names("everyone"), ["Ada Sample", "Cy Sample", "Ben Sample"]);
});

test("LinkedIn gets the same words, which cannot change the link", () => {
  const url = getLinkedInSearchUrl("Analyst at A&B #1, Toronto", NONE, "shared");
  assert.equal(new URL(url).searchParams.get("keywords"), "Analyst A&B #1 Toronto");
});

test("the Google link looks only for profiles", () => {
  const url = getGoogleSearchUrl("Analyst at A&B #1, Toronto", NONE, "shared");
  assert.equal(new URL(url).searchParams.get("q"), "site:linkedin.com/in Analyst A&B #1 Toronto");
});

test("the links add the user's schools and past employers until the search is widened", () => {
  const getWords = (background: typeof MINE, scope: "shared" | "everyone") =>
    new URL(getLinkedInSearchUrl("Analyst at Maple", background, scope)).searchParams.get("keywords");
  assert.equal(getWords(MINE, "shared"), 'Analyst Maple ("Rotman School of Management" OR "Birch Co")');
  assert.equal(getWords({ schools: ['The "Elm" School'], employers: [] }, "shared"), 'Analyst Maple "The Elm School"');
  assert.equal(getWords(MINE, "everyone"), "Analyst Maple");
});

test("empty and very long searches are refused", () => {
  for (const query of ["  ", "a".repeat(201), null, { query: "x" }]) assert.equal(getContactSearches(query, JOB, NONE, "everyone"), null);
});

test("shows what each person has in common", () => {
  const answer = {
    results: [
      profile("Ada Sample", [["Group Product Manager", "Maple Example"]], { location: "Montreal, Quebec", schools: ["Rotman School of Management"] }),
      profile("Ben Sample", [["Founder", "Birch Co"], ["Designer", "Maple Example", "2024-01-01"]]),
    ],
  };
  const contacts = parseContacts([answer], JOB, MINE, "everyone");
  assert.deepEqual(contacts?.map(({ role, matches }) => [role, matches]), [
    ["Group Product Manager", ["company", "role", "school", "city"]],
    ["Founder", ["pastCompany", "sharedEmployer"]],
  ]);
});

test("leaves out people with no tie to the company, and similar company names", () => {
  const answer = { results: [profile("Cy Sample", [["Product Manager", "Maple Examples Group"]]), profile("Di Sample", [])] };
  assert.deepEqual(parseContacts([answer], JOB, NONE, "everyone"), []);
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
  assert.deepEqual(parseContacts([answer], JOB, NONE, "everyone")?.map((contact) => contact.profileUrl), ["https://www.linkedin.com/in/ed-sample"]);
  assert.equal(parseContacts([{ error: "busy" }], JOB, NONE, "everyone"), null);
  assert.equal(parseContacts([null], JOB, NONE, "everyone"), null);
});
