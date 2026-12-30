import assert from "node:assert/strict";
import { test } from "node:test";
import { getPostLines } from "./postLines.ts";

test("the post is split into lines with each detail marked once", () => {
  const post = "Data Analyst\nMaple Example Co. · Toronto, ON (Hybrid)\n\nRequirements:\nMust know SQL.\nHybrid work";
  const details = {
    title: "Data Analyst",
    company: "Maple Example Co.",
    location: "Toronto, ON",
    salary: "",
    workplace: "Hybrid",
    deadline: "",
  };
  assert.deepEqual(getPostLines(post, details), [
    { style: "title", parts: [{ text: "Data Analyst", mark: "found" }] },
    {
      style: "body",
      parts: [
        { text: "Maple Example Co.", mark: "found" },
        " · ",
        { text: "Toronto, ON", mark: "found" },
        " (",
        { text: "Hybrid", mark: "found" },
        ")",
      ],
    },
    { style: "heading", parts: ["Requirements:"] },
    { style: "body", parts: ["Must know SQL."] },
    { style: "body", parts: ["Hybrid work"] },
  ]);
});
