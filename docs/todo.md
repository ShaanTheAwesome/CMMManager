# CMM Manager — To-do

Working checklist for the user and for AI assistants. Update it as things get
done or new ideas come up. For decisions, history and the "why", see
[`PROJECT_LOG.md`](./PROJECT_LOG.md). Last updated: 2026-12-28.

Legend: `[x]` done, `[ ]` to do. "(you)" means it's the user's to do.

## Right now: get sample images to the requester

He was promised a few sample images (mobile and desktop) showing the design
and features.

- [x] Scaffold the client (Vite + React + TypeScript), Tailwind, palette, fonts
- [x] App shell: sidebar (desktop) + bottom tabs (mobile), four routes
- [x] Home screen with sample data
- [x] Desktop top bar (menu button, wordmark, page name, user name) and
      collapsible sidebar; demo user is "Shaan"
- [x] Phones use the same top bar and sidebar as desktop (no more bottom tabs)
- [ ] Login state: the top-right shows the demo user. Needs a logged-out
      "Log in" button and a Profile / Log out menu (with real auth later)
- [ ] Remember whether the sidebar was collapsed across page reloads
- [ ] **(you)** Look at the app in a browser (`npm run dev` in `client/`) at
      desktop width and phone width (F12 -> device mode). Nothing built so far
      has been eyeballed. Check: active tab highlight, the orange/white/black
      button on `/design`, Home layout on both sizes.
- [ ] **(you)** Share ideas to improve Home / extra features (you said you'd
      come up with these once Home was up)
- [x] Meetings screen: month + week calendar, meeting detail page (agenda with
      type + priority chips), working "New meeting" form (temporary, in memory)
- [x] **(you)** Try the Meetings page in a browser: toggle Month/Week, prev/next,
      tap days, create a meeting (try the bullet box: Enter, Backspace), try a
      weekly repeat, check phone width. (User: "everything works fine")
- [ ] Meetings: change an agenda item's type and priority after it's created
      (new items default to Update / Medium)
- [ ] Meetings: edit or delete a meeting; add agenda items to an existing meeting
- [ ] Meetings: show "past" meetings differently; minutes/notes after a meeting
- [ ] Meetings: repeat counts (8 weekly / 6 monthly) are a guess; tune after
      asking how they meet
- [ ] **Parked (2026-12-28):** hourly week view like Google Calendar (12am to
      12am, meetings drawn as blocks). Weeks now start on Sunday (done). Open
      questions before building, desktop + mobile together: phone layout (3
      days / all 7 scrolling sideways / one day + week strip), keep the stacked
      list as a "List" view?, add an End time field, where it scrolls to on
      open, tap an empty slot to start a new meeting, overlapping meetings
- [x] Actions screen: desktop board (drag + status menu), phone tabs, add / edit /
      delete (temporary, in memory)
- [ ] **(you)** Try the Actions page, ideally on a real phone too. Is one column
      at a time OK on a phone, or too slow?
- [x] Projects: list, a page per project, Gantt chart (weeks / months), add /
      edit / delete (temporary, in memory)
- [ ] **(you)** Try the Projects page on desktop and a real phone
- [ ] Projects, **parked for later**: drag bars to change dates; show a
      milestone's actions on hover (needs actions linked to milestones); decide
      whether phones need a different layout from the sliding Gantt
- [ ] **(you)** `git init`, push, and publish on Vercel with **Root Directory =
      `client`**; then send him the link
- [x] Ask for a name on opening + "Change name" (temporary, instead of a login)
- [ ] Meetings gaps, after or alongside his feedback: add an action from an
      agenda item, record an outcome per item, and the items listed above
- [ ] Take the 7 screenshots (phone 390px, desktop 1440px) and send them
      (see the table in `PROJECT_LOG.md` section 4)

## Actions page: decisions so far (2026-12-28)

- Desktop = board with columns; phone = **one column at a time** (tabs: pick
  Tasks, Ongoing, Completed or Rejected). The user suspects this may be
  inefficient; revisit after trying it. Both built together
- Four statuses, replacing Open / Doing / Done: **Tasks**, **Ongoing**,
  **Completed**, **Rejected**. ("Suggestions" and "To-do" were briefly separate
  columns, then merged into "Tasks" as redundant.) A new action defaults to Tasks
- **One owner per action for now.** **Idea parked: several people on one
  action** (would turn the single owner into a list; the user wants this
  remembered, not built yet)
- Completed (and Rejected) columns stay visible for now
- Filters: decided later, not enough information yet
- Edit and delete included; changes are temporary (in memory), like Meetings
- "Add action" from a meeting's agenda item: later
- Sharing: probably by email, or a link to one specific action. **Not built;
  parked here** (needs the real backend)
- Agreed: pick a status from a menu (on desktop and phone); Home's "Your
  actions" shows Tasks and Ongoing that are yours; moving to Rejected just
  moves it (no reason asked); show who added each action
- Settled: menu **plus** drag on desktop; owner and due date are both optional.
  Built 2026-12-28

## Design changes requested (2026-12-28), built

