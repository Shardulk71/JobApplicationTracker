"use client";

import Typography from "@mui/material/Typography";
import { useState } from "react";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { SegmentedControl } from "@/components/ui/inputs/SegmentedControl/SegmentedControl";
import type { Contact, Job, Update } from "@/lib/types";
import { UpdateRow } from "./UpdateRow";
import styles from "./RecentUpdates.module.css";

/** An update together with the job, and the contact if it is about a coffee chat. */
export type UpdateWithDetails = Update & { job: Job; contact?: Contact };

type Filter = "all" | "jobs" | "chats";

export function RecentUpdates({ updates }: { updates: UpdateWithDetails[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const byFilter: Record<Filter, UpdateWithDetails[]> = {
    all: updates,
    jobs: updates.filter((update) => !update.contact),
    chats: updates.filter((update) => update.contact),
  };
  const visibleUpdates = byFilter[filter];

  return (
    <SectionCard
      title="Recent Updates"
      subtitle="From Gmail and your activity"
      aside={
        <SegmentedControl
          variant="pill"
          label="Filter updates"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All", count: byFilter.all.length },
            { value: "jobs", label: "Jobs", count: byFilter.jobs.length },
            { value: "chats", label: "Chats", count: byFilter.chats.length },
          ]}
        />
      }
      className={styles.recentUpdates}
    >
      {visibleUpdates.length === 0 ? (
        <Typography variant="body2" color="textSecondary">
          No updates yet.
        </Typography>
      ) : (
        <ul className={styles.list}>
          {visibleUpdates.map((update, index) => (
            <UpdateRow key={update.id} update={update} isHighlighted={index === 0} />
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
