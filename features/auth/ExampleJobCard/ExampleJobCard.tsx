import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { MatchRing } from "@/components/ui/charts/MatchRing/MatchRing";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import { CompactSkillTag } from "@/features/jobs/SkillTag/SkillTag";
import { getInitials } from "@/lib/utils/text";
import { EXAMPLE_JOB } from "./exampleJob";
import styles from "./ExampleJobCard.module.css";

/** Shows visitors what a job looks like in the app, using made-up data. */
export function ExampleJobCard({ className }: { className?: string }) {
  const { status, title, details, match, topSkills, contact } = EXAMPLE_JOB;

  return (
    <Card component="section" aria-label="Example job" className={clsx(styles.exampleJobCard, className)}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <StatusLabel tone={status.tone}>{status.label}</StatusLabel>
          <Typography variant="h2">{title}</Typography>
          <Typography variant="body2" color="textSecondary">
            {details}
          </Typography>
        </div>
        <MatchRing value={match} size="large" />
      </div>

      <ul className={styles.skills}>
        {topSkills.map((skill) => (
          <li key={skill.name}>
            <CompactSkillTag skill={skill} />
          </li>
        ))}
      </ul>

      <Divider />

      <div className={styles.contact}>
        <ToneAvatar tone={contact.status.tone}>{getInitials(contact.name)}</ToneAvatar>
        <div className={styles.contactText}>
          <Typography variant="subtitle1" component="p">
            {contact.name}{" "}
            <Typography variant="body2" component="span" color="textSecondary">
              · {contact.scope}
            </Typography>
          </Typography>
          <Typography variant="body2" data-tone={contact.status.tone} className={styles.summary}>
            {contact.summary}
          </Typography>
        </div>
        <span className={styles.source}>{contact.source}</span>
      </div>
    </Card>
  );
}
