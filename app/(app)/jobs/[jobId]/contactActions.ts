"use server";

import { revalidatePath } from "next/cache";
import { countAiUse, LIMIT_MESSAGE } from "@/lib/data/aiUses";
import { getJob, getProfile } from "@/lib/data/tracker";
import { isJobId } from "@/lib/job/jobRow";
import { getContactSearch, parseContacts } from "@/lib/contacts/contactSearch";
import { parseNewContact } from "@/lib/contacts/potentialContact";
import { requireUser } from "@/lib/server/auth";
import { queryAsUser } from "@/lib/server/db";
import { getExaKey } from "@/lib/server/env";
import { searchExa } from "@/lib/server/exa";

/** Nothing when it worked, because the page refreshes with the result. */
type RequestResult = Promise<{ error: string } | undefined>;

const SEARCH_ERROR = "People search is not available right now. Try Google or LinkedIn instead";
const JOB_ERROR = "This job could not be found";
const CONTACT_ERROR = "This person is no longer in the list. Refresh the page";

/** Searches public profiles. Only the words in the search box are sent. Replaces people found before but not saved. */
export async function findContacts(jobId: string, query: string): RequestResult {
  const user = await requireUser();
  const search = getContactSearch(query);
  if (!search) return { error: "Enter up to 200 characters to search for" };
  const [job, profile] = await Promise.all([getJob(jobId), getProfile()]);
  if (!job) return { error: JOB_ERROR };
  // Checked first, so a search that cannot run does not use up the daily limit.
  if (!getExaKey()) return { error: SEARCH_ERROR };
  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };

  const contacts = parseContacts(await searchExa(search), job, profile);
  if (!contacts) return { error: SEARCH_ERROR };
  if (contacts.length === 0) {
    return { error: `Nobody from ${job.company} was found. Try fewer words, or use Google or LinkedIn` };
  }

  await queryAsUser(user.id, async (sql) => {
    await sql`delete from app.contacts where job_id = ${jobId} and user_id = ${user.id} and not saved`;
    for (const { name, role, profileUrl, matches } of contacts) {
      await sql`
        insert into app.contacts (job_id, user_id, name, role, profile_url, source, matches)
        values (${jobId}, ${user.id}, ${name}, ${role}, ${profileUrl}, 'exa', ${sql.json(matches)})
        on conflict (job_id, profile_url) do nothing`;
    }
  });
  revalidatePath("/", "layout");
}

/** Adds someone the user found elsewhere, such as on LinkedIn. */
export async function addContact(jobId: string, input: { name: string; role: string; profileUrl: string }): RequestResult {
  const user = await requireUser();
  const contact = parseNewContact(input);
  if ("error" in contact) return contact;
  if (!(await getJob(jobId))) return { error: JOB_ERROR };

  const added = await queryAsUser(
    user.id,
    (sql) => sql`
      insert into app.contacts (job_id, user_id, name, role, profile_url, source, saved)
      values (${jobId}, ${user.id}, ${contact.name}, ${contact.role}, ${contact.profileUrl}, 'user', true)
      on conflict (job_id, profile_url) do nothing
      returning id`,
  );
  if (added.length === 0) return { error: "Someone with this link is already in the list" };
  revalidatePath("/", "layout");
}

/** Keeps a person when the next search replaces the list. */
export async function saveContact(contactId: string): RequestResult {
  const user = await requireUser();
  if (!isJobId(contactId)) return { error: CONTACT_ERROR };
  const saved = await queryAsUser(
    user.id,
    (sql) => sql`update app.contacts set saved = true where id = ${contactId} and user_id = ${user.id} returning id`,
  );
  if (saved.length === 0) return { error: CONTACT_ERROR };
  revalidatePath("/", "layout");
}

export async function removeContact(contactId: string): RequestResult {
  const user = await requireUser();
  if (!isJobId(contactId)) return { error: CONTACT_ERROR };
  await queryAsUser(user.id, (sql) => sql`delete from app.contacts where id = ${contactId} and user_id = ${user.id}`);
  revalidatePath("/", "layout");
}
