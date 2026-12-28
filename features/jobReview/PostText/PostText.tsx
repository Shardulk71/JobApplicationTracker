import Typography from "@mui/material/Typography";
import { SectionCard } from "@/components/ui/SectionCard/SectionCard";
import type { PostTextLine } from "@/lib/types";
import styles from "./PostText.module.css";

const LINE_TAGS = { title: "h3", heading: "h4", body: "p" } as const satisfies Record<PostTextLine["style"], string>;

/** The job post, to compare with the details. */
export function PostText({ lines }: { lines: PostTextLine[] | null }) {
  return (
    <SectionCard
      title="Job Post"
      titleStyle="compact"
      className={styles.postText}
    >
      {lines ? (
        <div className={styles.text}>
          {lines.map(({ style, parts }, lineIndex) => {
            const Line = LINE_TAGS[style];
            return (
              <Line key={lineIndex} className={styles[style]}>
                {parts.map((part, partIndex) =>
                  typeof part === "string" ? (
                    part
                  ) : (
                    <mark
                      key={partIndex}
                      data-tone={part.mark === "check" ? "secondary" : "tertiary"}
                      title={part.mark === "check" ? "Check this" : undefined}
                      className={styles.highlight}
                    >
                      {part.text}
                    </mark>
                  ),
                )}
              </Line>
            );
          })}
        </div>
      ) : (
        <Typography>No text is available for this job.</Typography>
      )}
      {lines && (
        <Typography variant="body2" color="textSecondary">
          Outlined words filled in the details. Terracotta means check it.
        </Typography>
      )}
    </SectionCard>
  );
}
