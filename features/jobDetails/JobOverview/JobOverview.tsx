"use client";

import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import { useId, useState } from "react";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import { BuildingIcon, DashboardIcon, DocumentIcon } from "@/components/ui/icons/icons";
import { getPanelProps, getTabId, TabBar } from "@/components/ui/inputs/TabBar/TabBar";
import type { Contact, Job, JobDetails } from "@/lib/types";
import { CompanyNews } from "../companyTab/CompanyNews/CompanyNews";
import { CompanySummary } from "../companyTab/CompanySummary/CompanySummary";
import { WhyAnswer } from "../companyTab/WhyAnswer/WhyAnswer";
import { RoleSummary } from "../overviewTab/RoleSummary/RoleSummary";
import { SkillMatch } from "../overviewTab/SkillMatch/SkillMatch";
import { FullJobPost } from "../postTab/FullJobPost/FullJobPost";
import styles from "./JobOverview.module.css";

type JobTab = "overview" | "post" | "company";

const TABS = [
  { value: "overview", label: "Overview", Icon: DashboardIcon },
  { value: "post", label: "Full Job Post", Icon: DocumentIcon },
  { value: "company", label: "Company & Prep", Icon: BuildingIcon },
] satisfies { value: JobTab; label: string; Icon: typeof DashboardIcon }[];

type JobOverviewProps = {
  job: Job;
  details: JobDetails;
  contacts: Contact[];
  /** True when the user has saved resume insights. */
  hasResume: boolean;
};

/** What the user needs to know about the job, one tab at a time. */
export function JobOverview({ job, details, contacts, hasResume }: JobOverviewProps) {
  const id = useId();
  const [tab, setTab] = useState<JobTab>("overview");

  const hasPost = Boolean(details.fullDescription);

  function readPost() {
    setTab("post");
    // The button that was clicked goes away, so keyboard users continue from the open tab.
    document.getElementById(getTabId(id, "post"))?.focus();
  }

  return (
    <Card className={styles.jobOverview}>
      <div className={styles.header}>
        <TabBar id={id} label="Job details" tabs={TABS} value={tab} onChange={setTab} className={styles.tabs} />
        {details.sourceUrl && <ExternalLink href={details.sourceUrl} label="Original link" />}
      </div>
      <div {...getPanelProps(id, "overview", tab)} className={styles.panel}>
        <RoleSummary
          jobId={job.id}
          summary={details.summary}
          responsibilities={details.responsibilities}
          onReadPost={hasPost ? readPost : undefined}
        />
        <Divider />
        <SkillMatch job={job} />
      </div>
      <div {...getPanelProps(id, "post", tab)} className={styles.panel}>
        <FullJobPost job={job} text={details.fullDescription} />
      </div>
      <div {...getPanelProps(id, "company", tab)} className={styles.panel}>
        <CompanySummary jobId={job.id} company={job.company} summary={details.companySummary} hasPost={hasPost} />
        <Divider />
        <CompanyNews job={job} news={details.news} />
        <WhyAnswer
          jobId={job.id}
          answer={details.whyAnswer}
          hasPost={hasPost}
          hasResume={hasResume}
          upcomingChatNames={contacts.filter((contact) => contact.status === "agreed").map((contact) => contact.name)}
        />
      </div>
    </Card>
  );
}
