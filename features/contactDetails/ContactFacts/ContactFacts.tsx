"use client";

import MuiLink from "@mui/material/Link";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { ForumIcon, SendIcon, VerifiedIcon, WorkIcon } from "@/components/ui/icons/icons";
import { IconText } from "@/components/ui/labels/IconText/IconText";
import { ContactStatus } from "@/features/chats/ContactStatus/ContactStatus";
import { getGmailSearchUrl } from "@/lib/contacts/coffeeChat";
import { getJobPath } from "@/lib/routes";
import type { Contact, Job } from "@/lib/types";
import styles from "./ContactFacts.module.css";

type ContactFactsProps = {
  contact: Contact;
  job: Job;
};

/** Where things stand with someone, the job it is about, and where to find them. */
export function ContactFacts({ contact, job }: ContactFactsProps) {
  const { name, channel, commonGround = [], lastActivity, latestMessage, profileUrl } = contact;

  return (
    <SectionCard title="Details" aside={<ContactStatus contact={contact} showIcon />}>
      <IconText icon={WorkIcon} title="Job">
        <MuiLink component={Link} href={getJobPath(job.id)} underline="hover">
          {job.title} · {job.company}
        </MuiLink>
      </IconText>
      {latestMessage ? (
        <IconText icon={ForumIcon} title="Latest Message">
          {latestMessage}
        </IconText>
      ) : (
        <IconText icon={SendIcon} title="Message Sent">
          {lastActivity}
        </IconText>
      )}
      {commonGround.length > 0 && (
        <IconText icon={VerifiedIcon} title="In Common">
          {commonGround.join(" · ")}
        </IconText>
      )}
      {channel === null && (
        <div className={styles.links}>
          {profileUrl && <ExternalLink href={profileUrl} label="Open Profile" description={`Open Profile: ${name}`} />}
          <ExternalLink href={getGmailSearchUrl(name)} label="Check Email" description={`Check Email: search Gmail for ${name}`} />
        </div>
      )}
    </SectionCard>
  );
}
