import { listOf } from "../ai/aiAnswer.ts";
import { findInText } from "../utils/textSearch.ts";
import { getPostForAi, MAX_POST_LENGTH } from "./jobPost.ts";
import { findClutter } from "./postClutter.ts";
import { BULLET_START, HEADING_MARK, isContinued } from "./postFormat.ts";

/**
 * The AI sorts the lines of a job post into headings, lists, paragraphs and clutter. It answers with line numbers only,
 * so the wording the user reads always comes from the saved post.
 */

const LINE_LABELS = ["heading", "list", "paragraph", "clutter"] as const;
export type LineLabel = (typeof LINE_LABELS)[number];

/** One label for each line of the saved post, and null for blank lines. */
export type PostLayout = (LineLabel | null)[];

/** With more lines than this left out, the answer is not trusted. */
const MIN_COVERED = 0.9;
/** Longer lines are never headings. */
const MAX_HEADING_LENGTH = 120;
const PAY = /[$€£]\s?\d|\b(?:salary|compensation|pay (?:range|rate)|per (?:hour|year))\b/i;

export const NUMBERED_LINES = `Each line of the job post starts with its number in brackets, such as "[12]". The numbers are not part of the post, so never copy them into a text.`;

export const LAYOUT_RULES = `Layout: sort every line of the post, from first to last, so it can be shown neatly. Join neighbouring lines of the same kind into one range, given as the numbers of its first and last line.
- heading: the title of a section
- list: an item in a list of duties, requirements, benefits or similar, even when its bullet was lost
- paragraph: other text from the employer
- clutter: text that is not part of the employer's description. This means buttons, menus, counters, adverts, other jobs, suggested people and insights from the job site, and lines that hold only reference details, such as job type, work model, reference code, posting date or office locations
Never mark as clutter anything about the work, the company, requirements, pay, benefits, deadlines, how to apply or equal opportunity. When unsure, it is not clutter.`;

export const LAYOUT_FIELD = listOf({
  from: { type: "integer" },
  to: { type: "integer" },
  kind: { type: "string", enum: LINE_LABELS },
});

/** The copy of a post the AI may read, with the number of each line in the saved post. */
export function getNumberedPost(post: string): string {
  return getPostForAi(post)
    .split("\n")
    .flatMap((line, index) => (line.trim() ? [`[${index + 1}] ${line.trim()}`] : []))
    .join("\n");
}

/**
 * Returns null when the answer cannot be used. Lines about pay, or that contain something in `mustShow`
 * such as a skill the job asks for, are never hidden.
 */
export function checkLayout(ranges: unknown, post: string, mustShow: string[]): PostLayout | null {
  if (!Array.isArray(ranges)) return null;
  const lines = post.split("\n");
  const sent = getPostForAi(post).split("\n");
  // Suggested people are never sent, so the AI cannot sort them.
  const layout: PostLayout = lines.map((line, index) => (line.trim() && !sent[index]?.trim() ? "clutter" : null));

  for (const range of ranges) {
    const { from, to, kind } = (range ?? {}) as Record<string, unknown>;
    if (!Number.isInteger(from) || !Number.isInteger(to) || !LINE_LABELS.includes(kind as LineLabel)) continue;
    const last = Math.min(to as number, lines.length);
    for (let index = Math.max(from as number, 1) - 1; index < last; index++) {
      if (lines[index].trim()) layout[index] ??= kind as LineLabel;
    }
  }

  const filled = lines.filter((line) => line.trim()).length;
  if (layout.filter(Boolean).length < filled * MIN_COVERED) return null;

  const checked = layout.map((label, index) => {
    const line = lines[index];
    if (label === "heading" && line.length > MAX_HEADING_LENGTH) return "paragraph";
    const isNeeded = label === "clutter" && sent[index]?.trim() && (PAY.test(line) || mustShow.some((text) => findInText(line, text) !== null));
    return isNeeded ? "paragraph" : label;
  });
  // A post that is all headings and clutter was not understood.
  return checked.some((label) => label === "list" || label === "paragraph") ? checked : null;
}

/**
 * The post to save: without its clutter, with "## " before headings and "- " before list items, which `formatPost` reads.
 * Without a usable layout only the known clutter goes.
 */
export function applyLayout(post: string, layout: PostLayout | null): string {
  const lines = post.split("\n").map((line) => line.trim());
  const isKnownClutter = findClutter(lines);
  const result: string[] = [];
  let isInBullet = false;
  for (const [index, line] of lines.entries()) {
    const label = layout?.[index];
    const previous = lines[index - 1] ?? "";
    if (label === "clutter" || isKnownClutter[index]) continue;
    const hasBullet = BULLET_START.test(line);
    // A bullet copied from a PDF can be broken over several lines.
    if (label === "list" && isInBullet && !hasBullet && isContinued(previous, line)) {
      result[result.length - 1] += ` ${line}`;
      continue;
    }
    isInBullet = label === "list" && hasBullet;
    if (label === "heading") result.push(`${HEADING_MARK}${line.replace(/^#{1,6}\s+/, "").replace(BULLET_START, "")}`);
    else if (label === "list") result.push(`- ${line.replace(BULLET_START, "")}`);
    else result.push(line);
  }
  const marked = result.join("\n").trim();
  // A post that seems to be all clutter is kept as it is.
  return marked && marked.length <= MAX_POST_LENGTH ? marked : post;
}
