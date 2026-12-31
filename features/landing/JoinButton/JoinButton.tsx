"use client";

import Button from "@mui/material/Button";
import clsx from "clsx";
import Link from "next/link";
import styles from "./JoinButton.module.css";

/** Leads to the sign-in page, which also creates new accounts. */
export function JoinButton({ size = "large" }: { size?: "medium" | "large" }) {
  return (
    <Button component={Link} href="/sign-in" variant="contained" className={clsx(styles.joinButton, styles[size])}>
      Join Now
    </Button>
  );
}
