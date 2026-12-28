import "server-only";

/** Returns null until the Supabase values are added to .env. */
export function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

export function getSiteUrl() {
  return (process.env.SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
}

/** Session cookies are used only on the server, so browser scripts cannot read them. */
export function getAuthCookieOptions() {
  return { httpOnly: true, secure: getSiteUrl().startsWith("https://") };
}
