import type { PostTextLine } from "../../types";

/** Made-up data that stands in for the database. Delete this file once pages read real data. */
export const SAMPLE_POST_TEXT = new Map<string, PostTextLine[]>([
  [
    "vercel",
    [
      { style: "title", parts: [{ text: "PM, Developer Experience", mark: "found" }] },
      { style: "body", parts: [{ text: "Vercel", mark: "found" }, " · ", { text: "Remote", mark: "found" }] },
      { style: "body", parts: [{ text: "$170k–$195k", mark: "found" }] },
      { style: "heading", parts: ["About the role"] },
      {
        style: "body",
        parts: [
          "You will own the ",
          { text: "developer experience", mark: "found" },
          " of our platform, from first deploy to scale. You set the ",
          { text: "roadmap", mark: "found" },
          " and shape our ",
          { text: "APIs", mark: "found" },
          " with engineering.",
        ],
      },
      { style: "heading", parts: ["Nice to have"] },
      {
        style: "body",
        parts: [
          { text: "SQL and funnel analysis", mark: "check" },
          ", hands-on ",
          { text: "Next.js", mark: "check" },
        ],
      },
    ],
  ],
]);
