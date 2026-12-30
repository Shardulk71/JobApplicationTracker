/** "Akib Rahman" becomes "AR". Uses at most the first and last names. */
export function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return picked.map((word) => Array.from(word)[0].toUpperCase()).join("");
}

/** pluralize(1, "job") is "1 job"; pluralize(2, "job") is "2 jobs". */
export function pluralize(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

/** "14m ago", "2h ago" or "3d ago", then a date such as "Dec 3, 2026" after a week. */
export function formatTimeAgo(date: Date, now: Date) {
  const minutes = Math.floor((now.getTime() - date.getTime()) / 60_000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 24 * 60) return `${Math.floor(minutes / 60)}h ago`;
  if (minutes < 7 * 24 * 60) return `${Math.floor(minutes / (24 * 60))}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/** "Akib Rahman" becomes "Akib". */
export function getFirstName(name: string) {
  return name.trim().split(/\s+/)[0];
}

/** Joins the parts that have text, so a blank one leaves no stray separator. */
export function joinParts(parts: (string | false | null | undefined)[], separator = " · ") {
  return parts.filter(Boolean).join(separator);
}

/** Ignores case and outer spaces. */
export function isSameText(first: string, second: string) {
  return first.trim().toLowerCase() === second.trim().toLowerCase();
}

export function getTimeGreeting(date: Date) {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  return hour < 18 ? "Good afternoon" : "Good evening";
}

/** Cuts long text after a whole word and adds "…". */
export function shorten(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : maxLength).replace(/[\s,;:.–-]+$/, "")}…`;
}

/** "Dec 22", with the year added when it is not this year. */
export function formatDay(date: Date, now: Date) {
  const year = date.getFullYear() === now.getFullYear() ? undefined : "numeric";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year });
}

/** "Montréal" becomes "montreal", so both spellings match. */
export function foldAccents(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
