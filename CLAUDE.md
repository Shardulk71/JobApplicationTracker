# Brewline (working name)

A job search and coffee chat tracker that anyone can sign up for, using Google sign-in. It is also a product management portfolio piece, so explain key choices in plain language.

## Read first
- `project-plan.docx`: features, match formula, rules
- `design/design-system.md`: colors, type, spacing, shapes. Follow it exactly.
- `design/screens/`: the chosen screens. `Main.dc.html` is Home. They are static references to match, not production code. They load a `support.js` that is not included, so read the markup rather than running them.
- `design/design-brief.pdf`: original reference screenshots. Where they differ from `design/screens/`, the screens win. Its status colors are out of date; use the table in `design/design-system.md`.

## Rules
- Never log in to LinkedIn, scrape it, or send messages for the user.
- Match % is a fixed formula: must-have skills count double; has it = full, partly = half, missing = zero.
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
- Never store screenshots. Read them in memory, send them to the AI for parsing, then discard them. Do not write them to disk, storage or logs. Save only the details the user confirms.

## Code conventions
- React function components only, no classes.
- Use a ready-made MUI component before building one.
- Keep styling out of components: no `sx`, and no `style` except to pass a changing value as a CSS variable. Styles go in a `*.module.css` file beside the component.
- Give each element its own class, named for its role (`.statusLabel`, `.dot`). Shared components accept `className` and combine it with `clsx`.
- No hex colors outside `theme/theme.ts`. Use the MUI variables for colors, `theme/tokens.css` for spacing, corners, type and motion, and `data-tone` (`theme/tones.css`) for color sets.
- Desktop first. Use flexible grids and avoid fixed page widths, so phone layouts can be added with media queries.
- Folders: `components/ui` for general pieces, `components/layout` for the page frame, `features/<area>` for screen-specific parts, and `lib/` for logic with no UI, with tests.
- Pages load data through `lib/data/tracker.ts`, which returns sample data until the database is ready. Calculate totals and percentages from the data; do not type them in.
- Comments explain why, or how to use something. Do not describe what the code already shows.
- Before finishing, run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`.
