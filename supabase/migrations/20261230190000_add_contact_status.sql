-- Tells people the user has messaged apart from those they only found.
-- Run once in the Supabase SQL Editor, after 20261230180000_add_contacts.sql.

begin;

alter table app.contacts
  -- Null means the user has not messaged them yet. Any status means they are a coffee chat.
  add column status text check (status in ('reachedOut', 'inTalks', 'agreed', 'offeredToRefer', 'declined')),
  add column reached_out_at timestamptz,
  add column notes text,
  -- A new search deletes people who are not saved, so someone the user messaged must be saved.
  add constraint contacts_messaged_are_saved check (status is null or saved);

commit;
