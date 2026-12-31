import clsx from "clsx";
import Link from "next/link";
import { Brand } from "../Brand/Brand";
import styles from "./BrandLink.module.css";

type BrandLinkProps = {
  /** Leads to "/" unless set: Home when signed in, the landing page when not. */
  href?: string;
  className?: string;
};

export function BrandLink({ href = "/", className }: BrandLinkProps) {
  return (
    <Link href={href} className={clsx(styles.brandLink, className)}>
      <Brand />
    </Link>
  );
}
