import type { JobDetails } from "../types";

/** Made-up data that stands in for the database. Delete this file once pages read real data. */

const NOTHING_YET: JobDetails = {
  summary: null,
  responsibilities: [],
  fullDescription: null,
  resumeProof: null,
  companySummary: null,
  news: [],
  whyAnswer: null,
  leads: [],
};

export const SAMPLE_JOB_DETAILS = new Map<string, JobDetails>([
  [
    "stripe",
    {
      summary:
        "Lead product strategy for Stripe’s AI Agent Billing & Usage Metering APIs, partnering with ML infra and enterprise fintech customers.",
      responsibilities: [
        "Own 0→1 roadmap for token-based metering, billing webhooks, and developer SDKs",
        "Partner with ML teams to define LLM evaluation loops",
        "Drive adoption across AI startups and large financial platforms",
      ],
      fullDescription: `About the role
You will lead product strategy for AI Agent Billing and Usage Metering, working with ML infrastructure teams and enterprise fintech customers.

What you will do
Own the 0→1 roadmap for token-based metering, billing webhooks and developer SDKs. Partner with ML teams to define LLM evaluation loops. Drive adoption across AI startups and large financial platforms.

Must have
Experience with API platforms, usage billing and LLM evaluation frameworks.

Nice to have
B2B SaaS and GraphQL experience.`,
      resumeProof: "Led B2B payments API v3 launch and metered usage telemetry for 14k developers.",
      companySummary:
        "Programmable financial infrastructure for internet businesses. Revenue comes from payment processing fees and billing software.",
      news: [
        { id: "stripe-1", date: "Dec 2026", headline: "[Sample headline 1, with a link to its source]", url: null },
        { id: "stripe-2", date: "Nov 2026", headline: "[Sample headline 2, with a link to its source]", url: null },
      ],
      whyAnswer:
        "Stripe is building billing for AI products, and that sits right where my work has been: a B2B payments API and usage metering for 14k developers. I want to help take token-based billing from early adopters to enterprise customers.",
      leads: [
        {
          id: "maya",
          name: "Maya Kulkarni",
          role: "Senior PM, Billing",
          reason: "Shipped usage-based AI pricing; overlaps with your API work.",
          checks: [
            { label: "Stripe", result: "yes" },
            { label: "PM", result: "yes" },
            { label: "Rotman", result: "unconfirmed" },
          ],
        },
        {
          id: "devon",
          name: "Devon Lin",
          role: "Group PM, AI Platform",
          reason: "Leads AI Platform org; writes on LLM evals.",
          checks: [
            { label: "Stripe", result: "yes" },
            { label: "PM", result: "yes" },
            { label: "Rotman", result: "unconfirmed" },
          ],
        },
      ],
    },
  ],
  // The other jobs have only a role summary, which also shows how the empty sections look.
  ["linear", { ...NOTHING_YET, summary: "Own activation and expansion for small product teams, from first visit to paid plan." }],
  ["figma", { ...NOTHING_YET, summary: "Lead the tools that help large companies build and maintain their design systems." }],
  ["vercel", { ...NOTHING_YET, summary: "Shape the developer experience from first deploy to production monitoring." }],
  ["notion", { ...NOTHING_YET, summary: "Set direction for the AI features people use inside their documents every day." }],
  ["plaid", { ...NOTHING_YET, summary: "Build risk signals that help fintech apps approve more good customers." }],
  ["canva", { ...NOTHING_YET, summary: "Own the core editor used to create presentations, video and social posts." }],
  ["miro", { ...NOTHING_YET, summary: "Improve how teams create, organize and share boards." }],
  ["datadog", { ...NOTHING_YET, summary: "Help engineering teams find and fix problems faster across logs, metrics and traces." }],
  ["shopify", { ...NOTHING_YET, summary: "Improve checkout speed and conversion for merchants of every size." }],
  ["ramp", { ...NOTHING_YET, summary: "Lead the corporate card experience for finance teams and their employees." }],
  ["airbnb", { ...NOTHING_YET, summary: "Own how guests pay and hosts get paid around the world." }],
]);
