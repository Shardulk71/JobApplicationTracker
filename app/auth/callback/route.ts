import { NextResponse, type NextRequest } from "next/server";
import { getSignInErrorPath } from "@/app/sign-in/errors";
import { getSiteUrl } from "@/lib/server/env";
import { createClient } from "@/lib/server/supabase";

/** Google sends people back here, through Supabase, after they choose an account. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const go = (path: string) => {
    const response = NextResponse.redirect(`${getSiteUrl()}${path}`);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  };

  if (params.get("error") === "access_denied") return go(getSignInErrorPath("cancelled"));

  const code = params.get("code");
  const supabase = await createClient();
  if (!code || !supabase) return go(getSignInErrorPath("failed"));

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  return go(error ? getSignInErrorPath("failed") : "/");
}
