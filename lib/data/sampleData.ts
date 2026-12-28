import type { Contact, Job, NextUpItem, Update } from "../types";

/** Made-up data that stands in for the database. Delete this file once pages read real data. */

const SQL = "SQL & Funnel Analytics";
const PRICING = "B2B Usage Pricing";
const EVALS = "LLM Eval Frameworks";

export const SAMPLE_JOBS: Job[] = [
  { id: "stripe", title: "Senior PM, AI Platform", company: "Stripe", status: "screening", matchPercent: 75, skillGaps: [EVALS], needsReview: false },
  { id: "linear", title: "PM, Growth", company: "Linear", status: "offer", matchPercent: 93, skillGaps: [], needsReview: false },
  { id: "figma", title: "PM, Design Systems", company: "Figma", status: "interviewing", matchPercent: 91, skillGaps: [], needsReview: false },
  { id: "vercel", title: "PM, Developer Experience", company: "Vercel", status: "saved", matchPercent: 81, skillGaps: [SQL], needsReview: true },
  { id: "notion", title: "Product Manager, Core AI", company: "Notion", status: "applied", matchPercent: 76, skillGaps: [EVALS], needsReview: false },
  { id: "plaid", title: "PM, Risk Platform", company: "Plaid", status: "screening", matchPercent: 79, skillGaps: [SQL], needsReview: false },
  { id: "canva", title: "Senior PM, Editor", company: "Canva", status: "interviewing", matchPercent: 86, skillGaps: [], needsReview: false },
  { id: "miro", title: "Product Manager, Boards", company: "Miro", status: "applied", matchPercent: 82, skillGaps: [PRICING], needsReview: false },
  { id: "datadog", title: "PM, Observability", company: "Datadog", status: "applied", matchPercent: 70, skillGaps: [SQL, PRICING], needsReview: false },
  { id: "shopify", title: "PM, Checkout", company: "Shopify", status: "saved", matchPercent: 84, skillGaps: [], needsReview: false },
  { id: "ramp", title: "Product Manager, Cards", company: "Ramp", status: "saved", matchPercent: 78, skillGaps: [PRICING], needsReview: false },
  { id: "airbnb", title: "Senior PM, Payments", company: "Airbnb", status: "rejected", matchPercent: 72, skillGaps: [SQL], needsReview: false },
];

export const SAMPLE_CONTACTS: Contact[] = [
  { id: "akib", name: "Akib Rahman", jobId: "stripe", status: "agreed" },
  { id: "sarah", name: "Sarah Kim", jobId: "figma", status: "offeredToRefer" },
  { id: "jordan", name: "Jordan Chen", jobId: "stripe", status: "reachedOut" },
  { id: "priya", name: "Priya Nair", jobId: "plaid", status: "inTalks" },
  { id: "lena", name: "Lena Fischer", jobId: "linear", status: "agreed" },
  { id: "omar", name: "Omar Haddad", jobId: "figma", status: "inTalks" },
  { id: "nina", name: "Nina Alvarez", jobId: "notion", status: "reachedOut" },
  { id: "theo", name: "Theo Grant", jobId: "linear", status: "reachedOut" },
  { id: "marcus", name: "Marcus Tan", jobId: "notion", status: "declined" },
];

export const SAMPLE_UPDATES: Update[] = [
  { id: "u1", jobId: "figma", summary: "Recruiter sent panel interview times for Friday", actionLabel: "Open Job" },
  { id: "u2", jobId: "figma", contactId: "sarah", summary: "Offered to refer & shared panel prep tips", actionLabel: "Reply" },
  { id: "u3", jobId: "vercel", summary: "Captured from screenshot · 81% match · 2 details to check", actionLabel: "Review" },
  { id: "u4", jobId: "plaid", contactId: "priya", summary: "New LinkedIn message · open LinkedIn to read it", actionLabel: "Mark as Replied" },
  { id: "u5", jobId: "stripe", contactId: "jordan", summary: "No reply in 3 days", actionLabel: "Follow Up" },
  { id: "u6", jobId: "stripe", summary: "Recruiter confirmed 30-min intro call for Monday", actionLabel: "Open Job" },
];

export const SAMPLE_NEXT_UP: NextUpItem[] = [
  { id: "n1", title: "Linear · PM, Growth", summary: "Offer packet received from Linear Recruiting", actionLabel: "Review Offer", isPrimary: true },
  { id: "n2", title: "Akib Rahman · Stripe AI Platform", summary: "Coffee chat confirmed · Thu 2:00 PM", actionLabel: "Prep Notes", isPrimary: false },
];
