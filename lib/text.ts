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
