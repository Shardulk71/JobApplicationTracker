import "server-only";
import { getGeminiKey } from "@/lib/server/env";

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions";

/**
 * Tried in order. The free plan is often busy, so the best model gets one chance,
 * then a lighter one that is usually available gets two chances.
 */
const ATTEMPTS = [
  { model: "gemini-3.8-flash", timeout: 20_000, pause: 0 },
  { model: "gemini-3.5-flash-lite", timeout: 30_000, pause: 0 },
  { model: "gemini-3.5-flash-lite", timeout: 30_000, pause: 2_000 },
];

/** Enough for a long job post, where the answer covers every group of lines. An answer that is cut off cannot be used. */
const MAX_OUTPUT_TOKENS = 20_000;

type Question = { instructions: string; input: string; schema: object };

type Interaction = {
  status: string;
  steps?: { type: string; content?: { type: string; text?: string }[] }[];
};

/**
 * Returns the answer as JSON text, or null when no model could answer.
 * On the free plan Google may use the input to improve its products and people may read it,
 * so remove contact details first. Never log the input or the answer.
 */
export async function askGemini(question: Question): Promise<string | null> {
  const key = getGeminiKey();
  for (const { model, timeout, pause } of ATTEMPTS) {
    try {
      if (pause > 0) await new Promise((resolve) => setTimeout(resolve, pause));
      const answer = await askModel(model, timeout, key, question);
      if (answer) return answer;
    } catch (error) {
      console.error(`${model} failed: ${error instanceof Error ? error.name : "unknown error"}`);
    }
  }
  return null;
}

async function askModel(model: string, timeout: number, key: string, { instructions, input, schema }: Question) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      model,
      system_instruction: instructions,
      input,
      response_format: { type: "text", mime_type: "application/json", schema },
      generation_config: { thinking_level: "low", max_output_tokens: MAX_OUTPUT_TOKENS },
      // Google keeps a copy of each request unless this is off.
      store: false,
    }),
    signal: AbortSignal.timeout(timeout),
  });
  if (!response.ok) {
    console.error(`${model} answered with status ${response.status}`);
    return null;
  }

  const { status, steps = [] } = (await response.json()) as Interaction;
  if (status !== "completed") {
    console.error(`${model} stopped early: ${status}`);
    return null;
  }
  const output = steps.findLast((step) => step.type === "model_output");
  return output?.content?.map((part) => part.text ?? "").join("") || null;
}
