import Link from "@mui/material/Link";
import clsx from "clsx";
import styles from "./ExternalLink.module.css";

type ExternalLinkProps = {
  href: string;
  label: string;
  className?: string;
};

/** Opens another website in a new tab, without telling it which page the user came from. */
export function ExternalLink({ href, label, className }: ExternalLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      underline="hover"
      aria-label={`${label} (opens in a new tab)`}
      className={clsx(styles.externalLink, className)}
    >
      {label} ↗
    </Link>
  );
}
