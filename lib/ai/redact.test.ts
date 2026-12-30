import assert from "node:assert/strict";
import { test } from "node:test";
import { redactContactDetails, redactResume } from "./redact.ts";

test("contact details are removed from a resume", () => {
  const { text, count } = redactResume(
    [
      "Sam Q. Example",
      "sam.example+jobs@mail.example.com | (416) 555-0123 | +44 20 7946 0958",
      "https://sam.example.com/work | linkedin.com/in/sam-example",
      "120 King St, Toronto, ON M5V 1A1",
      "Date of birth: Jan 1, 1990",
      "Built SQL dashboards",
    ].join("\n"),
  );
  assert.equal(
    text,
    [
      "[name removed]",
      "[email removed] | [phone removed] | [phone removed]",
      "[link removed] | [link removed]",
      "[address removed], Toronto, ON [postal code removed]",
      "[birth date removed]",
      "Built SQL dashboards",
    ].join("\n"),
  );
  assert.equal(count, 9);
});

test("a known name is removed everywhere, with or without a middle name", () => {
  const { text } = redactContactDetails("SAM EXAMPLE\nReferences for Sam Lee Example. Samples exist.", "Sam Example");
  assert.equal(text, "[name removed]\nReferences for [name removed]. Samples exist.");
});

test("a one-word name is left alone, because it could be an ordinary word", () => {
  assert.equal(redactContactDetails("I will ship it", "Will").count, 0);
});

test("experience is kept", () => {
  const experience = [
    "Summary",
    "Acme, 2019 - 2023. Grew revenue from $1,200,000 to $3,400,000",
    "Led 5 teams along the way, using Next.js, Node.js and C++",
    "Served 1000000 users across 12 countries",
  ].join("\n");
  assert.deepEqual(redactResume(experience), { text: experience, count: 0 });
});

test("cleaning text twice changes nothing more", () => {
  const once = redactResume("Sam Example\nsam@example.com\n416-555-0123").text;
  assert.deepEqual(redactResume(once), { text: once, count: 0 });
});

test("a very long word does not slow it down", () => {
  const started = Date.now();
  for (const word of ["a", "1", "A.", "1 A "]) redactResume(word.repeat(12_000), "Sam Example");
  assert.ok(Date.now() - started < 2000);
});
