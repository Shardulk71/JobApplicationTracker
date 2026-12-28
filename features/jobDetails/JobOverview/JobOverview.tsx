import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import type { Contact, Job, JobDetails } from "@/lib/types";
import { CompanyNews } from "../CompanyNews/CompanyNews";
import { RoleSummary } from "../RoleSummary/RoleSummary";
import { SkillMatch } from "../SkillMatch/SkillMatch";
import { WhyAnswer } from "../WhyAnswer/WhyAnswer";
import styles from "./JobOverview.module.css";

type JobOverviewProps = {
  job: Job;
  details: JobDetails;
  contacts: Contact[];
};

/** What the user needs to know about the job, in one card. */
export function JobOverview({ job, details, contacts }: JobOverviewProps) {
  return (
    <Card className={styles.jobOverview}>
      <RoleSummary
        summary={details.summary}
        responsibilities={details.responsibilities}
        fullDescription={details.fullDescription}
      />
      <Divider />
      <SkillMatch skills={job.skills} resumeProof={details.resumeProof} />
      <Divider />
      <CompanyNews company={job.company} summary={details.companySummary} news={details.news} />
      <Divider />
      <WhyAnswer
        answer={details.whyAnswer}
        upcomingChatNames={contacts.filter((contact) => contact.status === "agreed").map((contact) => contact.name)}
      />
    </Card>
  );
}
