const MESSAGES = {
  cancelled: "Sign-in was cancelled. Try again when you are ready.",
  failed: "Google sign-in did not finish. Please try again.",
  setup: "Google sign-in is not set up yet. Add the Supabase values to .env and restart the app.",
};

export type SignInError = keyof typeof MESSAGES;

export function getSignInErrorPath(error: SignInError) {
  return `/sign-in?error=${error}`;
}

/** Ignores unknown codes, so a link cannot put its own text on the page. */
export function getSignInErrorMessage(code: unknown) {
  return typeof code === "string" && Object.hasOwn(MESSAGES, code) ? MESSAGES[code as SignInError] : null;
}
