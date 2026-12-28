-- Profiles, jobs and skills, private to each user.
-- Run once in the Supabase SQL Editor. Put later changes in a new file instead of editing this one.

begin;

-- Kept out of "public" so Supabase's ready-made data API does not expose these tables.
create schema app;

-- The role our server uses. It owns nothing, so it cannot skip the privacy rules below.
-- It cannot sign in until you give it a password. Never put that password in this file.
create role app_user login;
grant usage on schema app to app_user;

-- The server sets app.user_id at the start of each transaction.
-- When it is not set this returns null, which matches no rows.
create function app.current_user_id() returns uuid
language sql stable set search_path = ''
as $$ select nullif(current_setting('app.user_id', true), '')::uuid $$;

create function app.set_updated_at() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end
$$;

create table app.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  school text,
  degree text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Null means "not confirmed".
create table app.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (btrim(title) <> ''),
  company text not null check (btrim(company) <> ''),
  location text,
  workplace text,
  salary text,
  deadline text,
  status text not null default 'saved'
    check (status in ('saved', 'applied', 'screening', 'interviewing', 'offer', 'rejected')),
  summary text,
  -- The whole job post, kept because posts get taken down.
  full_description text check (char_length(full_description) <= 50000),
  needs_review boolean not null default true,
  -- The highlighted text for the review screen. Never the screenshot. Cleared once the user saves.
  review_text jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Lets job_skills check that a skill and its job have the same owner.
  unique (id, user_id),
  check (needs_review or review_text is null)
);

-- The match score is calculated from these rows, so it is not stored.
create table app.job_skills (
  id bigint generated always as identity primary key,
  job_id uuid not null,
  user_id uuid not null,
  name text not null check (btrim(name) <> ''),
  must_have boolean not null,
  result text not null check (result in ('has', 'partly', 'missing')),
  -- The part of the user's resume behind the result.
  proof text,
  foreign key (job_id, user_id) references app.jobs (id, user_id) on delete cascade
);

create index jobs_user_id_idx on app.jobs (user_id, updated_at desc);
create index job_skills_user_id_idx on app.job_skills (user_id);
-- Counting the same skill twice would skew the match score.
create unique index job_skills_name_idx on app.job_skills (job_id, lower(btrim(name)));

create trigger profiles_updated_at before update on app.profiles
  for each row execute function app.set_updated_at();
create trigger jobs_updated_at before update on app.jobs
  for each row execute function app.set_updated_at();

alter table app.profiles enable row level security;
alter table app.jobs enable row level security;
alter table app.job_skills enable row level security;

-- "using" limits the rows a user can see or change. "with check" limits what they can write.
create policy own_profile on app.profiles to app_user
  using (user_id = (select app.current_user_id()))
  with check (user_id = (select app.current_user_id()));
create policy own_jobs on app.jobs to app_user
  using (user_id = (select app.current_user_id()))
  with check (user_id = (select app.current_user_id()));
create policy own_job_skills on app.job_skills to app_user
  using (user_id = (select app.current_user_id()))
  with check (user_id = (select app.current_user_id()));

grant select, insert, update, delete on app.profiles, app.jobs, app.job_skills to app_user;

commit;
