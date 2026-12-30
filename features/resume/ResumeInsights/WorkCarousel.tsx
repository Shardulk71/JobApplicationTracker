import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { RemoveButton } from "@/components/ui/actions/RemoveButton/RemoveButton";
import { Carousel } from "@/components/ui/cards/Carousel/Carousel";
import type { ResumeInsight } from "@/lib/resume/resumeReading";
import styles from "./WorkCarousel.module.css";

type WorkCarouselProps = {
  heading: ReactNode;
  label: string;
  insights: ResumeInsight[];
  onRemove: (insight: ResumeInsight) => void;
};

/** What the person did, each with a short title and the words from the resume. */
export function WorkCarousel({ heading, label, insights, onRemove }: WorkCarouselProps) {
  return (
    <Carousel heading={heading} label={label}>
      {insights.map((insight) => (
        <li key={`${insight.name} ${insight.proof}`} className={styles.work}>
          <div className={styles.text}>
            <Typography variant="subtitle1" component="p">
              {insight.name}
            </Typography>
            {/* The same when our code, not the AI, found a short bullet point. */}
            {insight.proof !== insight.name && (
              <Typography variant="body2" color="textSecondary">
                {insight.proof}
              </Typography>
            )}
          </div>
          <RemoveButton name={insight.name} onClick={() => onRemove(insight)} />
        </li>
      ))}
    </Carousel>
  );
}
