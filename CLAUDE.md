# Brewline (working name)

A job search and coffee chat tracker that anyone can sign up for, using Google sign-in. It is also a product management portfolio piece, so explain key choices in plain language.

## Read first
- `project-plan.docx`: features, match formula, rules
- `design/design-system.md`: colors, type, spacing, shapes. Follow it exactly.
- `design/screens/`: the chosen screens. `Main.dc.html` is Home. They are static references to match, not production code. They load a `support.js` that is not included, so read the markup rather than running them.
- `design/design-brief.pdf`: original reference screenshots. Where they differ from `design/screens/`, the screens win. Its status colors are out of date; use the table in `design/design-system.md`.

## Rules
- Never log in to LinkedIn, scrape it, or send messages for the user.
- Match % is a fixed formula over the skills, years of experience and responsibilities in the full job post: must-haves count double, including required years; nice-to-haves and responsibilities count once; has it = full, partly = half, missing = zero. For years, half of what is asked is partly. `lib/resume/experience.ts` adds up years from job dates; never ask the AI to.
- Never show scoring math such as "2×", points or "has it / partly / missing" to users. Do not label items as required either. Ask a question, offer Yes, Somewhat or No, and say that AI made the list and pre-filled answers from the resume. Never pre-fill No because something is not in the resume: leave it blank and ask.
- Never invent experience, news or replies. Show "not confirmed" when unsure.
- Each user's data (resume, jobs, contacts, notes, emails) is private to them. Enforce this in the database, not only in the UI.
- Signing in with Google and connecting Gmail are separate steps. The app must work without Gmail access.
- API keys live in `.env`, which is in `.gitignore`, and are used only on the server.
- Keep the app name in one place so it is easy to change.

## Setup
Next.js (App Router), React, TypeScript, MUI and Supabase. Vercel and a private GitHub repository are suggested, not final. Next.js 16 differs from older versions, so check `node_modules/next/dist/docs/` before using its APIs.

## Backend decisions
- The browser talks only to our Next.js server, never to Supabase.
- Supabase provides the PostgreSQL database and Google sign-in. Do not use its ready-made data API; keep it turned off and query the database from our server.
- A direct database connection can bypass row level security. Run user queries with a restricted role and the signed-in user's ID, so the database still enforces privacy. Test that one user cannot read another's data.
- Users add a job by pasting the text of the post. Reading screenshots comes later.
- Google Gemini's free plan reads each post and, with consent, the resume once (`lib/ai/gemini.ts`). On that plan Google may use the text and people may read it, so always run `lib/ai/redact.ts` first and tell the user before anything is sent. Never log the input or the answer.
- Never store a resume. Its contact details are removed in the browser, the user reads the result and ticks the consent box, the AI lists its insights (skills, jobs with employers and dates, degrees with schools, responsibilities), and the text is discarded. `resume_insights` keeps only each one's name, a short phrase from the resume as proof, and the employer or school (`lib/resume/resumeReading.ts`). That list is sent with each new job and each draft answer. Deleting it withdraws consent.
- Never trust the AI's answer. `lib/jobPost/jobReading.ts` keeps a detail only if the post contains it, and a "has" or "partly" only with a real quote from the saved proof. Everything else is "not confirmed" and the user answers it. The AI never sets the match %. It also writes the role summary: `lib/companyPrep/roleSummary.ts` drops any sentence with a number or name the post does not contain. `lib/companyPrep/whyAnswer.ts` also drops claims about the user that have no insight behind them.
- Before opening sign-up to the public: Google's free plan may not be offered to users in the EEA, UK or Switzerland, and its terms ask for no personal information. Move to the paid plan or block those regions.
- Never store screenshots. Read them in memory, send them to the AI for parsing, then discard them. Do not write them to disk, storage or logs. The text and details read from them are saved right away as a job that needs review, so the user can leave and finish later.

