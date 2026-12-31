import { BrandLink } from "@/components/layout/BrandLink/BrandLink";
import { JoinButton } from "../JoinButton/JoinButton";
import styles from "./LandingHeader.module.css";

const LINKS = [
  { href: "#jobs", label: "Jobs" },
  { href: "#email", label: "Email Updates" },
  { href: "#people", label: "People" },
  { href: "#privacy", label: "Privacy" },
];

export function LandingHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        {/* Already on the landing page, so go back to its top. */}
        <BrandLink href="#top" className={styles.brand} />
        <nav aria-label="On this page" className={styles.nav}>
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href} className={styles.link}>
              {label}
            </a>
          ))}
        </nav>
        <JoinButton size="medium" />
      </div>
    </header>
  );
}
