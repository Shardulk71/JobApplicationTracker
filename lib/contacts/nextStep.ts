import type { Contact } from "../types.ts";

/** The most useful next step. The app cannot see LinkedIn replies, so the user marks them. */
export function getNextStep({ status, channel }: Pick<Contact, "status" | "channel">) {
  if (status === "agreed") return "Prep Notes";
  if (status === "declined") return "Archive";
  return channel === "linkedin" ? "Mark as Replied" : "Reply";
}
