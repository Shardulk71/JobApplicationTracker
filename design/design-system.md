---
name: "Brewline — Daylight Slate"
description: "A calm, editorial Material Design 3 light-mode system for Brewline, a PM-first job search and coffee chat CRM."
---

## Overview

Brewline ("Daylight Slate") is built for product managers running a high-volume, high-craft job search. The interface feels calm, structured, and editorial—never like a cluttered spreadsheet or a generic SaaS dashboard. It pairs generous whitespace, crisp typographic hierarchy, and Material Design 3 tonal surfaces with purposeful color accents so the user can scan application statuses, JD match scores, and coffee chat replies at a glance.

## Colors

The palette uses a slate-blue primary (`#3A6287`) for focus and navigation, a warm terracotta secondary (`#98482E`) for urgent follow-ups and skill gaps, and a forest-sage tertiary (`#2F6B4F`) for positive outcomes like offers, referrals, and synced states. Surfaces step subtly from cool slate (`#F7F9FC`) to pure white (`#FFFFFF`) and soft tonal containers (`#EFF3F8`, `#E7ECF4`). Never use color as the sole status signal; always pair it with a colored dot, uppercase monospace label, or icon.

```yaml
colors:
  primary: "#3A6287"
  on-primary: "#FFFFFF"
  primary-container: "#D6E8FC"
  on-primary-container: "#123859"
  secondary: "#98482E"
  on-secondary: "#FFFFFF"
  secondary-container: "#FFE0D6"
  on-secondary-container: "#6F2A14"
  tertiary: "#2F6B4F"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#D6F5E3"
  on-tertiary-container: "#164530"
  error: "#A83836"
  on-error: "#FFFFFF"
  error-container: "#FFDAD7"
  on-error-container: "#6E0A12"
  violet: "#654A8E"
  on-violet: "#FFFFFF"
  violet-container: "#EBE1F8"
  on-violet-container: "#3A2560"
  amber: "#8A5B00"
  on-amber: "#FFFFFF"
  amber-container: "#FFEAC2"
  on-amber-container: "#523500"
  orange: "#9A4A00"
  on-orange: "#FFFFFF"
  orange-container: "#FFDDB3"
  on-orange-container: "#5C2C00"
  neutral: "#A3AEBC"
  surface: "#F7F9FC"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#EFF3F8"
  surface-container: "#E7ECF4"
  on-surface: "#1E242B"
  on-surface-variant: "#5B6470"
  outline-variant: "#D1D8E2"
```

### Status colors

A status color has the same meaning for jobs and coffee chats, so people only learn it once. Colors move from cool to warm to green as things progress.

| Color | Meaning | Jobs | Coffee chats |
| --- | --- | --- | --- |
| Neutral `#A3AEBC` | Not started | Saved | — |
| Blue `#3A6287` | Waiting | Applied | Reached Out |
| Violet `#654A8E` | Talking | Screening Call | In Talks |
| Amber `#8A5B00` | Meeting stage | Interviewing | Agreed to Chat |
| Green `#2F6B4F` | Great outcome | Offer | Offered to Refer |
| Red `#A83836` | Closed | Rejected | Declined |

- "Needs review" is orange `#9A4A00` on `#FFDDB3`, and nothing else uses this orange. It is square and filled because it asks the user to act. A status the user can change is a round chip in its color with an icon and a small arrow. In lists that only show it, it is a dot and text.
- Skill answers are green for Yes, amber for Somewhat and red for No. The review buttons use muted shades (`--tone-shade`). Tags on the job page use the soft containers.
- Apart from skill answers, violet and amber are for statuses only. Never use them for buttons, links or decoration.
- Always show the written status label with its color.
- Neutral is for bars and the dots in their legend. Use `on-surface-variant` for the Saved label and its dot everywhere else.

### Avatar colors

Bright colors used only for the characters in Find People. They have no meaning, so never use them for statuses, buttons or text.

| Name | Background | Character |
| --- | --- | --- |
| Coral | `#FFE1D9` | `#FF8A6B` |
| Sun | `#FFF0C2` | `#FFC23D` |
| Mint | `#D4F5E6` | `#3CC796` |
| Sky | `#D9EEFF` | `#4FADF2` |
| Grape | `#E9E0FF` | `#9C7BF0` |
| Pink | `#FFE0EE` | `#F77FB3` |

## Typography

