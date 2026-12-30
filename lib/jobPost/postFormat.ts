import { isSameText } from "../utils/text.ts";
import { BULLETS } from "../utils/textSearch.ts";

/** Turns the saved text of a job post into headings, paragraphs and lists, from the marks that `applyLayout` added. */

export type PostBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export const HEADING_MARK = "## ";

export const BULLET_START = new RegExp(`^(?:[${BULLETS}]\\s+|[•●▪■◦○\uF0B7\uF0A7]|\\d{1,2}[.)]\\s+)`, "u");

/** The page header already shows the title and company, so they are left out at the top of the post. */
const MAX_TITLE_LINES = 4;

export function formatPost(post: string, { title, company }: { title: string; company: string }): PostBlock[] {
  const blocks: PostBlock[] = [];
  const lines = post.split("\n").map((line) => line.trim()).filter(Boolean);

  for (const [index, line] of lines.entries()) {
    const isHeading = line.startsWith(HEADING_MARK);
    const text = isHeading ? line.slice(HEADING_MARK.length) : line;
    if (index < MAX_TITLE_LINES && (isSameText(text, title) || isSameText(text, company))) continue;

    const last = blocks.at(-1);
    if (isHeading) blocks.push({ type: "heading", text });
    else if (!BULLET_START.test(line)) blocks.push({ type: "paragraph", text });
    else if (last?.type === "list") last.items.push(line.replace(BULLET_START, ""));
    else blocks.push({ type: "list", items: [line.replace(BULLET_START, "")] });
  }
  return blocks;
}

/** True when a sentence was broken over two lines, as happens with text copied from a PDF. */
export function isContinued(previous: string, line: string) {
  return /^\p{Ll}/u.test(line) && !/[.!?:;]$/.test(previous);
}
