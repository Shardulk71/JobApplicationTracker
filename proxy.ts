import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getAuthCookieOptions, getSupabaseEnv } from "@/lib/server/env";

const LANDING_PATH = "/welcome";
const PUBLIC_PATHS = [LANDING_PATH, "/sign-in", "/auth/callback"];

/**
 * Keeps the session fresh. Signed-out visitors see the landing page at "/", and are sent to the sign-in page
 * from every other private page.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  let signedIn = false;

  const env = getSupabaseEnv();
  if (env) {
    const supabase = createServerClient(env.url, env.key, {
      cookieOptions: getAuthCookieOptions(),
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet, headers) {
          for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
          for (const [key, value] of Object.entries(headers)) {
            response.headers.set(key, value);
          }
        },
      },
    });
    const { data } = await supabase.auth.getClaims();
    signedIn = Boolean(data);
  }

  if (!signedIn && !PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
    const signedOutResponse =
      request.nextUrl.pathname === "/"
        ? NextResponse.rewrite(new URL(LANDING_PATH, request.url), { request })
        : NextResponse.redirect(new URL("/sign-in", request.url));
    // Keep any cookie changes, such as clearing an expired session.
    for (const cookie of response.cookies.getAll()) signedOutResponse.cookies.set(cookie);
    // "/" is a different page once they sign in, so it must not be saved.
    signedOutResponse.headers.set("Cache-Control", "private, no-store");
    return signedOutResponse;
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
