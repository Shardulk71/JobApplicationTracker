"use client";

import Typography from "@mui/material/Typography";
import { useState } from "react";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { SearchField } from "@/components/ui/inputs/SearchField/SearchField";
import type { getLeadSearch } from "@/lib/job/leadSearch";
import type { Lead } from "@/lib/types";
import { LeadRow } from "./LeadRow";
import styles from "./LeadFinder.module.css";

type LeadFinderProps = {
  company: string;
  search: ReturnType<typeof getLeadSearch>;
  leads: Lead[];
};

/** Finds people to talk to about one job. */
export function LeadFinder({ company, search, leads }: LeadFinderProps) {
  const [query, setQuery] = useState(search.exaQuery);

  return (
    <SectionCard
      title={`Find ${company} Leads`}
      titleStyle="compact"
      aside={
        <div className={styles.links}>
          <ExternalLink href={search.googleUrl} label="Google" />
          <ExternalLink href={search.linkedInUrl} label="LinkedIn" />
        </div>
      }
      className={styles.leadFinder}
    >
      <div className={styles.search}>
        <SearchField
          label="Search for people"
          value={query}
          onChange={setQuery}
          showIcon={false}
          className={styles.searchField}
        />
        <ActionButton label="Search Exa" variant="contained" />
      </div>
      {leads.length === 0 ? (
        <Typography variant="body2" color="textSecondary">
          No leads yet. Search above, or try Google and LinkedIn.
        </Typography>
      ) : (
        <ul className={styles.leads}>
          {leads.map((lead) => (
            <LeadRow key={lead.id} lead={lead} />
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
