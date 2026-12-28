"use client";

import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import Typography from "@mui/material/Typography";
import { useId, useState } from "react";
import type { JobDetails } from "@/lib/types";
import { DetailSection } from "../DetailSection/DetailSection";
import styles from "./RoleSummary.module.css";

type RoleSummaryProps = Pick<JobDetails, "summary" | "responsibilities" | "fullDescription">;

export function RoleSummary({ summary, responsibilities, fullDescription }: RoleSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const descriptionId = useId();

  return (
    <DetailSection
      title="Role Summary"
      aside={
        fullDescription && (
          <Button
            variant="text"
            size="small"
            aria-expanded={isExpanded}
            aria-controls={isExpanded ? descriptionId : undefined}
            onClick={() => setIsExpanded((current) => !current)}
          >
            {isExpanded ? "Hide full JD" : "Show full JD"}
          </Button>
        )
      }
    >
      <Typography className={styles.summary}>{summary ?? "No summary yet."}</Typography>
      {responsibilities.length > 0 && (
        <ul className={styles.responsibilities}>
          {responsibilities.map((responsibility) => (
            <li key={responsibility}>{responsibility}</li>
          ))}
        </ul>
      )}
      {fullDescription && (
        <Collapse in={isExpanded} unmountOnExit id={descriptionId}>
          <Typography className={styles.fullDescription}>{fullDescription}</Typography>
        </Collapse>
      )}
    </DetailSection>
  );
}
