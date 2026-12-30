import { parseJobLink } from "../job/jobLink.ts";
import type { Job, NewsItem } from "../types.ts";
import { formatDay, isSameText } from "../utils/text.ts";
import { getWordsPattern } from "../utils/textSearch.ts";

/** What we ask the news search, and how its results are checked. Only the company name is sent. */

const MAX_NEWS = 3;
const MAX_AGE_DAYS = 180;
const MAX_HEADLINE_LENGTH = 200;
const DAY = 24 * 60 * 60 * 1000;

/** News as it is saved. The date is kept in full, so it can be shown in any style. */
export type SavedNews = { headline: string; url: string; source: string; publishedAt: string };

/** A place after one of these is part of the name, as in "Bank of Montreal". */
const PLACE_BELONGS = /^(?:of|de|du|des|the|at|in|for)$/;

type Employer = Pick<Job, "company" | "location">;

/** Without "Inc." or the office's city, because headlines say "Ubisoft", not "Ubisoft Montréal". */
export function getNewsName({ company, location }: Employer): string {
  const places = foldAccents(location).split(/[^\p{L}]+/u).filter((word) => word.length > 2);
  const words = company.trim().split(/\s+/);
  while (words.length > 1) {
    const last = foldAccents(words[words.length - 1]).replace(/[.,()]/g, "");
    const isPlace = places.includes(last) && !PLACE_BELONGS.test(foldAccents(words[words.length - 2]));
    if (!isPlace && !/^(?:inc|ltd|llc|corp|co|limited|corporation)$/.test(last)) break;
    words.pop();
  }
  return words.join(" ").replace(/[,]+$/, "");
}

export function getGoogleNewsUrl(employer: Employer) {
  return `https://news.google.com/search?q=${encodeURIComponent(`"${getNewsName(employer)}"`)}`;
}

export function getNewsSearch(employer: Employer, now: Date) {
  return {
    query: `${getNewsName(employer)} company news`,
    type: "lite",
    category: "news",
    numResults: 10,
    startPublishedDate: new Date(now.getTime() - MAX_AGE_DAYS * DAY).toISOString(),
    // The app never reads LinkedIn.
    excludeDomains: ["linkedin.com"],
    moderation: true,
  };
}

/**
 * Keeps recent results that name the company in the headline, newest first.
 * Returns null when the answer is not in the format we expect.
 */
export function parseNews(answer: unknown, employer: Employer, now: Date): SavedNews[] | null {
  const results = (answer as { results?: unknown } | null)?.results;
  if (!Array.isArray(results)) return null;
  const name = getWordsPattern(foldAccents(getNewsName(employer)));

  const found: SavedNews[] = [];
  for (const result of results) {
    const { title, url, publishedDate } = (result ?? {}) as Record<string, unknown>;
    if (typeof title !== "string" || typeof url !== "string" || typeof publishedDate !== "string") continue;
    const link = parseJobLink(url);
    const age = now.getTime() - Date.parse(publishedDate);
    // Written so that an unreadable date fails too. A day of leeway covers time zones.
    const isRecent = age >= -DAY && age <= MAX_AGE_DAYS * DAY;
    if (!("url" in link) || !link.url || !isRecent) continue;
    const source = new URL(link.url).hostname.replace(/^www\./, "");
    const headline = removeSiteName(title.replace(/\s+/g, " ").trim(), source);
    if (headline.length > MAX_HEADLINE_LENGTH) continue;
    if (!name.test(foldAccents(headline)) || found.some((item) => isSameText(item.headline, headline))) continue;
    found.push({
      headline,
      url: link.url,
      source,
      publishedAt: new Date(publishedDate).toISOString(),
    });
  }
  return found.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, MAX_NEWS);
}

export function toNewsItem({ headline, url, source, publishedAt }: SavedNews, now: Date): NewsItem {
  return { id: url, headline, url, source, date: formatDay(new Date(publishedAt), now) };
}

/** Sites often add their name to a headline, such as "… | Fintech.ca". The source is shown on its own. */
function removeSiteName(headline: string, source: string) {
  const site = source.replace(/[^\p{L}\p{N}]/gu, "");
  const isSiteName = (part: string) => {
    const name = foldAccents(part).replace(/[^\p{L}\p{N}]/gu, "");
    return name.length > 2 && site.includes(name);
  };
  const parts = headline.split(/(\s+[|–—-]\s+)/);
  if (parts.length > 2 && isSiteName(parts[parts.length - 1])) parts.splice(-2);
  if (parts.length > 2 && isSiteName(parts[0])) parts.splice(0, 2);
  return parts.join("");
}

/** "Montréal" and "Montreal" are the same place. */
function foldAccents(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
