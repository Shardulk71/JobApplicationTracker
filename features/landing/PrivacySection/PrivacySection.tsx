import clsx from "clsx";
import type { CSSProperties } from "react";
import { DocumentIcon, MailLockIcon, SendIcon } from "@/components/ui/icons/icons";
import landing from "../landing.module.css";
import styles from "./PrivacySection.module.css";

/** Every one of these is a rule in CLAUDE.md. Change them together. */
const PROMISES = [
  {
    Icon: DocumentIcon,
    title: "We never keep your resume",
    text: "With your OK, an outside AI service reads it once. Only a list of your skills and experience stays.",
  },
  {
    Icon: MailLockIcon,
    title: "Email is your choice",
    text: "Signing in doesn’t open your inbox. Connecting Gmail will be a separate step.",
  },
  {
    Icon: SendIcon,
    title: "You send every message",
    text: "We never write to anyone for you, or log in to your LinkedIn.",
  },
];

export function PrivacySection() {
  return (
    <section id="privacy" className={styles.section}>
      <div className={landing.wrap}>
        <div className={clsx(landing.rise, styles.panel)}>
          <h2 className={styles.title}>You stay in charge.</h2>
          <ul className={styles.promises}>
            {PROMISES.map(({ Icon, title, text }, index) => (
              <li key={title}>
                <Icon className={styles.icon} style={{ "--delay": `${index * 0.5}s` } as CSSProperties} />
                <h3 className={styles.promiseTitle}>{title}</h3>
                <p className={styles.promiseText}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
