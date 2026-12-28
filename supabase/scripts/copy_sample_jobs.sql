-- Optional: copies the 12 made-up sample jobs into one account, for trying out the app.
-- Change the email below to the one you sign in with, then run this in the Supabase SQL Editor.
-- Sign in to the app once first, so the account exists. Do not save your email in this file.
-- The fixed IDs must match lib/data/sampleLinks.ts, so only one account can hold the copies.
-- To remove them: delete from app.jobs where id::text like '00000000-0000-4000-8000-%';

do $$
declare
  owner_id uuid;
begin
  select id into owner_id from auth.users where lower(email) = lower('you@example.com');
  if owner_id is null then
    raise exception 'No account has this email. Sign in to the app once, then check the spelling.';
  end if;

  insert into app.jobs
    (id, user_id, title, company, location, workplace, salary, status, summary, full_description, needs_review, review_text, updated_at)
  select id::uuid, owner_id, title, company, location, workplace, salary, status, summary, full_description, needs_review, review_text::jsonb, now() - age::interval
  from (values
    ('00000000-0000-4000-8000-000000000001', 'Senior PM, AI Platform', 'Stripe', 'Toronto', 'Hybrid', '$185k–$215k', 'screening', 'Lead product strategy for Stripe’s AI Agent Billing & Usage Metering APIs, partnering with ML infra and enterprise fintech customers.', 'About the role
You will lead product strategy for AI Agent Billing and Usage Metering, working with ML infrastructure teams and enterprise fintech customers.

What you will do
Own the 0→1 roadmap for token-based metering, billing webhooks and developer SDKs. Partner with ML teams to define LLM evaluation loops. Drive adoption across AI startups and large financial platforms.

Must have
Experience with API platforms, usage billing and LLM evaluation frameworks.

Nice to have
B2B SaaS and GraphQL experience.', false, null, '2 hours'),
    ('00000000-0000-4000-8000-000000000002', 'Product Manager, Growth', 'Linear', 'Remote', null, '$180k–$200k', 'offer', 'Own activation and expansion for small product teams, from first visit to paid plan.', null, false, null, '1 day'),
    ('00000000-0000-4000-8000-000000000003', 'PM, Design Systems', 'Figma', 'Remote', null, '$175k–$205k', 'interviewing', 'Lead the tools that help large companies build and maintain their design systems.', null, false, null, '1 day 3 hours'),
    ('00000000-0000-4000-8000-000000000004', 'PM, Developer Experience', 'Vercel', 'Remote', null, '$170k–$195k', 'saved', 'Shape the developer experience from first deploy to production monitoring.', null, true, '[{"style":"title","parts":[{"text":"PM, Developer Experience","mark":"found"}]},{"style":"body","parts":[{"text":"Vercel","mark":"found"}," · ",{"text":"Remote","mark":"found"}]},{"style":"body","parts":[{"text":"$170k–$195k","mark":"found"}]},{"style":"heading","parts":["About the role"]},{"style":"body","parts":["You will own the ",{"text":"developer experience","mark":"found"}," of our platform, from first deploy to scale. You set the ",{"text":"roadmap","mark":"found"}," and shape our ",{"text":"APIs","mark":"found"}," with engineering."]},{"style":"heading","parts":["Nice to have"]},{"style":"body","parts":[{"text":"SQL and funnel analysis","mark":"check"},", hands-on ",{"text":"Next.js","mark":"check"}]}]', '14 minutes'),
    ('00000000-0000-4000-8000-000000000005', 'Product Manager, Core AI', 'Notion', 'San Francisco', null, '$180k–$210k', 'applied', 'Set direction for the AI features people use inside their documents every day.', null, false, null, '3 days'),
    ('00000000-0000-4000-8000-000000000006', 'PM, Risk Platform', 'Plaid', 'Remote', null, '$165k–$190k', 'screening', 'Build risk signals that help fintech apps approve more good customers.', null, false, null, '1 day 1 hour'),
    ('00000000-0000-4000-8000-000000000007', 'Senior PM, Editor', 'Canva', 'Remote', null, '$170k–$200k', 'interviewing', 'Own the core editor used to create presentations, video and social posts.', null, false, null, '2 days'),
    ('00000000-0000-4000-8000-000000000008', 'Product Manager, Boards', 'Miro', 'Remote', null, '$150k–$180k', 'applied', 'Improve how teams create, organize and share boards.', null, false, null, '4 days'),
    ('00000000-0000-4000-8000-000000000009', 'PM, Observability', 'Datadog', 'New York', null, '$175k–$205k', 'applied', 'Help engineering teams find and fix problems faster across logs, metrics and traces.', null, false, null, '6 days'),
    ('00000000-0000-4000-8000-000000000010', 'PM, Checkout', 'Shopify', 'Remote', null, '$160k–$190k', 'saved', 'Improve checkout speed and conversion for merchants of every size.', null, false, null, '5 days'),
    ('00000000-0000-4000-8000-000000000011', 'Product Manager, Cards', 'Ramp', 'New York', null, '$180k–$210k', 'saved', 'Lead the corporate card experience for finance teams and their employees.', null, false, null, '5 days 1 hour'),
    ('00000000-0000-4000-8000-000000000012', 'Senior PM, Payments', 'Airbnb', 'San Francisco', null, '$195k–$225k', 'rejected', 'Own how guests pay and hosts get paid around the world.', null, false, null, '5 days 2 hours')
  ) as sample (id, title, company, location, workplace, salary, status, summary, full_description, needs_review, review_text, age);

  insert into app.job_skills (job_id, user_id, name, must_have, result, proof)
  select job_id::uuid, owner_id, name, must_have, result, proof
  from (values
    ('00000000-0000-4000-8000-000000000001', 'API Platform', true, 'has', null),
    ('00000000-0000-4000-8000-000000000001', 'Usage Billing', true, 'has', null),
    ('00000000-0000-4000-8000-000000000001', 'B2B SaaS', false, 'has', null),
    ('00000000-0000-4000-8000-000000000001', 'LLM Eval Frameworks', true, 'partly', null),
    ('00000000-0000-4000-8000-000000000001', 'GraphQL', false, 'missing', null),
    ('00000000-0000-4000-8000-000000000002', 'Growth Experiments', true, 'has', null),
    ('00000000-0000-4000-8000-000000000002', 'Product-Led Growth', true, 'has', null),
    ('00000000-0000-4000-8000-000000000002', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000002', 'Lifecycle Email', false, 'partly', null),
    ('00000000-0000-4000-8000-000000000003', 'Design Systems', true, 'has', null),
    ('00000000-0000-4000-8000-000000000003', 'User Research', true, 'has', null),
    ('00000000-0000-4000-8000-000000000003', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000003', 'Stakeholder Management', true, 'has', null),
    ('00000000-0000-4000-8000-000000000003', 'Accessibility', true, 'has', null),
    ('00000000-0000-4000-8000-000000000003', 'Plugin APIs', false, 'missing', null),
    ('00000000-0000-4000-8000-000000000004', 'Developer Experience', true, 'has', 'Metered usage telemetry for 14k developers'),
    ('00000000-0000-4000-8000-000000000004', 'API Platform', true, 'has', 'Led B2B payments API v3 launch'),
    ('00000000-0000-4000-8000-000000000004', 'Roadmapping', true, 'has', 'Owned API v3 roadmap'),
    ('00000000-0000-4000-8000-000000000004', 'SQL & Funnel Analytics', false, 'partly', 'Course project only'),
    ('00000000-0000-4000-8000-000000000004', 'Next.js', false, 'missing', null),
    ('00000000-0000-4000-8000-000000000005', 'User Research', true, 'has', null),
    ('00000000-0000-4000-8000-000000000005', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000005', 'B2B SaaS', true, 'has', null),
    ('00000000-0000-4000-8000-000000000005', 'Stakeholder Management', true, 'has', null),
    ('00000000-0000-4000-8000-000000000005', 'Experimentation', true, 'has', null),
    ('00000000-0000-4000-8000-000000000005', 'LLM Eval Frameworks', true, 'missing', null),
    ('00000000-0000-4000-8000-000000000005', 'Prompt Design', true, 'partly', null),
    ('00000000-0000-4000-8000-000000000005', 'Search Ranking', true, 'partly', null),
    ('00000000-0000-4000-8000-000000000005', 'API Platform', false, 'has', null),
    ('00000000-0000-4000-8000-000000000006', 'Fintech', true, 'has', null),
    ('00000000-0000-4000-8000-000000000006', 'API Platform', true, 'has', null),
    ('00000000-0000-4000-8000-000000000006', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000006', 'Stakeholder Management', true, 'has', null),
    ('00000000-0000-4000-8000-000000000006', 'SQL & Funnel Analytics', true, 'missing', null),
    ('00000000-0000-4000-8000-000000000006', 'B2B SaaS', false, 'has', null),
    ('00000000-0000-4000-8000-000000000006', 'Fraud Models', false, 'partly', null),
    ('00000000-0000-4000-8000-000000000007', 'User Research', true, 'has', null),
    ('00000000-0000-4000-8000-000000000007', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000007', 'Experimentation', true, 'has', null),
    ('00000000-0000-4000-8000-000000000007', 'Video Editing', false, 'missing', null),
    ('00000000-0000-4000-8000-000000000008', 'User Research', true, 'has', null),
    ('00000000-0000-4000-8000-000000000008', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000008', 'B2B SaaS', true, 'has', null),
    ('00000000-0000-4000-8000-000000000008', 'Experimentation', true, 'has', null),
    ('00000000-0000-4000-8000-000000000008', 'B2B Usage Pricing', true, 'missing', null),
    ('00000000-0000-4000-8000-000000000008', 'Stakeholder Management', false, 'has', null),
    ('00000000-0000-4000-8000-000000000009', 'B2B SaaS', true, 'has', null),
    ('00000000-0000-4000-8000-000000000009', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000009', 'SQL & Funnel Analytics', true, 'missing', null),
    ('00000000-0000-4000-8000-000000000009', 'B2B Usage Pricing', true, 'partly', null),
    ('00000000-0000-4000-8000-000000000009', 'API Platform', false, 'has', null),
    ('00000000-0000-4000-8000-000000000009', 'Stakeholder Management', false, 'has', null),
    ('00000000-0000-4000-8000-000000000010', 'Payments', true, 'has', null),
    ('00000000-0000-4000-8000-000000000010', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000010', 'User Research', true, 'has', null),
    ('00000000-0000-4000-8000-000000000010', 'Experimentation', true, 'has', null),
    ('00000000-0000-4000-8000-000000000010', 'Stakeholder Management', true, 'has', null),
    ('00000000-0000-4000-8000-000000000010', 'Checkout Conversion', true, 'partly', null),
    ('00000000-0000-4000-8000-000000000010', 'Merchant Tools', true, 'partly', null),
    ('00000000-0000-4000-8000-000000000010', 'B2B SaaS', false, 'has', null),
    ('00000000-0000-4000-8000-000000000010', 'Tax Rules', false, 'partly', null),
    ('00000000-0000-4000-8000-000000000011', 'Fintech', true, 'has', null),
    ('00000000-0000-4000-8000-000000000011', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000011', 'B2B SaaS', true, 'has', null),
    ('00000000-0000-4000-8000-000000000011', 'B2B Usage Pricing', true, 'missing', null),
    ('00000000-0000-4000-8000-000000000011', 'Stakeholder Management', false, 'has', null),
    ('00000000-0000-4000-8000-000000000012', 'Payments', true, 'has', null),
    ('00000000-0000-4000-8000-000000000012', 'Roadmapping', true, 'has', null),
    ('00000000-0000-4000-8000-000000000012', 'Stakeholder Management', true, 'has', null),
    ('00000000-0000-4000-8000-000000000012', 'SQL & Funnel Analytics', true, 'missing', null),
    ('00000000-0000-4000-8000-000000000012', 'Marketplaces', false, 'partly', null)
  ) as sample (job_id, name, must_have, result, proof);
end
$$;

select count(*) as sample_jobs_copied from app.jobs where id::text like '00000000-0000-4000-8000-%';
