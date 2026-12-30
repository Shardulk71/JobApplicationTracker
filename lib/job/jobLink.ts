/** Matches the limit on source_url in the database. */
const MAX_LINK_LENGTH = 2000;

const LINK_ERROR = "Enter a web address, such as company.com/jobs, or leave this empty";

/**
 * Reads the optional link to a job post. Only web addresses are accepted, because the app shows it
 * as a link and other kinds, such as "javascript:", can run code when clicked.
 */
export function parseJobLink(value: unknown): { url: string | null } | { error: string } {
  if (typeof value !== "string") return { error: LINK_ERROR };
  const text = value.trim();
  if (!text) return { url: null };

  // People often copy an address without its "https://".
  const address = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  if (/\s/.test(text) || !URL.canParse(address)) return { error: LINK_ERROR };
  const url = new URL(address);
  // A name before "@" can hide which site a link really opens.
  if (!url.hostname.includes(".") || url.username || url.password) return { error: LINK_ERROR };
  if (url.href.length > MAX_LINK_LENGTH) return { error: "This link is too long. Try a shorter one" };
  return { url: url.href };
}
