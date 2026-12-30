import "server-only";
import { getExaKey } from "@/lib/server/env";

const TIMEOUT = 15_000;

/** Searches the web with Exa. Returns null when it is not set up or did not answer. */
export async function searchExa(search: object): Promise<unknown> {
  const key = getExaKey();
  if (!key) {
    console.error("Exa is not set up: EXA_API_KEY is missing");
    return null;
  }
  try {
    const response = await fetch("https://api.exa.ai/search", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": key },
      body: JSON.stringify(search),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (response.ok) return await response.json();
    console.error(`Exa answered with status ${response.status}`);
  } catch (error) {
    console.error(`Exa failed: ${error instanceof Error ? error.name : "unknown error"}`);
  }
  return null;
}
