"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./MainNav.module.css";

export type NavItem = {
  href: string;
  label: string;
  count?: number;
};

type MainNavProps = {
  items: NavItem[];
  className?: string;
};

export function MainNav({ items, className }: MainNavProps) {
  const pathname = usePathname();

  // A section stays selected on its inner pages, such as /jobs/123.
  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <nav aria-label="Main" className={clsx(styles.mainNav, className)}>
      {items.map(({ href, label, count }) => (
        <Link
          key={href}
          href={href}
          aria-current={isCurrent(href) ? "page" : undefined}
          className={clsx(styles.link, isCurrent(href) && styles.current)}
        >
          {label}
          {count !== undefined && <span className={styles.count}>{count}</span>}
        </Link>
      ))}
    </nav>
  );
}
