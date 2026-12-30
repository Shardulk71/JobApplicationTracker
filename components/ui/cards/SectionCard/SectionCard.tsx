import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { useId, type ReactNode } from "react";
import styles from "./SectionCard.module.css";

const TITLE_VARIANTS = { heading: "h3", compact: "h4", label: "overline" } as const;

type SectionCardProps = {
  title: string;
  /** "compact" is a smaller card. "label" shows the title in small uppercase type. */
  titleStyle?: keyof typeof TITLE_VARIANTS;
  /** Small label above the title. */
  eyebrow?: string;
  titleIcon?: ReactNode;
  /** Shown beside the title. */
  subtitle?: ReactNode;
  /** Shown at the right of the header, such as a count or filter. */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** A titled card. The title also names the section for screen readers. */
export function SectionCard({
  title,
  titleStyle = "heading",
  eyebrow,
  titleIcon,
  subtitle,
  aside,
  className,
  children,
}: SectionCardProps) {
  const titleId = useId();

  return (
    <Card
      component="section"
      aria-labelledby={titleId}
      className={clsx(styles.sectionCard, titleStyle === "compact" && styles.compact, className)}
    >
      <div className={styles.header}>
        <div>
          {eyebrow && (
            <Typography variant="overline" component="p" color="textSecondary">
              {eyebrow}
            </Typography>
          )}
          <div className={styles.titleRow}>
            {titleIcon}
            <Typography
              id={titleId}
              variant={TITLE_VARIANTS[titleStyle]}
              component="h2"
              className={clsx(titleStyle === "label" && styles.labelTitle)}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" component="span" color="textSecondary">
                {subtitle}
              </Typography>
            )}
          </div>
        </div>
        {aside}
      </div>
      {children}
    </Card>
  );
}
