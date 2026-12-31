# CMM Manager — Project Log

Living context document. Read this first when picking the project back up in
a new session. It covers what the project is, decisions made (and why), the
plan, and a running log of what has been done.

> **Rules for AI assistants (carried over from the user's SevaBoard project):**
> - Never read or open `.env` files (they will hold real credentials). If
>   something env-related needs debugging, ask the user to confirm
>   values/format themselves.
> - Before any tool call that reaches outside this project folder (home
>   directory, AppData, global caches, global installs), explain in one
>   sentence *why* before making the call.
> - The user is learning: explain code as you write it, and keep this log
>   up to date. Be honest about what has and hasn't been verified.
> - The user does their own git init/commits/pushes. Don't commit unless asked.
> - Ask clarifying questions rather than assume; go step by step.

## 1. What this is

A simple web app (installable PWA, mobile-first) for a Chinmaya Mission
committee. One committee member asked for it. Working name: **CMM Manager**
(placeholder; may become something like "C3M"). No native app (no Mac, small
budget), so everything uses free tiers.

### Pain points it addresses

1. Meeting items get discussed but never formally captured (who is doing what).
2. Agendas are not visible or prioritized before meetings.
3. Projects (e.g. the Yagna) have no simple shared view; a Gantt-style
   timeline was asked for.
4. Part-time people get blocked by logins and non-mobile screens (CMM 365).
   If someone can't get in within ~10 seconds on a phone, the tool fails.

### The requester's raw notes

- Projects like the Yagna, with a Gantt chart in an easy visual format
- A register of actions, like a Jira board but simpler, cleaner, easy to share
- Formalize items discussed in meetings: add agenda items (update, who is
  doing what, just for noting) so people can read before the meeting;
  prioritize items; an agenda tracker
- Microsoft Forms level of simplicity for filling in meeting details
- Must be mobile friendly

## 2. Scope decisions

- **Committee only for now.** The Volunteer tier is deferred (decided
  2026-12-24). Build for the requester and his team (5-10 people, maybe
  more). Tiers when auth is built: Admin and Committee.
- **Demo first.** Before any backend, build a front-end-only clickable
  prototype with realistic fake data, to get his feedback and learn how he
  works. He was promised a few sample images (mobile + desktop) showing the
  design and features.
- **Hosting is undecided.** To be revisited as the project grows. A static
  demo site never sleeps, so it avoids the slow-first-load problem of free
  servers that sleep when idle (that only matters once there's a backend).
- **Don't build for hypotheticals.** Lesson from SevaBoard, whose
  multi-event support was built for a Diwali plan that never happened.

## 3. Tech stack

**Now (demo):** React 19 + TypeScript + Vite 8, Tailwind CSS v4, React Router,
lucide-react icons, date-fns, Fontsource fonts. ESLint 10 (chosen over oxlint:
same tool as SevaBoard, bigger ecosystem and more help available; oxlint's
speed advantage doesn't matter at this size). Fake data in one typed folder
shaped like the planned data model.

**Later (after his feedback):** Node + Express + TypeScript server;
PostgreSQL on Neon via Prisma; Resend for email; one repo with `client/` and
`server/`. Prisma migration workflow: edit `schema.prisma` -> `prisma migrate
dev --name x` (writes + applies SQL) -> commit the migration -> production
uses `prisma migrate deploy`. Use a Neon `dev` branch so experiments never
touch `main`. Neon gives a pooled string (app runtime) and a direct string
(migrations). Check current Prisma docs when installing; major versions
changed config/generator setup.

**Auth (later, hand-rolled as a learning goal):** admins log in with email +
password; others via invite link / magic link (password optional); one-time
hashed expiring tokens; Session rows in the DB with the id in an httpOnly
cookie; argon2; login rate limiting; `requireRole` middleware.
**Key difference from SevaBoard:** there is no Supabase RLS here, so access
control lives in Express middleware. A route missing `requireRole` is a real
hole; check this on every route.

**Planned data model (first draft):** User, Invite, Session, LoginToken,
Meeting, AgendaItem (type: update/decision/FYI; priority; raised by), Action
(optional link to AgendaItem and Project; owner, due date, status
Tasks/Ongoing/Completed/Rejected; owner and due date optional), Project, Milestone. Anyone assigned an action must be a
User.

## 4. Design direction: "Warm paper" (theme A, chosen by the user)

Reads like a well-made printed agenda. Calm, scholarly, mobile-first.

- **Palette (from the committee, 2026-12-27): orange, white, black and red.**
  White/off-white surfaces, near-black text, orange as the primary accent,
  red for alerts / overdue / high priority. Orange on white is below WCAG AA
  for small text, so orange is used for fills and large text, with a deeper
  orange (or black) for small text.
- The first draft of this theme used cream / ink-blue / terracotta / saffron.
  That is **superseded** by the palette above; only the calm printed-agenda
  feel carries over.
- Headings: Fraunces (serif). Body: Inter.
- Light and dark (charcoal) modes; see Session 2, part 4. SevaBoard's navy/saffron dark theme is
  deliberately NOT reused, so the two don't blur together.
- Hand-styled components (cards, chips, tabs); no shadcn for now, since a
  stock look works against "unique". Bring in accessible primitives when
  forms arrive.
- Navigation, same on desktop and phones: a fixed top bar (menu button + wordmark on the left, current page
  name in the middle, who's logged in on the right) and a left sidebar that
  can be collapsed with the menu button.
- Mobile Home leads with "my actions" (the 10-second goal). Projects
  use the same Gantt chart on both; phones slide it sideways.

Colour tokens are defined once in `client/src/index.css` under `@theme` and
used as Tailwind utilities (`bg-brand`, `text-ink`, ...). Brand orange was
**measured from the Chinmaya Mission wordmark** the user shared (pixels
clustered at `#ED640A`–`#F4670A`):

| Token | Hex | Use |
| --- | --- | --- |
| `paper` | `#fbfaf8` | page background |
| `paper-raised` | `#ffffff` | cards |
| `ink` | `#161616` | main text (near-black) |
| `ink-muted` | `#5c5c5c` | secondary text |
| `line` | `#e7e3dd` | borders, dividers |
| `brand` | `#f0650a` | orange: buttons, highlights, progress, large text |
| `brand-deep` | `#b34700` | darker orange for SMALL text |
| `brand-soft` | `#fff1e6` | pale orange backgrounds |
| `danger` | `#c8281e` | red: overdue, high priority, errors only |
| `danger-soft` | `#fdecea` | pale red backgrounds |

**Button style (user's decision, updated 2026-12-28):** orange `brand` fill,
12px corners, bold white text, **no outline on the button or the text**
(`components/buttonStyles.ts`). A black outline around the letters was tried and
rejected as ugly.

Contrast notes (computed, not tested with a tool): white text on `brand` is
only ~3.2:1, below the usual 4.5:1 target for small text (near-black text on
`brand` would be ~6.6:1). The user was told and chose white-on-orange anyway.
If it ever reads poorly on a phone, the fix is a slightly deeper orange for
buttons only. Use `brand-deep` (~5.5:1 on white) when orange text is small.
`danger` on white is ~5.6:1. These are my starting values; the user may
tweak them.

### Sample screens to produce for the requester (7)

| # | Mobile (390px) | Desktop (1440px) |
|---|---|---|
| 1 | Home: my next actions, then next meeting | Dashboard: next meeting, my actions, project progress, recent agenda items |
| 2 | Agenda to read before the meeting (cards with type + priority) | Meeting page: agenda list left, item detail right |
| 3 | Action register: one status at a time, via tabs | Action board: Tasks / Ongoing / Completed / Rejected columns |
| 4 | Same Gantt chart, slides sideways with the names fixed | Gantt: horizontal bars across weeks or months |

Screenshots are taken from the real running app via browser DevTools device
mode. Sample data uses invented names, the Yagna as the sample project, and a
weekly committee meeting.

## 5. Questions for the requester (ask while he clicks through the demo)

- How does a meeting run today, from who builds the agenda to who writes notes?
- How far ahead should agendas be visible?
- Who sets priority?
- What counts as an action, and who closes it?
- How do people get reminded?
- Which devices do they actually use?
- Are Tasks / Ongoing / Completed / Rejected the right statuses?

## 6. Open items

- Branding: no logo exists. The palette is orange / white / black / red (see
  section 4). Placeholder text wordmark until a logo exists.
- Final product name (placeholder "CMM Manager") and tab labels may change;
  both are centralised (see Session 1, Step C).
- Volunteer tier, notifications (.ics invites, web push), and hosting are all
  deferred.

## 7. Implementation log

### Session 1 — Planning and Vite scaffold (2026-12-24 to 2026-12-27)

- Read the user's SevaBoard docs for context and working style; agreed which
  rules carry over (see the top of this file).
- Decided: committee-only scope, demo-first, theme A, ESLint, folder name
  `client/` (matches the original `client` + `server` plan).
- Learned: running `npm create vite@latest client -- --template react-ts`
  from PowerShell drops the `--` separator, so npm swallows `--template` and
  Vite generates the wrong template. The user ran `npm create vite@latest
  client` themselves and picked React + TypeScript from the menu instead.
- The user generated the Vite React TS template into `client/` and installed
  its dependencies. At this point it is the **untouched template**: demo
  code still in place, no Tailwind, no routing, nothing run or verified yet.
  Template versions: React 19.3, Vite 8.4, TypeScript 6.0, ESLint 10.
- Palette confirmed by the user: orange, white, black, red (replaces the
  first-draft cream/ink-blue theme; see section 4).
- **Scaffold Step A (clean the template) done:** deleted `App.css`,
  `src/assets/*`, `public/favicon.svg` and `public/icons.svg`; replaced
  `App.tsx` with a plain placeholder; emptied `index.css`; set the page
  title to "CMM Manager" and removed the favicon link (no favicon until we
  have a real icon). `npm run build` (tsc + vite build) and `npm run lint`
  both pass. The page has not been looked at in a browser yet.
- A `.github/modernize/` folder appeared at the project root. It was not
  created by Vite or by us: it belongs to the VS Code extension
  `vscjava.migrate-java-to-azure` (GitHub Copilot app modernization) and is
  unrelated to this project. Its own inner `.gitignore` is `*`.

- **Scaffold Step B (design system) done:** installed `tailwindcss`,
  `@tailwindcss/vite`, `@fontsource-variable/fraunces`,
  `@fontsource-variable/inter`. `vite.config.ts` now has the Tailwind plugin
  and an `@` -> `src/` alias (mirrored by `paths` in `tsconfig.app.json`).
  `index.css` holds the palette and font tokens (section 4). `App.tsx` is a
  temporary "setup check" page showing the swatches, fonts, a button and two
  chips. Verified: `npm run build` and `npm run lint` pass; the dev server
  returns 200 and the served CSS contains the brand colour, Fraunces and the
  `bg-brand` utility. **Not yet eyeballed in a browser.**
- npm warned that two transitive packages (`hashery`, `hookified`, pulled in
  by the template's lint tooling) want Node >= 22.18; the user has 22.14.0.
  Only a warning: build and lint both work. Upgrading Node is optional and
  is the user's call (it's outside the project).

- **Scaffold Step C (structure + routing) done.** Installed `react-router`,
  `lucide-react`, `date-fns` (`date-fns` is installed but not used yet; it's
  for the screens). Structure under `client/src/`:
  - `lib/brand.ts` (`APP_NAME`) and `lib/navigation.ts` (`NAV_ITEMS`: the tab
    labels, paths and icons). Both are the single place to rename things;
    the only other spot is the static `<title>` in `index.html`.
  - `components/`: `Button` (orange / white text / black outline), `Wordmark`,
    `PageHeader`, `PlaceholderCard`.
  - `layout/`: `AppShell` (the frame; renders the current page via
    `<Outlet />`), `Sidebar` (desktop, `md` and up), `BottomNav` (mobile
    tab bar, with iPhone safe-area padding).
  - `pages/`: `HomePage`, `MeetingsPage`, `ActionsPage`, `ProjectsPage`
    (each a header + placeholder card), and `DesignPage` at `/design`, a
    small living style guide (not in the nav; delete when no longer useful).
  - `App.tsx` defines the routes; `main.tsx` wraps the app in
    `BrowserRouter`. Unknown URLs redirect to `/`.
  - The `data/` folder isn't created yet; it arrives with the first screen
    that needs fake data.
  - Verified: `npm run build` and `npm run lint` pass; the dev server returns
    200 for `/`, `/meetings`, `/actions`, `/projects`, `/design`. **Not yet
    eyeballed in a browser** (layout at phone vs desktop width, active tab
    highlighting, the button style).
  - Tab labels (Home, Meetings, Actions, Projects) and the "CMM Manager"
    wordmark were confirmed by the user for now, but may be renamed later.
- Note for hosting later: this is a single-page app with real URLs
  (`/meetings`), so a static host needs a "send every path to index.html"
  rewrite or direct links/refreshes will 404 (SevaBoard needed a
  `vercel.json` for the same reason).

- **Scaffold Step D done:** root `.gitignore` (`node_modules`, `dist`, `.env*`
  except `.env.example`, logs). `client/` also keeps the template's own
  `.gitignore`.
- **Home screen built (with sample data).**
  - `client/src/data/`: `types.ts` (Person, Meeting, AgendaItem, Action,
    Project, Milestone, mirroring the planned database models, dates as ISO
    strings), `sample.ts` (invented people and data; **every date is relative
    to today** so the demo never looks stale; the "logged-in" user is
    "Shaan", the user's own name, changed from an invented one on 2026-12-28), `selectors.ts` (`getMyActions()`, `getNextMeeting()`,
    `getAgendaItems()`, `getRecentAgendaItems()`, `getProjectProgress()`,
    ...). Screens only read data through the selectors, so later the real API
    replaces their insides and the screens don't change.
  - `client/src/lib/`: `dates.ts` (greeting, "Due tomorrow", "Overdue by 2
    days", "yesterday"), `text.ts` (`plural`), `labels.ts` (display text for
    types/priorities/statuses, e.g. agenda type `fyi` shows as "For noting").
  - Components added: `Chip`, `Section` (titled card with a "see more" link),
    `ButtonLink`, and `buttonStyles.ts` (so `Button` and `ButtonLink` share one
    look). `pages/home/` holds `MyActions`, `NextMeeting`, `ProjectProgress`,
    `RecentAgenda`; `HomePage` arranges them.
  - Layout: phone = one column in the order actions, next meeting, projects,
    recent agenda (leads with "what do I owe?"); desktop (`lg`) = actions +
    agenda on the left two-thirds, meeting + projects on the right third.
  - Verified: `npm run build` and `npm run lint` pass, and a server-side
    render of `HomePage` (via Vite SSR, with a temporary script that was
    deleted afterwards) produced the expected content: greeting, "Overdue by
    2 days", next meeting with "6 agenda items · 2 decisions needed", project
    progress "3 of 7" and "1 of 5", recent agenda items. **Not yet looked at
    in a real browser**, so spacing, wrapping and phone-width appearance are
    unchecked.
- A checklist of everything outstanding lives in [`todo.md`](./todo.md).

### Session 2 — Desktop top bar and collapsible sidebar (2026-12-28)

User request: on desktop, a foldable sidebar toggled by a "three lines"
(hamburger) button; a top bar with "CMM Manager" top-left (hamburger to its
left), the current page name in the middle, and Login/Profile/person's name
top-right; set the current user's name to "Shaan".

- `layout/Topbar.tsx` (new): fixed, `md` and up only. A 3-column grid so the
  page title is truly centred. Left: hamburger button (`aria-expanded`,
  `aria-controls`, label switches between "Hide/Show navigation") + wordmark
  (links home). Middle: page name via `getPageTitle(pathname)` in
  `lib/navigation.ts` (nav label, plus `/design` -> "Design"). Right:
  `UserBadge`.
- `layout/UserBadge.tsx` (new): initial in a circle + the name. It always
  shows the demo user for now. The real **Login** state (when logged out) and
  a **Profile** menu are not built; they come with authentication.
- `layout/Sidebar.tsx`: now sits under the top bar (`top-14`), no longer holds
  the wordmark, takes an `open` prop and slides off-screen when closed
  (`translate-x`, `inert` so hidden links can't be tabbed to; animation
  respects reduced-motion).
- `layout/AppShell.tsx`: owns the `sidebarOpen` state (starts open) and shifts
  the page content left when it closes. The sidebar state isn't remembered
  across page reloads.
- Phone layout unchanged (slim header with wordmark + bottom tab bar).
- Demo user renamed to "Shaan" in `data/sample.ts` (greeting now reads "Good
  afternoon, Shaan").

### Session 2, part 2 — Meetings page (2026-12-28)

Decisions from the user: month **and** week calendar views with a toggle (week
is easier on a phone); forms should **work but only temporarily** (in-memory,
reset on refresh); agenda items and description are **one bullet-pointed
field**; meeting frequency is unknown (sometimes weekly, sometimes monthly).

- **Shared in-memory data.** New `data/DataProvider.tsx` (state, wrapped
  around the app in `main.tsx`) + `data/data-context.ts` (`useData()`).
  `data/selectors.ts` functions now take the data as their first argument
  (`getNextMeeting(data)`), so changes show up everywhere: a meeting created on
  the Meetings page appears on Home too. Home components, `HomePage` and
  `UserBadge` were updated to match. When a real API arrives, `DataProvider` is
  the piece that gets replaced.
- **Calendar** (`pages/MeetingsPage.tsx`, `pages/meetings/`): month grid
  (`CalendarMonth`: dots on a phone, meeting titles on desktop, tap a day to
  see its meetings below) and week view (`CalendarWeek`: seven stacked days on
  a phone, seven columns on desktop). Weeks start on **Sunday** (I first picked Monday without asking; the user changed it). The default
  view is month on desktop, week on a phone. Previous / next / Today controls.
  Hand-built with `date-fns` (no calendar library) so it matches the palette.
  Helpers in `lib/calendar.ts`.
- **Meeting detail page** at `/meetings/:meetingId` (`MeetingDetailPage`):
  details, agenda (most important first, with type and priority chips), and the
  actions linked to the meeting's agenda items. A separate page rather than a
  side panel so it works on a phone and has a shareable link. Home's
  "Read the agenda" button now links to it.
- **New meeting form** (`MeetingFormDialog`, in a pop-up built on the native
  `<dialog>` element via `components/Dialog.tsx`, which gives focus trapping
  and Escape-to-close for free). Fields: title, date, start time, where
  (place or online link), repeats, and one "Description and agenda" box.
  - `components/BulletTextarea.tsx`: Enter starts the next bullet, Enter on an
    empty bullet ends the list, Backspace on an empty bullet removes it.
  - `lib/agendaText.ts` splits the box: lines starting with a bullet
    (• - *) become agenda items, other lines become the description.
  - **Repeats** (does not repeat / every week / every month): creates the next
    **8 weekly** or **6 monthly** meetings as separate meetings
    (`data/createMeetings.ts`). The agenda goes on the first one only (agendas
    differ each time); the description is copied to all. The counts are a
    guess, to be tuned once we know how they actually meet.
  - New agenda items default to type "Update" and "Medium priority". There is
    **no way yet to change an item's type or priority** after creating it.
- Other additions: `PageHeader` takes an optional `action` (top-right button),
  `Field` + `fieldStyles.ts` for form rows, and `Plus` button on the page.
- **Verified:** `npm run build` and `npm run lint` pass. A temporary script
  (deleted afterwards) rendered the pages on the server and ran 33 checks, all
  passing: agenda-text parsing, meeting creation (counts, dates, which meeting
  gets the agenda, unique ids), the month/week day helpers, the Meetings page,
  a meeting detail page, a not-found id, the month grid's day buttons and
  meeting markers, and Home's link to the meeting.
- **Not verified:** anything interactive (clicking days, the Month/Week toggle,
  prev/next, opening the form, bullet-key behaviour, submitting and landing on
  the new meeting's page) and anything visual. I can't click or look at it
  here; it needs a real browser pass.

### Session 2, part 3 — Actions page (2026-12-28)

The user tried the Meetings page and said it works. The hourly week view is
parked (see `todo.md`).

Decisions from the user: four statuses, **Tasks / Ongoing / Completed /
Rejected** (replacing Open / Doing / Done); board on desktop, **one column at a
time on a phone**; change status from a **menu, plus drag** on desktop; **one
owner** per action (several owners is parked); **owner and due date both
optional**; new actions default to Tasks; Home shows only your Tasks and
Ongoing; moving to Rejected asks for no reason; each action shows who added it.

- **Data:** `Action.ownerId` and `dueDate` are now optional and `createdById`
  is new. `DataProvider` holds the actions in state with `addAction`,
  `updateAction` and `deleteAction`. Status order, names and colours live in
  `lib/labels.ts`. The sample data was moved to the new statuses and has a few
  unassigned ideas and one rejected action. Home and the meeting page follow.
- **`pages/actions/`:** `ActionsBoard` (1024px and wider), `ActionsTabs` (below
  that, so tablets get tabs too), `ActionCard` (shared by both), `StatusMenu`,
  `ActionFormDialog` (add and edit; only the title is required).
  `components/ConfirmDialog` asks before deleting.
- **Drag** uses the browser's built-in drag and drop, so no library was added.
  It only works with a mouse, which is why every card also has the menu.
- Sorted by due date, soonest first; actions with no date go last. Only Tasks
  and Ongoing can show as overdue.
- **Verified in a real browser** (hidden Microsoft Edge driven by a temporary
  script, desktop and phone): dragging, the menu, add, edit, delete, tabs, Home
  picking up a new action, 1440 / 1024 / 390 / 360px widths, no console errors.
  This caught and fixed three layout bugs: the phone tabs were too wide, card
  buttons ran past the card at 1024px, and the drop highlight had no fill.
- **Not verified:** a real phone, Safari or Firefox.

### Session 2, part 4 — Dark mode, new buttons, board lines (2026-12-28)

The requester liked the Home page and asked for a dark mode toggle. All choices
below are the user's (options were compared in `design-options.html`).

- **Dark mode:** charcoal (confirmed by the user), same orange. Toggle beside "CMM Manager" on
  desktop and phone; the icon shows the mode you would
  switch to (moon in light mode, sun in dark mode).
  Follows the device until the toggle is used, then remembers the choice.
  - `index.css` only swaps the colour values under `data-theme="dark"`, so
    components need no dark styles. **`ink` turns light in dark mode, so text on
    `bg-ink` must be `text-paper-raised`, never `text-white`.**
  - `lib/useTheme.ts` holds the logic. A small script in `index.html` applies
    the mode before the page draws; both use the `cmm-theme` storage key.
- **Buttons:** see section 4. The Delete button matches, and the Month/Week switch
  and phone Actions tabs are now rectangular too. Status chips stay rounded.
- **Actions board:** lines between the four columns and under the headings.
  Phones get none, since they show one column at a time.
- **Phone header:** profile icon added top right (desktop also shows the name).
- **Verified** in hidden Edge, desktop and phone: 79 checks, including text
  contrast on Home, Meetings, a meeting and Actions in both modes. Not tried on
  a real phone, Safari or Firefox.

### Session 3 — Projects page (2026-12-29)

Decisions from the user: a list of projects, each opening its own page; the
**same Gantt chart on phones**, slid sideways like Excel mobile with the names
column fixed (a different phone layout may come later); switch between **weeks
and months**; milestones on the bars, the project's actions in one list
underneath; a done tick **and** lateness; projects and milestones can be added,
edited and deleted; deleting a project **keeps its actions**. Parked: dragging
bars, and actions on hover.

- `pages/ProjectsPage` (list), `pages/ProjectDetailPage` (`/projects/:projectId`),
  `pages/projects/` (`GanttChart`, `GanttLegend`, the two forms).
- `lib/gantt.ts` turns milestones into pixel positions; the chart is hand-built,
  no library. It always includes today and opens with today in view.
- Bars: orange = to do, grey = done, red = the days a milestone is late. Tap a
  name or bar to edit it.
- `DataProvider` now holds projects and milestones in state.
- Shared pieces pulled out: `SegmentedToggle` (was the calendar's `ViewToggle`),
  `ActionList`, `ProgressSummary`, `FormActions`. The unused `PlaceholderCard` is gone.
- One sample milestone is now 3 days late, so the demo shows lateness. Home
  shows it too.
- Verified in hidden Edge at desktop and phone size, including a finger swipe.
  Not tried on a real phone, Safari or Firefox.

- **Button feedback (user request):** buttons grow 5% on hover (mouse only) and
  turn a darker shade while clicked or tapped. In `components/buttonStyles.ts`.

### Session 3, part 2 — Ready for the demo link (2026-12-29)

The user will publish the demo on **Vercel** and send the requester the link.

- **Name pop-up** (`layout/NameDialog`): asked every time the page loads and can't
  be skipped. The name replaces the hard-coded "Shaan" everywhere. Kept in
  `DataProvider` only, so a refresh asks again (as the user wanted).
- **Change name**, a temporary stand-in for logging out: bottom of the sidebar.
- `client/vercel.json` sends every address to the app, so refreshing or sharing
  `/meetings` doesn't 404. **In Vercel, set Root Directory to `client`.**
- Main `README.md` added at the project root; the Vite template text in
  `client/README.md` now points to it.

- **Phone navigation changed (user's decision):** the bottom tab bar is gone;
  phones use the desktop's top bar and sidebar. There the sidebar starts closed,
  slides over the page, and closes on picking a page or tapping outside. The top
  bar says "CMMM" on phones so the page name fits. The profile icon is only an
  icon again; "Change name" is in the sidebar (`UserMenu` and `BottomNav` removed).

### Next

All four screens are built. Next: publish the demo and get the requester's
feedback, then finish the Meetings gaps. See `todo.md`.
