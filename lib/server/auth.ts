import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/server/supabase";

export type User = { id: string; email: string | null; name: string | null };

/** Reads the signed-in user from a verified session token. */
export const getUser = cache(async (): Promise<User | null> => {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data } = await supabase.auth.getClaims();
  if (!data) return null;

  const { sub, email, user_metadata } = data.claims;
  const name = user_metadata?.full_name;
  return {
    id: sub,
    email: email ?? null,
    name: typeof name === "string" && name.trim() ? name.trim() : null,
  };
});

/** Call this in every private page. Do not rely on proxy.ts alone. */
export async function requireUser(): Promise<User> {
  return (await getUser()) ?? redirect("/sign-in");
}