- [x] Buttons: text outline tried, then removed (looked ugly); no outline on
      the button or the text. Earlier wording: black outline around the **text** (not the button's edge); more
      rectangular with slightly rounded corners
- [x] Dark mode toggle (requested by the requester, who liked the Home page).
      Charcoal for now; follows the device, then remembers the choice
- [x] Profile icon at the top right on phones
- [x] Charcoal confirmed as the dark mode colour
- [x] Actions board: thin lines between the four columns (3) and under the
      column headings (1)
- Options to compare are in [`design-options.html`](./design-options.html)
  (open it in a browser)

## Decisions to make (open questions)

- [ ] Final product name (placeholder "CMM Manager"; maybe "C3M"). Defined in
      `client/src/lib/brand.ts` plus the static `<title>` in `client/index.html`
- [ ] Tab labels may be renamed later (Home / Meetings / Actions / Projects).
      Defined in `client/src/lib/navigation.ts`
- [ ] Logo: none exists yet (text wordmark for now). Favicon was removed with
      the Vite template, so there is no browser-tab icon yet
- [ ] Should the demo be read-only, or let him click "Save" and see a "demo
      only" message? Matters once forms exist
- [ ] Add a small "sample data" label so screenshots are honest?
- [ ] Button contrast: white text on the orange is ~3.2:1 (below the 4.5:1
      target for small text). Chosen on purpose; revisit if it reads poorly on a
      phone. Fix would be a slightly deeper orange for buttons only
- [ ] Verify palette contrast with a real tool (my numbers were calculated,
      not tool-checked)
- [ ] Is a 7-image set enough, or does he want to see more (e.g. a "new
      meeting" form)?

## Feature ideas to think about

From the requester's own notes:

- [ ] Meeting form with "Microsoft Forms level of simplicity" (how simple can
      adding an agenda item be, ideally one screen on a phone?)
- [ ] Agenda item types: update / "who is doing what" / just for noting.
      Currently modelled as update / decision / for noting. Check this wording
      with him
- [ ] Prioritising agenda items, and an agenda tracker
- [ ] Action register: "Jira board but much simpler, cleaner, easy to share".
      What does "share" mean to him (a link? a PDF? an email)? User's guess: by
      email, or a link to one specific action. Confirm with him
- [x] Gantt chart in an easy visual format (Yagna as the main example)
- [ ] Mobile-friendly above all; people struggle with CMM 365 logins

Mine / the user's, not yet decided:

- [ ] Anything the user comes up with after seeing Home
- [ ] Later: .ics calendar invites on meeting emails, email reminders, optional
      web push (iOS only after "Add to Home Screen"; test on a real iPhone
      early)
- [ ] Later: per-person notification preferences

## Questions to ask the requester (while he clicks through the demo)

- [ ] How does a meeting run today, from who builds the agenda to who writes notes?
- [ ] How far ahead should agendas be visible?
- [ ] Who sets priority?
- [ ] What counts as an action, and who closes it?
- [ ] How do people get reminded?
- [ ] Which devices do they actually use?
- [ ] Are Tasks / Ongoing / Completed / Rejected the right statuses?
      Who decides something is Rejected?
- [ ] Can several people share one action, and does that match how they work?
- [ ] Do Volunteers need anything at all? (deferred for now)
- [ ] How often do they meet: weekly, monthly, or both? Is it always the same
      group? (User says it varies; this decides how "repeat" should work)
- [ ] Does he want agendas as simple bullets, or each item tagged with a type
      and priority?

## After his feedback: the real app

Nothing here is started. The user wants to be guided through the database
workflow when we get there (they know a little SQL migrations from SevaBoard,
nothing about Express or Prisma).

- [ ] Server: Node + Express + TypeScript in `server/` (explain every file)
- [ ] Neon account + project + `dev` branch; pooled and direct connection
      strings in `server/.env` (**(you)**, and AI assistants never read `.env`)
- [ ] Prisma schema + first migration (User, Invite, Session, LoginToken first);
      check current Prisma docs when installing
- [ ] Hand-rolled auth: password login + sessions, invites, magic links, admin
      user screen. Tiers: Admin and Committee only (Volunteer deferred)
- [ ] `requireRole` on **every** route (no database-level row security here,
      unlike SevaBoard)
- [ ] Replace the fake data in `client/src/data/` with real API calls (the
      screens read through `selectors.ts`, so only those functions change)
- [ ] Email via Resend
- [ ] Hosting: undecided; learn more as the project grows. A static host needs
      a "send every path to index.html" rewrite for the SPA
- [ ] PWA: manifest + service worker + icons (not started)

## Housekeeping

- [ ] **(you)** `.github/modernize/` at the project root came from the VS Code
      extension `vscjava.migrate-java-to-azure` (GitHub Copilot app
      modernization), not from this project. Leave it, delete it, or
      uninstall the extension
- [ ] **(you)** Optional: upgrade Node from 22.14 to 22.18+ (two lint-tool
      packages warn about it; everything works regardless)
- [ ] **(you)** `git init`, commits and pushes (AI assistants only commit when asked)
- [ ] Add `.env.example` when `server/` exists
- [ ] Delete the `/design` style-guide page (`client/src/pages/DesignPage.tsx`)
      whenever it stops being useful
- [ ] `date-fns` and `lucide-react` are in use; no unused packages right now

## Working rules (don't forget)

- Never read `.env` files; ask the user to confirm values instead
- One sentence of explanation before any tool call outside the project folder
  (AppData npm cache, global installs, anything in the home directory)
- Explain code as it's written; keep `PROJECT_LOG.md` and this file updated
- Say plainly what has and hasn't been verified
- Ask clarifying questions; go step by step
