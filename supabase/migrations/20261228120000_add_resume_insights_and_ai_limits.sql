-- What the AI found in a resume, a daily limit on AI use, and changes to the match:
-- it now covers years of experience and responsibilities, and can wait for the user to confirm.
-- Run once in the Supabase SQL Editor, after 20261228000000_create_jobs.sql.

begin;

-- The resume itself is never stored. This keeps a list of { kind, name, proof, dates }, where
-- proof is a short phrase from it. A row exists only if the user agreed to have the AI read their resume.
create table app.resume_insights (
  user_id uuid primary key references auth.users (id) on delete cascade,
  insights jsonb not null check (jsonb_typeof(insights) = 'array'),
  ai_consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- One row per user per day, so one person cannot use up the free AI allowance.
create table app.ai_uses (
  user_id uuid not null references auth.users (id) on delete cascade,
  used_on date not null default current_date,
  uses int not null default 1 check (uses > 0),
  primary key (user_id, used_on)
);

create trigger resume_insights_updated_at before update on app.resume_insights
  for each row execute function app.set_updated_at();

alter table app.resume_insights enable row level security;
alter table app.ai_uses enable row level security;

create policy own_resume_insights on app.resume_insights to app_user
  using (user_id = (select app.current_user_id()))
  with check (user_id = (select app.current_user_id()));
create policy own_ai_uses on app.ai_uses to app_user
  using (user_id = (select app.current_user_id()))
  with check (user_id = (select app.current_user_id()));

grant select, insert, update, delete on app.resume_insights, app.ai_uses to app_user;

-- "years" is a number of years asked for, such as "3+ years in analytics".
alter table app.job_skills
  add column kind text not null default 'skill' check (kind in ('skill', 'years', 'responsibility'));

-- Null means "not confirmed". The user answers these on the review screen.
alter table app.job_skills alter column result drop not null;

commit;
