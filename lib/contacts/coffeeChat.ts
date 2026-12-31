import { CHAT_STATUS_STEPS } from "../job/status.ts";
import type { ChatStatus, Contact, ContactMatch } from "../types.ts";
import { getCommonGround } from "./potentialContact.ts";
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
  notes: string | null;
  reached_out_at: Date;
};

const MAX_NOTES_LENGTH = 5000;

/** Null moves someone back to the saved people. */
export function isStatusChange(value: unknown): value is ChatStatus | null {
  return value === null || CHAT_STATUS_STEPS.some((status) => status === value);
}

/** Has no message, because the app cannot see them. */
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
    commonGround: getCommonGround(row),
    notes: row.notes,
    latestMessage: null,
    lastActivity: formatTimeAgo(row.reached_out_at, now),
  };
}

/** Someone who left has a role somewhere else, so the page must not say they hold it at this company. */
export function getRoleText({ role, leftCompany }: Pick<Contact, "role" | "leftCompany">, company: string) {
  return joinParts([role ?? "Role not confirmed", leftCompany && `Used to work at ${company}`]);
}

/** For places that do not already name the company. */
export function getRoleAtCompany(contact: Pick<Contact, "role" | "leftCompany" | "company">) {
  const role = getRoleText(contact, contact.company);
  return contact.leftCompany ? role : `${role} @ ${contact.company}`;
}

/** Keeps line breaks, because people write notes as lists. */
export function parseNotes(value: unknown): { notes: string | null } | { error: string } {
  if (typeof value !== "string") return { error: "Enter your notes" };
  const notes = value.trim();
  if (notes.length > MAX_NOTES_LENGTH) return { error: `Keep your notes under ${MAX_NOTES_LENGTH.toLocaleString("en")} characters` };
  return { notes: notes || null };
}

/**
 * Opens the user's own Gmail, searching for this name. Finds emails both ways, and LinkedIn's emails about new messages.
 * Our app does not see the results.
 */
export function getGmailSearchUrl(name: string) {
  return `https://mail.google.com/mail/u/0/#search/${encodeURIComponent(`"${name.replaceAll('"', "")}"`)}`;
}

/** "2d ago" becomes "Sent 2d ago". */
export function getSentText(time: string) {
  return `Sent ${time === "Just now" ? "just now" : time}`;
}
