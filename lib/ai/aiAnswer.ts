/** Shared by everything that asks the AI for a JSON answer. */

export const NULLABLE_TEXT = { type: ["string", "null"] };

/** A list where every field is required. It sets no length limit, because Gemini rejects schemas with long ones. */
export function listOf(properties: object) {
  const items = { type: "object", properties, required: Object.keys(properties), additionalProperties: false };
  return { type: "array", items };
}

/** Reads the answer without trusting it: every field still has to be checked. Returns null when it is not a JSON object. */
export function parseAnswer(answer: string): Record<string, unknown> | null {
  try {
    const data: unknown = JSON.parse(answer);
    return typeof data === "object" ? (data as Record<string, unknown> | null) : null;
  } catch {
    return null;
  }
}
