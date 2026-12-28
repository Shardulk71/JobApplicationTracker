import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { MatchRing } from "@/components/MatchRing/MatchRing";
import { CompactSkillTag } from "@/components/SkillTag/SkillTag";
import { StatusLabel } from "@/components/StatusLabel/StatusLabel";
import { EXAMPLE_JOB } from "./exampleJob";
import styles from "./ExampleJobCard.module.css";

/** Shows visitors what a job looks like in the app, using made-up data. */
export function ExampleJobCard() {
  const { status, title, details, match, topSkills, contact } = EXAMPLE_JOB;

  return (
    <Card component="section" aria-label="Example job" className={styles.root}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <StatusLabel tone="primary">{status}</StatusLabel>
          <Typography variant="h2">{title}</Typography>
          <Typography variant="body2" color="textSecondary">
            {details}
          </Typography>
        </div>
        <MatchRing value={match} />
      </div>

      <ul className={styles.skills}>
        {topSkills.map((skill) => (
          <li key={skill.name}>
            <CompactSkillTag skill={skill} />
          </li>
        ))}
      </ul>

      <Divider className={styles.divider} />

      <div className={styles.contact}>
        <Avatar aria-hidden="true" className={styles.avatar}>
          {contact.initials}
        </Avatar>
        <div className={styles.contactText}>
          <Typography variant="subtitle1" component="p">
            {contact.name}{" "}
            <Typography variant="body2" component="span" color="textSecondary">
              · {contact.scope}
            </Typography>
          </Typography>
          <Typography variant="body2" className={styles.summary}>
            {contact.summary}
          </Typography>
        </div>
        <span className={styles.source}>{contact.source}</span>
      </div>
    </Card>
  );
}
