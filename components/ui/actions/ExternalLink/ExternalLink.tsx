import Link from "@mui/material/Link";
import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./ExternalLink.module.css";

type ExternalLinkProps = {
  href: string;
  label: string;
  /** Read aloud instead of a label too short to make sense alone. Include the label's words in it. */
  description?: string;
  /** Such as the website's logo. */
  icon?: ReactNode;
  className?: string;
};

/** Opens another website in a new tab, without telling it which page the user came from. */
export function ExternalLink({ href, label, description = label, icon, className }: ExternalLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      underline="hover"
      aria-label={`${description} (opens in a new tab)`}
      className={clsx(styles.externalLink, className)}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {label} ↗
    </Link>
  );
}
