"use client";

import Typography from "@mui/material/Typography";
import { useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton/ActionButton";
import { ExternalLink } from "@/components/ui/ExternalLink/ExternalLink";
import { SearchField } from "@/components/ui/SearchField/SearchField";
import { SectionCard } from "@/components/ui/SectionCard/SectionCard";
import type { getLeadSearch } from "@/lib/leadSearch";
import type { Lead } from "@/lib/types";
import styles from "./LeadFinder.module.css";
import { LeadRow } from "./LeadRow";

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
