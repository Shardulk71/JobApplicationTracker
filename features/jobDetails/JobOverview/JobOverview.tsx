"use client";

import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import { useId, useState } from "react";
import { BuildingIcon, DashboardIcon, DocumentIcon } from "@/components/ui/icons/icons";
import { getPanelProps, getTabId, TabBar } from "@/components/ui/TabBar/TabBar";
import type { Contact, Job, JobDetails } from "@/lib/types";
import { CompanyNews } from "../CompanyNews/CompanyNews";
import { FullJobPost } from "../FullJobPost/FullJobPost";
import { RoleSummary } from "../RoleSummary/RoleSummary";
import { SkillMatch } from "../SkillMatch/SkillMatch";
import { WhyAnswer } from "../WhyAnswer/WhyAnswer";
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
};

/** What the user needs to know about the job, one tab at a time. */
export function JobOverview({ job, details, contacts }: JobOverviewProps) {
  const id = useId();
  const [tab, setTab] = useState<JobTab>("overview");

  function readPost() {
    setTab("post");
    // The button that was clicked goes away, so keyboard users continue from the open tab.
    document.getElementById(getTabId(id, "post"))?.focus();
  }

  return (
    <Card className={styles.jobOverview}>
      <TabBar id={id} label="Job details" tabs={TABS} value={tab} onChange={setTab} className={styles.tabs} />
      <div {...getPanelProps(id, tab)} className={styles.panel}>
        {tab === "overview" && (
          <>
            <RoleSummary
              summary={details.summary}
              responsibilities={details.responsibilities}
              onReadPost={details.fullDescription ? readPost : undefined}
            />
            <Divider />
            <SkillMatch job={job} resumeProof={details.resumeProof} />
          </>
        )}
        {tab === "post" && <FullJobPost text={details.fullDescription} />}
        {tab === "company" && (
          <>
            <CompanyNews company={job.company} summary={details.companySummary} news={details.news} />
            <Divider />
            <WhyAnswer
              answer={details.whyAnswer}
              upcomingChatNames={contacts.filter((contact) => contact.status === "agreed").map((contact) => contact.name)}
            />
          </>
        )}
      </div>
    </Card>
  );
}