Three Google Font families establish clear hierarchy: **Plus Jakarta Sans** for display headings, job titles, and metric numerals; **Inter** for body copy, email summaries, and UI controls; and **JetBrains Mono** for status tags, counts, match percentages, and timestamps. Icons use **Material Symbols Outlined** (`FILL 0, wght 400, GRAD 0, opsz 20`).

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-mono:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop screens use a centered fixed-max-width container (`1160px`, `24px` horizontal padding) over a 12-column grid with `24px` (`gap-6`) gutters. A strict `4px` / `8px` spacing rhythm governs internal card padding (`24px` on major bento cards, `20px` on compact cards) and list row dividers. Never nest rectangular bordered boxes inside cards; separate internal rows with `1px` hairline dividers (`outline-variant` at 50% opacity) and clean whitespace.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Pages have soft light behind them: large, still glows of pale blue, terracotta and sage at the edges (`theme/globals.css`). Cards are see-through glass on top of it (`--glass-card`, `--glass-edge`), with a very soft shadow (`--shadow-glass`), so hierarchy comes from layers rather than heavy drop shadows. Small cards in a grid or row also have a diagonal sheet of light that slides across on hover (`glassSheen`); large panels do not. People who ask their device for less transparency get solid cards. Shadows get deeper only on hover: `--shadow-hover` for job and contact cards, `--shadow-hover-soft` for large panels and solid buttons. The page ground sits on `surface` (`#F7F9FC`), primary cards are white glass with a bright `1px` edge instead of a grey border, and secondary or spotlight panels use `surface-container-low` (`#EFF3F8`) or `primary-container` at 55% opacity. The sticky top header (`--glass-bar`) and the notice at the bottom (`--glass-notice`) are frosted: see-through, with blur. Urgent or prioritized items may use a `4px` left accent border (`border-l-4`) instead of heavy box shadows.

## Shapes

