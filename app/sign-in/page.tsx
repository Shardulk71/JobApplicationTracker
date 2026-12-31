import Alert from "@mui/material/Alert";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { signInWithGoogle } from "@/app/auth/actions";
import { BrandLink } from "@/components/layout/BrandLink/BrandLink";
import { IconText } from "@/components/ui/labels/IconText/IconText";
import { ExampleJobCard } from "@/features/auth/ExampleJobCard/ExampleJobCard";
import { GoogleSignInButton } from "@/features/auth/GoogleSignInButton/GoogleSignInButton";
import { getUser } from "@/lib/server/auth";
import { APP_NAME } from "@/lib/site";
import { FEATURES, PRIVACY_NOTES } from "./content";
import { getSignInErrorMessage } from "./errors";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Sign In" };

type SignInPageProps = {
  searchParams: Promise<{ error?: string | string[] }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  if (await getUser()) redirect("/");

  const errorMessage = getSignInErrorMessage((await searchParams).error);

  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <BrandLink />
        <Typography variant="overline" color="textSecondary">
          Job Search &amp; Outreach CRM
        </Typography>
      </header>

      <main className={styles.main}>
        <div className={styles.intro}>
          <div className={styles.headline}>
            <Typography variant="h1" className={styles.title}>
              Track every application and coffee chat in one place
            </Typography>
            <Typography color="textSecondary">
              Turn job posts into structured cards, see your resume match, follow application stages
              from Gmail, and keep outreach scoped to each role.
            </Typography>
          </div>

          <ExampleJobCard />

          <div className={styles.features}>
            {FEATURES.map(({ text, ...item }) => (
              <IconText key={item.title} {...item}>
                {text}
              </IconText>
            ))}
          </div>
        </div>

        <Card component="section" aria-labelledby="sign-in-title" className={styles.signInCard}>
          <div className={styles.signInHeading}>
            <Typography id="sign-in-title" variant="h2">
              Sign in to {APP_NAME}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              New here? Continuing with Google creates your workspace automatically.
            </Typography>
          </div>

          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          <form action={signInWithGoogle}>
            <GoogleSignInButton />
          </form>

          <div className={styles.privacy}>
            {PRIVACY_NOTES.map(({ text, ...item }) => (
              <IconText key={item.title} size="small" {...item}>
                {text}
              </IconText>
            ))}
          </div>

          <Typography variant="body2" color="textSecondary" align="center">
            Protected by Google OAuth 2.0 · Read-only Gmail scopes optional
          </Typography>
        </Card>
      </main>

      <Typography component="footer" variant="body2" color="textSecondary" className={styles.bar}>
        <span>{APP_NAME} · Daylight Slate</span>
        <span>No passwords stored · Job-scoped outreach</span>
      </Typography>
    </div>
  );
}
