-- Looking up news or having the AI write something is not activity on a job, so it no longer changes its date or its place in the list.
-- Run once in the Supabase SQL Editor, after 20261229180000_add_company_prep.sql.

begin;

drop trigger jobs_updated_at on app.jobs;
create trigger jobs_updated_at
  before update of title, company, location, workplace, salary, deadline, status, needs_review on app.jobs
  for each row execute function app.set_updated_at();

commit;
