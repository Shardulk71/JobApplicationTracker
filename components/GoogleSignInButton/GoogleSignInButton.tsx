"use client";

import Button from "@mui/material/Button";
import { useFormStatus } from "react-dom";
import { GoogleIcon } from "@/components/icons/icons";
import styles from "./GoogleSignInButton.module.css";

/** Must be placed inside a form whose action starts the Google sign-in. */
export function GoogleSignInButton() {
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
      className={styles.root}
    >
      {pending ? "Opening Google…" : "Continue with Google"}
    </Button>
  );
}
