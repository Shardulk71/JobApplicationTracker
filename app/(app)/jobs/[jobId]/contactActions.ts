"use server";

import { revalidatePath } from "next/cache";
import { countAiUse, LIMIT_MESSAGE } from "@/lib/data/aiUses";
import { getJob, getResumeInsights } from "@/lib/data/tracker";
import { isJobId } from "@/lib/job/jobRow";
import { getBackground, hasBackground } from "@/lib/contacts/background";
import { isStatusChange, parseNotes } from "@/lib/contacts/coffeeChat";
import { getContactSearches, parseContacts, type SearchScope } from "@/lib/contacts/contactSearch";
import { parseNewContact } from "@/lib/contacts/potentialContact";
import { requireUser } from "@/lib/server/auth";
import { queryAsUser } from "@/lib/server/db";
import { getExaKey } from "@/lib/server/env";
import { searchExa } from "@/lib/server/exa";
import type { ChatStatus } from "@/lib/types";

/** Nothing when it worked, because the page refreshes with the result. */
type RequestResult = Promise<{ error: string } | undefined>;

const SEARCH_ERROR = "People search is not available right now. Try LinkedIn instead";
const JOB_ERROR = "This job could not be found";
const CONTACT_ERROR = "This person is no longer in the list. Refresh the page";

/**
 * Searches public profiles. Exa gets the words in the search box and, for "shared", the user's schools and past employers.
 * A new "shared" search replaces people found before but not saved. "everyone" adds to them.
 */
export async function findContacts(jobId: string, query: string, scope: SearchScope): RequestResult {
  const user = await requireUser();
  const [job, insights] = await Promise.all([getJob(jobId), getResumeInsights()]);
  if (!job) return { error: JOB_ERROR };
  const background = getBackground(insights, job);
  const isShared = scope !== "everyone" && hasBackground(background);
  const searches = getContactSearches(query, job, background, isShared ? "shared" : "everyone");
  if (!searches) return { error: "Enter up to 200 characters to search for" };
  // Checked first, so a search that cannot run does not use up the daily limit.
  if (!getExaKey()) return { error: SEARCH_ERROR };
  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };

  const contacts = parseContacts(await Promise.all(searches.map(searchExa)), job, background, isShared ? "shared" : "everyone");
  if (!contacts) return { error: SEARCH_ERROR };
  if (contacts.length === 0 && isShared) {
    return { error: `Nobody from ${job.company} with your schools or past employers was found. Include everyone, or change the words above` };
  }
  if (contacts.length === 0) {
    return { error: `Nobody from ${job.company} was found. Try fewer words, or search on LinkedIn` };
  }

  await queryAsUser(user.id, async (sql) => {
    await sql`
      delete from app.contacts
      where job_id = ${jobId} and user_id = ${user.id} and not saved
        and (${isShared}::boolean or not (matches @> '["school"]' or matches @> '["sharedEmployer"]'))`;
    // Someone may be here already: with the same link, or typed in without one.
    for (const { name, role, profileUrl, matches } of contacts) {
      await sql`
        insert into app.contacts (job_id, user_id, name, role, profile_url, source, matches)
        select ${jobId}::uuid, ${user.id}::uuid, ${name}::text, ${role}::text, ${profileUrl}::text, 'exa', ${sql.json(matches)}::jsonb
        where not exists (
          select 1 from app.contacts
          where job_id = ${jobId} and user_id = ${user.id} and profile_url is null and lower(name) = lower(${name})
        )
        on conflict (job_id, profile_url) do nothing`;
    }
  });
  revalidatePath("/", "layout");
}

/** Adds someone the user found elsewhere, such as on LinkedIn, or already messaged. */
export async function addContact(
  jobId: string,
  input: { name: string; role: string; profileUrl: string },
  hasReachedOut: boolean,
): RequestResult {
  const user = await requireUser();
  const contact = parseNewContact(input);
  if ("error" in contact) return contact;
  if (!(await getJob(jobId))) return { error: JOB_ERROR };
  const status = hasReachedOut === true ? "reachedOut" : null;

  // Someone the user found earlier and then messaged is moved to Reached Out instead of listed twice.
  const added = await queryAsUser(
    user.id,
    (sql) => sql`
      insert into app.contacts (job_id, user_id, name, role, profile_url, source, saved, status, reached_out_at)
      values (
        ${jobId}, ${user.id}, ${contact.name}, ${contact.role}, ${contact.profileUrl}, 'user', true,
        ${status}::text, case when ${status}::text is not null then now() end
      )
      on conflict (job_id, profile_url) do update
        set status = excluded.status, reached_out_at = excluded.reached_out_at, saved = true
        where contacts.status is null and excluded.status is not null
      returning id`,
  );
  if (added.length === 0) return { error: `Someone with this link is already in ${status ? "Reached Out" : "the list"}` };
  revalidatePath("/", "layout");
}

/** Saved people are kept when the next search replaces the list. */
export async function setContactSaved(contactId: string, isSaved: boolean): RequestResult {
  const user = await requireUser();
  if (!isJobId(contactId) || typeof isSaved !== "boolean") return { error: CONTACT_ERROR };
  const saved = await queryAsUser(
    user.id,
    (sql) => sql`
      update app.contacts set saved = ${isSaved}
      where id = ${contactId} and user_id = ${user.id} and status is null
      returning id`,
  );
  if (saved.length === 0) return { error: CONTACT_ERROR };
  revalidatePath("/", "layout");
}

/** Records how far the user got with someone. Null means they did not message them after all. */
export async function setContactStatus(contactId: string, status: ChatStatus | null): RequestResult {
  const user = await requireUser();
  if (!isJobId(contactId) || !isStatusChange(status)) return { error: CONTACT_ERROR };
  const updated = await queryAsUser(
    user.id,
    (sql) => sql`
      update app.contacts set
        status = ${status}::text,
        saved = true,
        reached_out_at = case when ${status}::text is null then null else coalesce(reached_out_at, now()) end
      where id = ${contactId} and user_id = ${user.id}
      returning id`,
  );
  if (updated.length === 0) return { error: CONTACT_ERROR };
  revalidatePath("/", "layout");
}

/** Private notes about someone the user messaged. Empty notes are removed. */
export async function setContactNotes(contactId: string, input: string): RequestResult {
  const user = await requireUser();
  const parsed = parseNotes(input);
  if ("error" in parsed) return parsed;
  if (!isJobId(contactId)) return { error: CONTACT_ERROR };
  const updated = await queryAsUser(
    user.id,
    (sql) => sql`
      update app.contacts set notes = ${parsed.notes}
      where id = ${contactId} and user_id = ${user.id} and status is not null
      returning id`,
  );
  if (updated.length === 0) return { error: CONTACT_ERROR };
  revalidatePath("/", "layout");
}

export async function removeContact(contactId: string): RequestResult {
  const user = await requireUser();
  if (!isJobId(contactId)) return { error: CONTACT_ERROR };
  await queryAsUser(user.id, (sql) => sql`delete from app.contacts where id = ${contactId} and user_id = ${user.id}`);
  revalidatePath("/", "layout");
}
