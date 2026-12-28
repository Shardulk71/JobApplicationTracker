import type { Skill } from "@/lib/match";

const topSkills: Pick<Skill, "name" | "result">[] = [
  { name: "API Platform", result: "has" },
  { name: "Usage Billing", result: "has" },
  { name: "LLM Evals", result: "missing" },
];

/** Made-up sample content for the sign-in page. */
export const EXAMPLE_JOB = {
  status: "Screening call",
  title: "Senior PM, AI Platform",
  details: "Stripe · San Francisco / Hybrid · $195k–$230k",
  // Sample score for a longer skill list. Real jobs use calculateMatch in lib/match.ts.
  match: 84,
  topSkills,
  contact: {
    initials: "AR",
    name: "Akib Rahman",
    scope: "Scoped to Stripe AI Platform",
    summary: "Agreed to coffee chat (Thu 2:00 PM)",
    source: "Gmail Synced",
  },
};
