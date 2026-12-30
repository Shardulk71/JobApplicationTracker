import assert from "node:assert/strict";
import { test } from "node:test";
import type { PotentialContact } from "../types.ts";
import { getCommonGround, parseNewContact, sortContacts, tidyProfileUrl } from "./potentialContact.ts";

test("tidies a person the user typed in", () => {
  assert.deepEqual(parseNewContact({ name: "  Ada   Sample ", role: "", profileUrl: "linkedin.com/in/ada/?x=1" }), {
    name: "Ada Sample",
    role: null,
    profileUrl: "https://www.linkedin.com/in/ada",
  });
});

test("asks for a name and a safe link", () => {
  assert.ok("error" in parseNewContact({ name: " ", role: "", profileUrl: "" }));
  assert.ok("error" in parseNewContact({ name: "Ada", role: "", profileUrl: "javascript:alert(1)" }));
  assert.ok("error" in parseNewContact({ name: "a".repeat(101), role: "", profileUrl: "" }));
  assert.ok("error" in parseNewContact(null));
});

test("only LinkedIn addresses are changed", () => {
  assert.equal(tidyProfileUrl("https://example.com/team/?id=4"), "https://example.com/team/?id=4");
  assert.equal(tidyProfileUrl("https://notlinkedin.com/in/a/"), "https://notlinkedin.com/in/a/");
});

test("saved people come first, then those with the most in common", () => {
  const contact = (name: string, matches: PotentialContact["matches"], isSaved = false): PotentialContact => ({
    id: name, name, role: null, profileUrl: null, source: "exa", matches, isSaved,
  });
  const contacts = [contact("left", ["pastCompany"]), contact("works", ["company"]), contact("alum", ["company", "school"]), contact("kept", [], true)];
  assert.deepEqual(sortContacts(contacts).map(({ name }) => name), ["kept", "alum", "works", "left"]);
});

test("ticks leave out what the user searched for", () => {
  assert.deepEqual(getCommonGround({ matches: ["company", "role", "school", "sharedEmployer", "city"] }), ["Same school", "Same past company", "Same city"]);
  assert.deepEqual(getCommonGround({ matches: ["pastCompany", "role"] }), []);
});
