"use client";

import Button from "@mui/material/Button";
import clsx from "clsx";
import { useFormStatus } from "react-dom";
import { GoogleIcon } from "@/components/ui/icons/icons";
import styles from "./GoogleSignInButton.module.css";

/** Must be placed inside a form whose action starts the Google sign-in. */
export function GoogleSignInButton({ className }: { className?: string }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="contained"
      fullWidth
      loading={pending}
      loadingPosition="start"
      startIcon={
        <span className={styles.logo}>
          <GoogleIcon className={styles.logoIcon} />
        </span>
      }
      className={clsx(styles.googleSignInButton, className)}
    >
      {pending ? "Opening Google…" : "Continue with Google"}
    </Button>
  );
}
