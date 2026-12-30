import type { SkillKind } from "@/lib/job/match";

type KindDetails = { label: string; noun: string; question: string };

export const KIND_DETAILS: Record<SkillKind, KindDetails> = {
  skill: { label: "Skills", noun: "Skill", question: "Do you have these?" },
  years: { label: "Experience", noun: "Experience", question: "Do you have this much?" },
  responsibility: { label: "Key Work", noun: "Responsibility", question: "Have you done this?" },
};
