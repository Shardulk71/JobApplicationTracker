-- What the Company & Prep tab shows: a company summary, recent news and a draft answer.
-- Run once in the Supabase SQL Editor, after 20261229120000_add_job_source_url.sql.

alter table app.jobs
  -- Null means the AI has not looked yet. Empty means the post says nothing about the company.
  add column company_summary text,
  -- The last news search, as a list of { headline, url, source, publishedAt }. Null means nobody has searched.
  add column news jsonb check (jsonb_typeof(news) = 'array'),
  -- The AI's draft answer to "Why do you want to work here?"
  add column why_answer text;
