import type { Tone } from "@/theme/tone";

export type FlyingWord = {
  text: string;
  tone: Tone;
  /** The part of the card it lands on: an element with this data-landing. */
  landsOn: string;
  /** When it takes off, from 0 to 1 in the story. */
  leaves: number;
};

/** A made-up job post. The words in objects fly to the job card. */
export const SAMPLE_POST: (string | FlyingWord)[] = [
  "We’re a fast-moving team with a passion for snacks. Fernway is hiring a ",
  { text: "Product Manager", tone: "primary", landsOn: "title", leaves: 0.3 },
  " to join us in ",
  { text: "Toronto", tone: "primary", landsOn: "place", leaves: 0.33 },
  ". You will ",
  { text: "run customer interviews", tone: "violet", landsOn: "interviews", leaves: 0.42 },
  " and turn them into a roadmap everyone can follow. You bring ",
  { text: "3+ years in product", tone: "violet", landsOn: "years", leaves: 0.39 },
  ", comfort with ",
  { text: "SQL", tone: "tertiary", landsOn: "sql", leaves: 0.36 },
  " and ",
  { text: "Figma", tone: "tertiary", landsOn: "figma", leaves: 0.48 },
  ", and ideally some ",
  { text: "A/B testing", tone: "tertiary", landsOn: "testing", leaves: 0.45 },
  ". We offer a dog-friendly office and unlimited sparkling water.",
];

export const FLYING_WORDS = SAMPLE_POST.filter((part) => typeof part !== "string");

/** How long a word is in the air. */
export const FLIGHT = 0.14;
