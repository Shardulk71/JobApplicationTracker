-- Where a job was posted, so the user can open the original page from the job.
-- Run once in the Supabase SQL Editor, after 20261228120000_add_resume_insights_and_ai_limits.sql.

-- Null when the user did not add a link. Only web addresses, because the app shows this as a link to click.
alter table app.jobs
  add column source_url text check (char_length(source_url) <= 2000 and source_url ~ '^https?://');
