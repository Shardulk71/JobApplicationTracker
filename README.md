# Brewline (working name)

A job search and coffee chat tracker.

## Run it

1. Install Node.js 24 or later, then run `npm install`.
2. Copy `.env.example` to `.env` and fill in the values (see below).
3. Run `npm run dev` and open http://localhost:3000.

## Set up Google sign-in

1. Create a project at [supabase.com](https://supabase.com). Turn off the Data API, since only our server reads the database. Copy its URL and publishable key into `.env`.
2. In Supabase, open Authentication, then the Google provider. Copy the callback URL shown there.
3. In [Google Cloud Console](https://console.cloud.google.com), set up the consent screen, then create an OAuth client of type "Web application". Add the callback URL from step 2 as an authorized redirect URI.
4. Paste the Google client ID and secret into the Google provider in Supabase and turn it on.
5. In Supabase, under Authentication, URL Configuration, add `http://localhost:3000/auth/callback` as a redirect URL.
6. Restart the app.

Do not add Gmail permissions here. Connecting Gmail will be a separate step.

## Set up the database

1. In Supabase, open SQL Editor. Run each file in `supabase/migrations/` once, oldest first.
2. In a new query, run `alter role app_user with password 'your-long-password';` with your own password. Do not save it in any file except `.env`.
3. Copy the Transaction pooler address from Connect into `DATABASE_URL` in `.env`. Change the username from `postgres.` to `app_user.` and use the password from step 2.
4. Run `supabase/scripts/test_privacy.sql`. It should say `ALL PASSED`.
5. Optional: to try the app with sample jobs, sign in once, then follow the notes in `supabase/scripts/copy_sample_jobs.sql`.

## Set up the AI

Create an API key in [Google AI Studio](https://aistudio.google.com) and add it to `.env` as `GEMINI_API_KEY`. On the free plan, Google may use what it reads to improve its products, so the app removes contact details first and asks users to consent before their resume is sent.

## Where things are

| Folder | What it holds |
| --- | --- |
| `app/` | Pages and sign-in routes |
| `components/ui/` | General reusable components, each with its own CSS file |
| `components/layout/` | Header, page width and headings |
| `features/` | Parts that belong to one area, such as Home, sign-in or the landing page |
| `theme/` | Colors, fonts, spacing and MUI settings |
| `lib/` | Logic with no UI, in folders by topic, such as `job` and `ai`, plus sample data |
| `supabase/migrations/` | SQL files that create the database tables and privacy rules |
| `supabase/scripts/` | SQL to run by hand: the privacy test and sample jobs |
| `design/` | Design system and reference screens |

## Checks

`npm run typecheck`, `npm run lint`, `npm test`, `npm run build`
