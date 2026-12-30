"use server";

import { redirect } from "next/navigation";
import { getSignInErrorPath } from "@/app/sign-in/errors";
import { getSiteUrl } from "@/lib/server/env";
import { createClient } from "@/lib/server/supabase";

export async function signInWithGoogle() {
  const supabase = await createClient();
  if (!supabase) redirect(getSignInErrorPath("setup"));

  // Basic profile only. Gmail access is a separate step, asked for later.
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${getSiteUrl()}/auth/callback`,
      queryParams: { prompt: "select_account" },
    },
  });
  if (error || !data.url) redirect(getSignInErrorPath("failed"));
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  // "local" signs out this browser only, not the user's other devices.
  await supabase?.auth.signOut({ scope: "local" });
  redirect("/sign-in");
}
