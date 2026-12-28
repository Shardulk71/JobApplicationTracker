# Brewline (working name)

A job search and coffee chat tracker that anyone can sign up for, using Google sign-in. It is also a product management portfolio piece, so explain key choices in plain language.

## Read first
- `project-plan.docx`: features, match formula, rules
- `design/design-system.md`: colors, type, spacing, shapes. Follow it exactly.
- `design/screens/`: the chosen screens. `Main.dc.html` is Home. They are static references to match, not production code. They load a `support.js` that is not included, so read the markup rather than running them.
- `design/design-brief.pdf`: original reference screenshots. Where they differ from `design/screens/`, the screens win.

## Rules
- Never log in to LinkedIn, scrape it, or send messages for the user.
- Match % is a fixed formula: must-have skills count double; has it = full, partly = half, missing = zero.
- Never invent experience, news or replies. Show "not confirmed" when unsure.
- Each user's data (resume, jobs, contacts, notes, emails) is private to them. Enforce this in the database, not only in the UI.
- Signing in with Google and connecting Gmail are separate steps. The app must work without Gmail access.
- API keys live in `.env`, which is in `.gitignore`, and are used only on the server.
- Keep the app name in one place so it is easy to change.

## Suggested setup (not final)
Next.js, Supabase and Vercel, with a private GitHub repository.
