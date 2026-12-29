import "server-only";

/** Returns null until the Supabase values are added to .env. */
export function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

/** Stops the app from using the owner login, which skips the privacy rules. */
export function getDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Add DATABASE_URL to .env. See .env.example.");
  if (!/^app_user(\.|$)/.test(new URL(url).username)) throw new Error("DATABASE_URL must use the app_user role.");
  return url;
}

export function getGeminiKey() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("Add GEMINI_API_KEY to .env. See .env.example.");
  return key;
}

/** Returns null until the key is added, because the app works without news. */
export function getExaKey() {
  return process.env.EXA_API_KEY || null;
}

export function getSiteUrl() {
  return (process.env.SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
}

/** Session cookies are used only on the server, so browser scripts cannot read them. */
export function getAuthCookieOptions() {
  return { httpOnly: true, secure: getSiteUrl().startsWith("https://") };
}
