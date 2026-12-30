"use client";

import Button from "@mui/material/Button";
import { useState } from "react";
import { PageHeading } from "@/components/layout/PageHeading/PageHeading";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { CardGrid } from "@/components/ui/cards/CardGrid/CardGrid";
import { EmptyState } from "@/components/ui/feedback/EmptyState/EmptyState";
import { AddIcon, SearchIcon } from "@/components/ui/icons/icons";
import { SearchField } from "@/components/ui/inputs/SearchField/SearchField";
import { SegmentedControl } from "@/components/ui/inputs/SegmentedControl/SegmentedControl";
import { JobCard, type JobWithOutreach } from "@/features/jobs/JobCard/JobCard";
import { filterByStatus, searchJobs, type StatusFilter } from "@/lib/job/filter";
import { JOB_STATUS_ORDER, JOB_STATUSES } from "@/lib/job/status";
import { countByStatus } from "@/lib/summary";
import type { JobStatus } from "@/lib/types";

/** The My Jobs page: heading, search, status filter and cards. */
export function JobList({ jobs }: { jobs: JobWithOutreach[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter<JobStatus>>("all");

  const counts = countByStatus(jobs, JOB_STATUS_ORDER);
  const matchingIds = new Set(searchJobs(jobs, query).map((job) => job.id));
  const visibleJobs = filterByStatus(jobs, status).filter((job) => matchingIds.has(job.id));

  function clearFilters() {
    setQuery("");
    setStatus("all");
  }

  const heading = (
    <PageHeading
      title="My Jobs"
      description="Application stages, resume match, and 1-line Gmail summaries"
      aside={jobs.length > 0 && <SearchField label="Search roles, companies" value={query} onChange={setQuery} />}
    />
  );

  if (jobs.length === 0) {
    return (
      <>
        {heading}
        <EmptyState
          icon={<AddIcon />}
          title="Add Your First Job"
          description="Paste a job post to see its skills and your match."
          action={<ActionButton label="Add Job" href="/jobs/new" variant="contained" />}
        />
      </>
    );
  }

  return (
    <>
      {heading}
      <SegmentedControl
        variant="rail"
        label="Filter by status"
        value={status}
        onChange={setStatus}
        options={[
          { value: "all", label: "All", count: jobs.length },
          ...JOB_STATUS_ORDER.map((id) => ({ value: id, label: JOB_STATUSES[id].label, count: counts[id] })),
        ]}
      />
      {visibleJobs.length === 0 ? (
        <EmptyState
          icon={<SearchIcon />}
          title="No Jobs Found"
          description="No jobs match this search and status."
          action={
            <Button variant="tonal" size="small" onClick={clearFilters}>
              Show All Jobs
            </Button>
          }
        />
      ) : (
        <CardGrid label="Jobs">
          {visibleJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </CardGrid>
      )}
    </>
  );
}