## Database
- The tables are defined in `supabase/migrations/`. Read those files for the exact columns.
- The user runs each file once in the Supabase SQL Editor. Never edit a file that has been run; add a new one named `YYYYMMDDHHMMSS_what_it_does.sql`.
- Tables live in the `app` schema, not `public`: `profiles` (school and degree), `jobs`, `job_skills` (one row per skill, years requirement or responsibility in a job, told apart by `kind`), `resume_insights` (one per user, only with consent), `contacts` (who to talk to about a job) and `ai_uses` (daily limit on AI use).
- The server connects as `app_user`, never as `postgres`, which skips the privacy rules. Query only through `queryAsUser` in `lib/server/db.ts`, which tells the database who is signed in. Take the ID from `requireUser()`, never from the browser. Without it, queries return no rows.
- Always pass values as query parameters. Never build SQL from text.
- Every new table needs a `user_id`, row level security, a policy for `app_user` with both `using` and `with check`, and a grant. A table linked to a job uses the key `(job_id, user_id)`, so it cannot be attached to another user's job. Add each new table to `supabase/scripts/test_privacy.sql`, which the user runs in the SQL Editor.
- Pages read through `lib/data/tracker.ts`. Changes are server actions, kept beside the page that uses them, such as `app/(app)/jobs/[jobId]/actions.ts`. Slow AI and news requests are in `prepActions.ts`, and contacts in `contactActions.ts`. Each one calls `requireUser()` and checks its input, because anyone can call it directly.
- Company news is saved in `jobs.news`, found by Exa (`lib/server/exa.ts`, key `EXA_API_KEY`) only when the user asks. Send only the company name, and keep only recent headlines that name it (`lib/companyPrep/companyNews.ts`). Google News is only a link.
- People to talk to about a job are in `contacts`. A null `status` means the user has only found them (`PotentialContact`); any status means they messaged them, so they are a coffee chat. Someone stays in one row from found to replied, and anyone with a status must be `saved`. The user records each step: "Reached Out" sets `reachedOut` and `reached_out_at`, and the status chip (`features/chats/ContactStatus`) sets any status, or null to move them back to saved (`setContactStatus`, `lib/contacts/coffeeChat.ts`). "Log Outreach" adds someone already messaged (`addContact`), and `setContactNotes` saves the user's private notes. Each person has a page at `/chats/[contactId]` (`features/contactDetails`). "Check Email" only opens a search in the user's own Gmail (`getGmailSearchUrl`): the app cannot see emails. `lib/contacts/contactSearch.ts` finds them with Exa, only when the user asks. The first search is for people who share a school or past employer with the user (`lib/contacts/background.ts`), so it sends those names with the words in the search box, never the user's own name. Schools are searched twice, with those words and with only the company, because a role and city hide many people from the same school. "Include Everyone" sends only the words. Keep only people whose profile names the company, and never guess a gender or show a photo. Each search deletes the ones not saved. Exa's results include public LinkedIn profiles from its own index. Our app never opens LinkedIn or Google itself: they are links, and the user can type in who they find. Google's search API is closed to new customers, and the terms of Gemini's Google Search do not allow saving its results or mixing them with others.
- Updates and Next Up do not read the database yet. `tracker.ts` shows made-up ones, and some made-up coffee chats beside the real ones, only for jobs copied by `supabase/scripts/copy_sample_jobs.sql`, which have fixed IDs (`lib/data/sample/sampleLinks.ts`). Never show them for a real job.
- `jobs.updated_at` is the last activity shown to the user. It changes only with the columns named in its trigger, so add a new column there only when changing it counts as activity.
- Do not store the match %. Calculate it from `job_skills`.
- Null means "not confirmed". A skill with a null `result` gives no match %, and a job cannot be saved from review until every item is answered.
- `jobs.full_description` keeps the job post without its clutter, and the user can open it from the job page. The original paste is not kept: `review_text` shows it only until the job is saved. When a job is added, the AI sorts its lines into headings, lists, paragraphs and clutter (`lib/jobPost/postLayout.ts`), and our code saves the text with "## " before headings and "- " before list items. It answers with line numbers only, never text, and lines about pay or a listed skill are never hidden. `lib/jobPost/postClutter.ts` holds the few fixed rules for site text the AI tends to miss. `lib/jobPost/postFormat.ts` turns the marks into headings and lists. `jobs.source_url` is the optional link to the original. Check it with `lib/job/jobLink.ts`; never open it from the server.
- A newly added job is stored privately with `needs_review` true until the user confirms it. `review_text` holds its highlighted text and must be cleared on save. Discard deletes the job, after asking the user to confirm.

## Code conventions
- React function components only, no classes.
- Use a ready-made MUI component before building one.
- Keep styling out of components: no `sx`, and no `style` except to pass a changing value as a CSS variable. Styles go in a `*.module.css` file beside the component.
- Give each element its own class, named for its role (`.statusLabel`, `.dot`). Shared components accept `className` and combine it with `clsx`.
- No hex colors outside `theme/theme.ts`. Use the MUI variables for colors, `theme/tokens.css` for spacing, corners, type and motion, and `data-tone` (`theme/tones.css`) for color sets. The `avatar` colors are only for `ContactAvatar`.
- Reuse what is there for motion: `CountUp` for numbers, `LoadingLines` for text on its way, `PageLoading` for a page's `loading.tsx`, and MUI's `loading` on the button that was pressed. Use the `--duration-*`, `--ease-*` and `--shadow-hover*` tokens, and follow the motion rules in `design/design-system.md`.
- Lists filtered by status use `StatusFilter`. A status the user can change uses `StatusChip`, through `JobStatusChip` or `ContactStatus`. Other small choices use `SegmentedControl`.
- Desktop first. Use flexible grids and avoid fixed page widths, so phone layouts can be added with media queries.
- Folders: `components/ui` for general pieces, `components/layout` for the page frame, `features/<area>` for screen-specific parts, and `lib/` for logic with no UI, with tests. `components/ui` is grouped by use (`actions`, `cards`, `charts`, `feedback`, `inputs`, `labels`), and `features/jobDetails` by tab. In `lib/`: `ai` (Gemini and what protects the user from it), `job`, `jobPost` (reading and tidying a post), `companyPrep` (summary, news, interview answer), `contacts` (finding who to talk to, and next steps), `resume`, `data` (reads and writes), `server` (sign-in, database, keys, Exa) and `utils`. Put a new file in one of these, not loose in `lib/`. Before writing a helper, check `lib/utils/text.ts`, `lib/utils/percent.ts`, `lib/job/match.ts` and `lib/utils/textSearch.ts` for one to reuse. Keep calculations out of components, pages and actions.
- The landing page (`app/welcome`, `features/landing`) is what signed-out visitors see at `/`: `proxy.ts` shows it there without changing the address. Signed-in users get Home. Its "Join Now" buttons only link to `/sign-in`. Its companies, people and emails are made up and it says so. Email updates are marked "Coming Soon" until Gmail works. Never promise there what the app cannot do. Its movement uses `features/landing/motion` and must keep the pause button and the finished state for reduced motion.
- Pages load data through `lib/data/tracker.ts`. Calculate totals and percentages from the data; do not type them in.
- Comments explain why, or how to use something. Do not describe what the code already shows.
- Before finishing, run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`.
