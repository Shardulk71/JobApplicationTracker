import { REVIEW_FIELDS, type ReviewDetails } from "../job/review.ts";
import type { PostTextLine, PostTextPart } from "../types.ts";
import { isSameText } from "../utils/text.ts";
import { getWordsPattern } from "../utils/textSearch.ts";

/** Splits the post into lines and marks where each detail was first found. */
export function getPostLines(post: string, details: ReviewDetails): PostTextLine[] {
  let toMark = REVIEW_FIELDS.map((field) => details[field]).filter(Boolean);
  const lines = post.split("\n").map((line) => line.trim()).filter(Boolean);

  return lines.map((line) => {
    let parts: PostTextPart[] = [line];
    for (const value of toMark) {
      const marked = markFirst(parts, value);
      if (!marked) continue;
      parts = marked;
      toMark = toMark.filter((other) => other !== value);
    }
    const isTitle = isSameText(line, details.title);
    const isHeading = line.length <= 60 && line.endsWith(":");
    return { style: isTitle ? "title" : isHeading ? "heading" : "body", parts };
  });
}

/** Marks the first match that is not already inside another mark. Returns null when there is none. */
function markFirst(parts: PostTextPart[], value: string): PostTextPart[] | null {
  const pattern = getWordsPattern(value);
  for (const [index, part] of parts.entries()) {
    const match = typeof part === "string" ? part.match(pattern) : null;
    if (typeof part !== "string" || !match) continue;
    const start = match.index ?? 0;
    const split: PostTextPart[] = [
      part.slice(0, start),
      { text: match[0], mark: "found" },
      part.slice(start + match[0].length),
    ];
    return [...parts.slice(0, index), ...split.filter((piece) => piece !== ""), ...parts.slice(index + 1)];
  }
  return null;
}
