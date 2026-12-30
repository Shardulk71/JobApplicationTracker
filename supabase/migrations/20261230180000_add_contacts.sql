-- People the user could talk to about a job, from a search or added by hand.
-- Run once in the Supabase SQL Editor, after 20261230120000_keep_job_activity_date.sql.

begin;

create table app.contacts (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null,
  user_id uuid not null,
  name text not null check (btrim(name) <> ''),
  -- Null means "not confirmed".
  role text,
  profile_url text,
  source text not null check (source in ('exa', 'user')),
  -- What they have in common with the job or the user, such as ["company", "school"].
  matches jsonb not null default '[]' check (jsonb_typeof(matches) = 'array'),
  -- The next search replaces people who are not saved, so details nobody asked to keep are not kept.
  saved boolean not null default false,
  created_at timestamptz not null default now(),
  foreign key (job_id, user_id) references app.jobs (id, user_id) on delete cascade,
  unique (job_id, profile_url)
);

create index contacts_user_id_idx on app.contacts (user_id);

alter table app.contacts enable row level security;

create policy own_contacts on app.contacts to app_user
  using (user_id = (select app.current_user_id()))
  with check (user_id = (select app.current_user_id()));

grant select, insert, update, delete on app.contacts to app_user;

commit;
