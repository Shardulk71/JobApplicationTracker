import assert from "node:assert/strict";
import { test } from "node:test";
import { getGoogleNewsUrl, getNewsName, getNewsSearch, parseNews, toNewsItem } from "./companyNews.ts";

const NOW = new Date("2026-12-29T12:00:00Z");
const JOB = { company: "Maple Example Co.", location: "Toronto, ON" };
const result = (title: string, publishedDate: unknown = "2026-12-18T00:00:00.000Z", url: unknown = "https://www.example.com/a") => ({
  title,
  url,
  publishedDate,
});
const read = (...results: unknown[]) => parseNews({ results }, JOB, NOW)?.map(({ headline }) => headline);

test("the search uses the name headlines use", () => {
  assert.equal(getNewsName({ company: "Ubisoft Montréal", location: "Montreal, QC" }), "Ubisoft");
  assert.equal(getNewsName({ company: "Birch Sample, Inc.", location: "" }), "Birch Sample");
  assert.equal(getNewsName({ company: "Toronto", location: "Toronto, ON" }), "Toronto");
  assert.equal(getNewsName({ company: "Bank of Montreal", location: "Montreal, QC" }), "Bank of Montreal");
  assert.equal(getNewsName({ company: "Université de Montréal Inc.", location: "Montreal, QC" }), "Université de Montréal");
  assert.equal(getNewsSearch(JOB, NOW).query, "Maple Example company news");
  assert.equal(getNewsSearch(JOB, NOW).startPublishedDate, "2026-07-02T12:00:00.000Z");
  assert.equal(getGoogleNewsUrl({ company: "A&B", location: "" }), "https://news.google.com/search?q=%22A%26B%22");
});

test("only recent headlines that name the company are kept", () => {
  assert.deepEqual(
    read(
      result("Maple Example opens an office"),
      result("Ten companies to watch"),
      result("Maple Examples of good design"),
      result("Maple Example in 2020", "2020-01-01"),
      result("Maple Example next year", "2027-06-01"),
      result("Maple Example with no date", null),
      result("Maple Example with a bad date", "soon"),
      result("Maple Example with a bad link", undefined, "javascript:alert(1)"),
      null,
    ),
    ["Maple Example opens an office"],
  );
});

test("the newest three are kept, without repeats", () => {
  assert.deepEqual(
    read(
      result("Maple Example one", "2026-12-01"),
      result("Maple Example two", "2026-12-02"),
      result("maple example TWO", "2026-12-02"),
      result("Maple Example three", "2026-12-03"),
      result("Maple Example four", "2026-12-04"),
    ),
    ["Maple Example four", "Maple Example three", "Maple Example two"],
  );
});

test("the site's own name is removed from a headline", () => {
  const at = (title: string, url: string) => read(result(title, "2026-12-18", url))?.[0];
  assert.equal(at("Maple Example grows | Sample.ca", "https://sample.ca/1"), "Maple Example grows");
  assert.equal(at("Maple Example grows - The Sample Mail", "https://www.thesamplemail.com/1"), "Maple Example grows");
  assert.equal(at("SAMPLE | Maple Example grows", "https://sample.com/1"), "Maple Example grows");
  assert.equal(at("Maple Example - a new start", "https://sample.com/1"), "Maple Example - a new start");
});

test("no results is not the same as a failed search", () => {
  assert.deepEqual(parseNews({ results: [] }, JOB, NOW), []);
  for (const answer of [null, {}, "error"]) assert.equal(parseNews(answer, JOB, NOW), null);
});

test("saved news shows its date and source", () => {
  const [saved] = parseNews({ results: [result("Maple Example grows", "2026-12-18T17:00:00Z")] }, JOB, NOW) ?? [];
  assert.deepEqual(toNewsItem(saved, NOW), {
    id: "https://www.example.com/a",
    headline: "Maple Example grows",
    url: "https://www.example.com/a",
    source: "example.com",
    date: "Dec 18",
  });
});