Shape language differentiates UI roles so controls never look monotonous:
- **Top Navigation:** Full-height underline tabs (`border-b-2`), never pills.
- **Small Choices:** A compact segmented control (`8px` corners) on a soft background, with the selected option in white. Used for answers inside cards and forms, such as Yes, Somewhat or No. A filter in a card header, as in Recent Updates, is a small version of the Status Filter rail instead: fully round, with the selected option as a white glossy pill.
- **Status Filter:** On My Jobs and Coffee Chats: a thin `6px` bar of separate rounded pieces on a light track, one per status in its status color, above a soft bordered rail with fully round ends and equal-width options. The selected option is a pill in the light version of its status color, with dark text. It looks glossy and slightly raised: lighter at the top, with a thin border and small soft shadow in the same color. "All" is white with a grey border. The rail itself stays flat. Never use black for a selected option. Counts are in small mono type. A status with something in it has a dot and count in its status color; one with nothing is grey with no dot. Use the short status names. On narrow screens the options wrap.
- **Job Page Tabs:** Overview (summary and match), Full Job Post, and Company & Prep, with the people card always beside them and the Reached Out card always below. If the user saved a link to the post, "Original link ↗" sits at the right of the tabs. The open tab is the same glossy chip as in the Status Filter, in light blue, and slides the same way. This replaces the single long card in `design/screens/Option1-Job.dc.html`. The Full Job Post tab has no title or buttons, only the tidy post. The role summary is 4 to 5 lines and says AI wrote it. Do not add a resume proof line: the skill colors already show it. Use tabs for views of one thing, and a segmented control to filter a list.
- **Company & Prep:** Company summary, "In the News", then the "Why do you want to work here?" box. "Draft My Answer" is the only solid button; the rest are text buttons. The sparkle icon marks buttons that make AI write something ("Generate Summary", "Draft My Answer"). "Find News" has the search icon. Headlines are links in the dark text color, underlined on hover, so blue stays for buttons.
- **Job Status:** The same chip and row of steps as Coffee Chat Status (`StatusChip`), below the title on job cards and beside it on the job page: Saved, Applied, Screening, Interview, Offer, Rejected. The title and company stay on one line each, so the chips line up. The notice offers Undo.
- **Match Ring:** On job cards it takes the status color. Elsewhere it is blue.
- **Status Indicators:** Colored dot + uppercase monospace label (`● OFFER`, `● INTERVIEWING`), never pill chips.
- **Skill / Keyword Tags:** Compact square-ish tags (`rounded-md`, `6px`).
- **Primary CTAs:** Material 3 squircles (`rounded-2xl`, `16px`).
- **Bento & Content Cards:** Generous rounded containers (`rounded-[24px]` to `rounded-[28px]`).
- **Contact Avatars:** In Find People, on Coffee Chats and on a person's page, `ContactAvatar` shows a small colorful character, picked from the name so it never changes. Recent Updates still uses round badges with initials in the status color. Characters blink and bob gently, and none suggests a gender, because we do not know it. Never show profile photos.
- **Reached Out Card:** Below the job details, as wide as they are. Two people at a time on light grey glass cards with no border: the same `24px` corners as job cards, a soft gradient, a bright edge, a soft shadow and a diagonal sheet of light. On hover the card lifts `3px`, without growing, and the light slides across. Above them are round arrows and a page number beside the title, and "Log Outreach" at the right for someone the user already messaged. Each card has the name (a link to their profile), their role, when the message was sent ("Sent 2d ago") in small gray text, and a status chip, which is the only status color on the card. Then "Add Notes" or "View Notes" and "Check Email ↗" under a thin line. "Check Email" searches for the person in the user's own Gmail.
- **Coffee Chat Details:** A page for one person, with the same top bar as a job page. Their notes in full at the left. At the right: the status chip, the job (a link), when the message was sent, what they have in common, "Open Profile ↗" and "Check Email ↗".
- **Coffee Chat Status:** A round chip in the status color with a small arrow, on the Reached Out card and Coffee Chats. On Coffee Chats it sits below the name and role, with the time at the top right, and has the icon of its status. No line of text repeats the status. The name and role stay on one line each, so the chips line up across cards. Below are "Add Notes" or "View Notes" and "Open Details →". It is the only way to change a status. Pressing it opens the steps in one row, joined by a line: Reached Out, In Talks, Agreed, Referral, Declined, each a round icon in its color with its short name, and "Back to Saved" below for someone marked by mistake. The line draws itself and the icons pop in one after another (`50ms` apart). An icon grows a little on hover, and the picked one fills with its color before the row closes. A notice offers Undo.
- **People Card:** Flips like the card on Home. The front is Find People, with results the user has not saved. The back is Saved People. The flip button shows how many are saved. Saving someone moves them to the back and a notice says so. Both sides use the same row: "Open Profile" and the remove button at the top right, then a save icon and a "Reached Out" button below. The save icon is filled for saved people, and pressing it again moves them back. "Reached Out" moves the person to the Reached Out card, and the notice offers Undo. People the user has messaged are in the Reached Out card. Always use the words "Reached Out" for this step.
- **Find People:** Lists only those who share a school or past employer with the user. An `InfoTip` beside the title says why they are there and names the places, and "Include Everyone" below the list widens the search. The search box fills the list in the card, and "LinkedIn" and "Google" links, each with its logo, open the same search there, always with the user's schools and past employers, because those results cannot be shown in the app. The search box has its own line, so the user can see everything that will be sent, with a full-width solid button below. "Add Someone" is for people found there. Everyone goes in one list without duplicates, those with the most in common first. The card is never taller than the screen: the list scrolls inside it and the search stays in view. Tick only what a profile confirms and the user did not already search for: "Same school", "Same past company" or "Same city". For someone who left the company, say so after their role, without a tick.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  card: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and understated. Hover and filter transitions complete in `100ms`–`150ms`. The Home screen's Pipeline Velocity card supports a smooth 3D Y-axis flip (`550ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) to reveal the Coffee Chat Funnel graph in place. The people card on a job page uses the same flip. Always respect `prefers-reduced-motion` and animate only `transform`, `opacity` and hover shadows, plus the one-time chart reveals below. Nothing loops except loading states and the avatar characters. The landing page is the one exception, described below.

- **Cards in a grid** lift 2px and grow 1% on hover, and appear one after another (at most 120ms apart in total). Large panels never move or grow, because they hold forms and lists.
- **Numbers and charts** count up or fill once when they appear (`1600ms`, `cubic-bezier(0.4, 0, 0.2, 1)`). Small match rings fill but do not count, because a page can have many.
- **Selected option in a filter, tab bar or small choice** slides to the new option (`500ms`, same easing as the charts), passing behind the text. The first time something is chosen it just appears.
- **Buttons** press in slightly, and an arrow moves 3px on hover.
- **Avatar characters** blink and bob by 1.5px every 5 seconds, each starting at a different moment.
- **Loading:** a spinner in the button that was pressed, with words that say what is happening, and grey lines where AI text, news or people will appear. Page placeholders wait `200ms` so fast pages do not flicker.
- **Landing page** (`features/landing`, seen only when signed out) is animated like an advert. Its stories play by themselves while on screen, so visitors do not have to scroll far, and its headings are larger and its colors brighter than in the app. A pause button is always visible. With reduced motion, or without JavaScript, every section shows its finished state.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  card-flip:
    duration: 550ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is concise, direct, and outcome-oriented. Headings use title or sentence case without punctuation. Every job card and coffee chat card displays a single-line Gmail/outreach summary (e.g., *"Offer packet received from Linear Recruiting"*, *"Agreed to coffee chat (Thu 2:00 PM)"*, *"Offered to refer & shared panel tips"*). Action buttons name the exact outcome (*"Open Job →"*, *"Find People"*, *"Review Offer"*, *"Prep Notes"*). Match scores are framed honestly as **"Match with this job post"** (or **JD Match %**), never as a prediction of getting hired.
