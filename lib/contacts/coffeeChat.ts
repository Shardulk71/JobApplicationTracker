import type { ChatStatus, Contact, ContactMatch } from "../types.ts";
import { formatTimeAgo, joinParts } from "../utils/text.ts";

/** Someone the user messaged, as the database returns them. */
export type CoffeeChatRow = {
  id: string;
  name: string;
  role: string | null;
  company: string;
  job_id: string;
  status: ChatStatus;
  matches: ContactMatch[];
  profile_url: string | null;
  reached_out_at: Date;
};

/** The steps the user can record so far. Null moves someone back to the saved people. */
const TRACKED_STATUSES: unknown[] = ["reachedOut", "inTalks", null];

export function isTrackedStatus(value: unknown): value is "reachedOut" | "inTalks" | null {
  return TRACKED_STATUSES.includes(value);
}

/** Says only what the user recorded, because the app cannot see their messages. */
export function toContact(row: CoffeeChatRow, now = new Date()): Contact {
  return {
    id: row.id,
    name: row.name,
    role: row.role,
    company: row.company,
    leftCompany: row.matches.includes("pastCompany"),
    jobId: row.job_id,
    status: row.status,
    channel: null,
    profileUrl: row.profile_url,
    latestMessage: row.status === "reachedOut" ? "Waiting for a reply" : "They replied",
    lastActivity: formatTimeAgo(row.reached_out_at, now),
  };
}

/** Someone who left has a role somewhere else, so the page must not say they hold it at this company. */
export function getRoleText({ role, leftCompany }: Pick<Contact, "role" | "leftCompany">, company: string) {
  return joinParts([role ?? "Role not confirmed", leftCompany && `Used to work at ${company}`]);
}
