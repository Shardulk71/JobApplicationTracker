import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { signOut } from "@/app/auth/actions";
import { Brand } from "@/components/Brand/Brand";
import { requireUser } from "@/lib/auth";
import styles from "./page.module.css";

export default async function HomePage() {
  const user = await requireUser();
  const firstName = user.name?.split(/\s+/)[0];

  return (
    <>
      <AppBar position="sticky" color="inherit" elevation={0} className={styles.header}>
        <div className={styles.headerContent}>
          <Brand />
          <form action={signOut}>
            <Button type="submit" variant="outlined" size="small">
              Sign Out
            </Button>
          </form>
        </div>
      </AppBar>

      <main className={styles.main}>
        <Typography variant="h1">{firstName ? `Welcome, ${firstName}` : "Welcome"}</Typography>
        <Typography color="textSecondary">
          {user.email ? `You are signed in as ${user.email}.` : "You are signed in."} Job tracking is coming next.
        </Typography>
      </main>
    </>
  );
}
