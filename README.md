# ASEMS — Web Frontend

**Adama Smart Enterprise Management System** — frontend for the
*Startup, MSE Registration, Follow-up and Transformation Monitoring
System*, built for WCHUO (Job Creation and Skills Bureau), Adama City
Administration.

**Status: Step 3 in progress.** Step 1 built the application shell.
Step 2 built the full Citizen Portal (10 public pages). Step 3 is
building the admin dashboard's business pages, one module at a time —
**Registration Management**, **Citizen Management**, **Appointments**,
**Users**, and **Settings** are complete, and the **Dashboard shows
real live data**. Businesses, Follow-up, Transformation, and Reports
are still not built.

## Stack

| Concern | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@theme inline` tokens) |
| Component library | shadcn/ui (`new-york` style, Radix-based) |
| Routing | React Router 7 (`createBrowserRouter`, lazy-loaded routes) |
| Server state | TanStack Query 5 |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Maps | Leaflet + OpenStreetMap (Contact page only) |
| Icons | lucide-react |
| Toasts | sonner |
| Theming | next-themes (light / dark / system) |

## Getting started

```bash
npm install
cp .env.example .env       # optional — defaults to same-origin /api
npm run dev                # http://localhost:5173
```

The Citizen Portal is the default landing experience — `/` now
renders the portal Home page directly (see
[Routing changes in Step 2](#routing-changes-in-step-2) below).

**Demo staff login** (mock auth, reached via the "Staff Login" link
in the portal footer, or directly at `/login`):

| Username | Password | Role |
|---|---|---|
| `y.behare` | `password123` | Bureau Officer |
| `admin` | `admin123` | System Administrator |

Other scripts:

```bash
npm run build      # tsc -b && vite build -> dist/
npm run preview    # serve the production build locally
npm run lint        # oxlint
```

## Citizen Portal pages (Step 2)

All at public, unauthenticated routes under `PublicLayout`:

| Page | Route | Notes |
|---|---|---|
| Home | `/` | Hero, animated stats, services, photo features, success stories, announcements preview, FAQ, CTA |
| About WCHUO | `/about` | Mission/vision, values, bureau history timeline |
| Services | `/services` | Full service catalog grouped by category |
| Registration Requirements | `/requirements` | Personal/business checklists, process timeline |
| Online Registration Wizard | `/register` | 4-step RHF+Zod wizard with live National-ID duplicate-check simulation |
| Appointment Booking | `/book-appointment` | Service select → custom calendar widget → time slots → confirmation |
| Track Application | `/track` | Application-ID lookup against demo records, horizontal status timeline |
| Training Programs | `/training` | Program cards with seat-capacity progress bars, training-specific FAQ |
| Announcements | `/announcements` | Filterable by category, with an empty-state for no matches |
| Contact | `/contact` | Contact details, RHF+Zod contact form, live Leaflet/OSM office map |

## Folder structure

```
src/
├── app/                  App-level wiring — not a feature, not a page
├── components/
│   ├── ui/                shadcn/ui primitives (vendored — see Step 1 notes below)
│   ├── layout/             Both layout systems live here now:
│   │                        - Admin: app-sidebar, site-header, dashboard-layout, nav-config.ts
│   │                        - Citizen Portal: public-header, public-footer, public-layout,
│   │                          public-nav-config.ts
│   │                        auth-layout.tsx is shared by both (used only by /login).
│   └── common/             Reusable building blocks used by BOTH the admin shell and the
│                            Citizen Portal: PageHeader, StatCard, StatusBadge, EmptyState,
│                            Timeline, SectionHeading, Reveal (scroll-in animation),
│                            illustrations.tsx (custom SVG illustration set), plus the
│                            Step 1 GlobalSearch/NotificationCenter/ThemeToggle/Logo.
│
├── context/                Auth, Notifications — unchanged from Step 1.
│
├── features/
│   ├── auth/                login-schema.ts (Step 1).
│   └── citizen-portal/       Everything specific to the public portal, following the
│       ├── data/              module pattern documented in features/README.md:
│       │   ├── images.ts        Licensed stock photography registry (see note below)
│       │   ├── services.ts, faqs.ts, testimonials.ts, announcements.ts,
│       │   │   training-programs.ts, about-content.ts, track-demo.ts,
│       │   │   appointment-services.ts    Typed demo content, one file per data domain
│       ├── components/         Cross-page portal components: HeroSection, ServiceCard,
│       │                        PhotoFeatureCard, SuccessStoryCard, AnnouncementCard,
│       │                        FaqSection, CtaBand, StatsSection, PageHero,
│       │                        ApplicationTracker, TrainingProgramCard
│       ├── registration-wizard/  The /register flow: schema.ts, wizard-progress.tsx,
│       │                          registration-wizard.tsx (orchestrator), steps/*.tsx
│       ├── appointment-booking/  The /book-appointment flow: booking-calendar.tsx
│       │                          (custom date-fns calendar), appointment-booking.tsx
│       └── contact/              contact-schema.ts, contact-form.tsx, office-map.tsx (Leaflet)
│
├── hooks/                   useAuth, useNotifications, useDebounce, useIsMobile (Step 1).
│
├── lib/                     api-client.ts, query-client.ts, constants.ts (ROUTES extended
│                            for the portal — see below), mock-auth.ts, mock-notifications.ts.
│
├── pages/
│   ├── auth/, dashboard/, errors/    Step 1, unchanged.
│   └── citizen/                       Step 2 — one thin page component per portal route,
│                                       composing features/citizen-portal pieces inside PageHero.
│
├── routes/                  index.tsx (route table, now lazy-loaded per page — see below),
│                            lazy-page.tsx, route-loading-fallback.tsx, protected-route.tsx,
│                            public-only-route.tsx.
│
├── types/                   auth.ts, nav.ts, notification.ts (Step 1, unchanged).
│
├── index.css                 The design system — unchanged from Step 1. Every citizen-portal
│                            component consumes the same tokens (bg-primary, text-muted-foreground,
│                            etc.) as the admin shell; nothing introduces new colors.
```

## Routing changes in Step 2

Two intentional, documented changes to the Step 1 route table — everything else (auth guards,
layout composition pattern, `ROUTES` object shape) is unchanged:

1. **`/` now renders the Citizen Portal Home page directly**, instead of redirecting to
   `/dashboard`. In Step 1 there was no public site yet, so root redirected straight to admin.
   Now that the portal exists, root serves it — matching the original brief's "Part 1: Public
   Citizen Website" as the primary public entry point. Admin staff reach `/login` via the
   portal footer's "Staff Login" link, then `/dashboard` as before.
2. **Every route is now lazy-loaded** (`React.lazy` + `Suspense`, see `routes/lazy-page.tsx`).
   With 10 new pages plus Leaflet (only needed on Contact) and Recharts, eagerly bundling
   everything produced a 500KB+ single chunk. Route-level code splitting was the correct fix —
   each page, and Leaflet specifically, now ships as its own chunk, only downloaded when visited.

`ROUTES` in `lib/constants.ts` gained 10 new keys (`home`, `about`, `services`,
`registrationRequirements`, `registerWizard`, `bookAppointment`, `trackApplication`,
`trainingPrograms`, `announcementsPublic`, `contact`) — all additive, deliberately namespaced so
none can ever collide with the still-unbuilt admin paths (e.g. citizen `/book-appointment` vs.
admin `/appointments`).

## Admin: Registration Management (Step 3)

The first real admin business module, at `/registrations` (list) and `/registrations/:id` (detail
+ approval workflow), reachable via the sidebar once signed in.

| Piece | What it does |
|---|---|
| `features/registrations/types.ts` | `Registration` entity, `RegistrationStatus` union, status labels |
| `features/registrations/mock-data.ts` | In-memory demo dataset + mutation, standing in for a backend (same pattern as `mock-auth.ts`) |
| `features/registrations/registrations-api.ts` | API-shaped functions (`fetchRegistrations`, `fetchRegistrationById`, `submitDecision`) — written the way real `apiFetch()` calls would look, so swapping in a backend later only touches this file |
| `features/registrations/registrations-queries.ts` | TanStack Query hooks (`useRegistrations`, `useRegistration`, `useSubmitDecision`) with cache invalidation and toast feedback on mutation |
| `features/registrations/registrations-schema.ts` | Zod schema requiring a reason for Reject/Return (SRS rule BR-7) |
| `features/registrations/components/` | `RegistrationsTable`, `RegistrationFilters` (search + status), `DocumentPreview`, `DecisionPanel` (Approve / Reject / Return-for-Correction, with a reason dialog for the negative paths) |
| `pages/admin/registrations/` | `registrations-list-page.tsx` (stat cards + filterable table), `registration-detail-page.tsx` (applicant/business/document review + decision) |

**Business rules enforced, matching the SRS:**
- Reject and Return-for-Correction require a documented reason (BR-7) — the Confirm button is
  disabled by Zod validation until at least 10 characters are entered.
- Approving generates a registration number only at the moment of approval, never before (FR-3.5).
- A registration flagged with a prior duplicate-exception (BR-1) shows a persistent warning banner
  on its detail page, so a reviewer can't miss that context.
- Once a registration is decided, the action buttons are replaced by a read-only decision summary
  (reviewer, date, reason) — a decided registration cannot be silently re-decided from this screen.

**A real bug found and fixed via testing, worth knowing about:** the shared `query-client.ts`
retry policy (from Step 1) only skips retrying `ApiError`s with a 4xx status; a generic `Error` (the
initial implementation for "record not found") fell through to the default 2-retry-with-backoff
policy, so visiting a bad `/registrations/:id` link showed a loading spinner for 4+ seconds before
the not-found state appeared. Fixed by having `fetchRegistrationById` throw a proper
`ApiError(..., 404)` instead of a plain `Error` — now resolves in under a second. Worth remembering
for every future feature module's "not found" case.

## Routing changes in Step 3

`ROUTES.registrations` and `ROUTES.citizens` (Step 1/2) now have real routes behind them, plus two
new helpers: `buildRegistrationDetailRoute(id)` and `buildCitizenDetailRoute(id)` in
`lib/constants.ts` build their respective `/…/:id` paths — used instead of manual string
concatenation anywhere the app needs to link to a specific record. All new routes are lazy-loaded,
same as every Citizen Portal page from Step 2.

## Admin: Citizen Management (Step 3)

At `/citizens` (search + list) and `/citizens/:id` (profile), reachable via the sidebar.

| Piece | What it does |
|---|---|
| `features/citizens/types.ts`, `mock-data.ts`, `citizens-api.ts`, `citizens-queries.ts` | Same shape as the Registrations module — one Citizen entity, an in-memory store, API-shaped functions, TanStack Query hooks |
| `features/citizens/components/citizens-table.tsx`, `citizen-search.tsx` | List table (name, National ID, age computed via `date-fns`, phone, location) and a single free-text search box (name / National ID / phone) |
| `pages/admin/citizens/citizen-detail-page.tsx` | Profile header + a live "Registered Businesses" panel |

**The interesting part is the cross-module reuse, not the CRUD.** A citizen's National ID is the
join key back into the Registrations module: `citizens-queries.ts::useCitizenRegistrations` calls
`fetchRegistrationsByNationalId` (a small addition to `registrations-api.ts`, not a new data
layer), and the profile page renders the results with the *exact same* `<RegistrationsTable>`
component from the Registrations module — clicking a row takes you to the real registration detail
page, decision history and all. No second table implementation, no duplicated registration data.
This is deliberately the pattern future modules (Businesses, Follow-up, Transformation) should
follow: when two modules relate to the same underlying record, reuse the query function and the
display component, don't re-fetch or re-render a parallel version. A citizen with no registrations
yet correctly falls through to the shared `EmptyState` component instead of an empty table.

Both `fetchCitizenById` and `fetchRegistrationById` throw a proper `ApiError(..., 404)` for a
missing record (see the Step 3 note on the query-client retry policy above) — applied consistently
from the start this time, not fixed after the fact.

## Admin: Dashboard (Step 3, replacing the Step 1 placeholder)

`pages/dashboard/dashboard-page.tsx` no longer shows fabricated "example metric" numbers — it
composes live data from the two real modules that exist so far:

| Piece | What it does |
|---|---|
| `features/dashboard/dashboard-metrics.ts` | Pure aggregation functions (`computeMonthlyTrend`, `computeSectorDistribution`, `computeRecentActivity`) over real `Registration[]` data — no new data layer, no mock numbers of its own |
| KPI cards | Total Registrations, Pending Review, Approved (all from `useRegistrations()`), Total Citizens (from `useCitizens()`) — the same `StatCard` component, now fed real counts |
| Registration Trend | A Recharts line chart of registrations-per-month, computed client-side from actual `submittedDate` values |
| Sector Distribution | A Recharts donut chart of registrations by sector, same real dataset |
| Recent Activity | Built from registrations that have actually been decided (`reviewedBy`/`reviewedDate` set) — approve or reject something in Registration Management and it appears here immediately (same TanStack Query cache, no separate activity log yet). Each entry links to the real registration detail page. |
| Coming Soon panel | Explicitly, honestly labeled — Follow-up, Transformation, Reports, Users. No fake numbers standing in for modules that don't exist yet. |

The mock registration dataset (`features/registrations/mock-data.ts`) gained four additional
already-decided, earlier-dated records (`reg_008`–`reg_011`, spanning March–June 2026) purely so
the trend chart has more than one month of texture — no existing record's `id` or content changed.

**Why this replacement happened now, unprompted:** the Step 1 dashboard was explicitly documented
as a scaffold ("business dashboards will be implemented in a future step"), but leaving it in place
after two real modules existed was actively misleading — it invited exactly the "where's the real
dashboard" question. Once there's real data to show, a placeholder dashboard is a bug, not a
placeholder.

## Admin: Appointments (Step 3) — and the Citizen Portal ↔ Admin connection

At `/appointments`, reachable via the sidebar. This module closes a real gap: the Citizen Portal's
`/book-appointment` page (built in Step 2) previously generated a fake confirmation ID locally and
threw the booking away — no admin could ever see it. That's fixed now.

| Piece | What it does |
|---|---|
| `features/appointments/types.ts`, `mock-data.ts`, `appointments-api.ts`, `appointments-queries.ts` | Same shape as the other modules — **one shared in-memory store** for appointments, used by both the citizen booking flow and the admin page |
| `features/citizen-portal/appointment-booking/appointment-booking.tsx` | Rewired to call the real `useCreateAppointment()` mutation (added a Name/Phone step) instead of faking an ID — the confirmation ID shown to the citizen is now the actual record's ID |
| `pages/admin/appointments/appointments-list-page.tsx` | Stat cards (Today's / Upcoming / Completed / Cancelled-No-show), search + status filter, and a **"New Appointment" dialog** for staff to book walk-in/phone requests directly |
| `features/appointments/components/appointment-status-menu.tsx` | Per-row dropdown: Mark Completed / Mark No-show / Cancel — only shown while an appointment is still `confirmed` |

**Verified with a real cross-flow test, not just claimed:** a citizen books on `/book-appointment`,
clicks through to Staff Login, logs in, and the exact same appointment — same confirmation ID —
appears in the admin's Appointments list, where staff can mark it completed/cancelled/no-show.

### A real, reproduced TanStack Query bug — and why the fix is global, not local

While verifying the above, marking an appointment as completed silently failed to update the UI —
but only for appointments *created during the session* (via the citizen booking flow), never for
the original seed data. That inconsistency ruled out the obvious suspects (a data bug, a timing
bug) and pointed at something structural. Traced step by step:

1. Confirmed the mock data layer was correct — the mutation updated the record, and the
   invalidation-triggered refetch genuinely returned the updated array (verified via direct logging
   of the array contents at each step).
2. Confirmed the query *did* re-fetch with correct data — but the list page's re-render, in some
   cases, kept the previous array reference.
3. Isolated it to TanStack Query's default **structural sharing**: when a background refetch
   returns data that's deeply-equal-but-not-identical to the cached data, structural sharing reuses
   the old reference to avoid unnecessary re-renders. That's usually a helpful optimization — but it
   misfired here, specifically for records with **variable optional-key shapes** (some appointments
   have a `notes` field present, others don't; same pattern exists on `Registration.decisionReason`,
   `registrationNumber`, etc.) — the diff algorithm treated a genuine status change as "no change."
4. Confirmed the fix by disabling `structuralSharing` and re-running the exact failing scenario —
   it passed immediately.

The fix lives in **`lib/query-client.ts`** (`structuralSharing: false` in the shared default
options), not scattered as a per-query override — every current and future query is affected by the
same optional-key-shape pattern, so the fix needs to apply everywhere automatically rather than
depend on every future module's author remembering to add it. The tradeoff (structural sharing's
reference-stability optimization) isn't worth the correctness risk at this app's data scale.

## Admin: Users & Settings (Step 3)

At `/users` (admin/bureau-head only) and `/settings` (every signed-in role).

**Users is the first route to actually use role-gating**, not just hide a sidebar link. Previously
`<ProtectedRoute allowedRoles={[...]}>` existed but was never exercised beyond auth-only checks —
`/users` is now nested inside its own `<ProtectedRoute allowedRoles={["system_admin",
"bureau_head"]}>` layer in `routes/index.tsx`. A `bureau_officer` or `followup_officer` navigating
to `/users` directly (not just clicking a hidden nav link) lands on `/unauthorized`. Verified, not
assumed — see the test log referenced in the PR/commit for this module.

**Account creation is real, not cosmetic.** `features/users/mock-data.ts` is now the single store
both the admin Users page *and* the login check read from — `lib/mock-auth.ts` no longer has its
own separate hardcoded list. Create a user through the "New User" dialog and they can sign in
immediately with the username/password you set, in the same session — verified end-to-end: admin
creates a second admin account, logs out, logs back in *as that new account*, and reaches Users
themselves. Deactivating an account is equally real: it's checked at the login boundary, not just
displayed as a badge — a deactivated user gets "Invalid username or password," not a stale session.

**Two safety properties enforced, not just implied:**
- A user cannot deactivate their own account (`UsersTable` hides the actions menu entirely on your
  own row) — there's no path to a Bureau accidentally locking out its only admin from this screen.
- Usernames are enforced unique at creation (`_create` in `mock-data.ts` rejects a duplicate with a
  clear, specific error rather than silently overwriting or crashing).

**On mock passwords:** account passwords are stored and compared in plain text in
`features/users/mock-data.ts`, because there's no backend yet to hash them against. This is called
out explicitly in that file's own comments. A real backend must hash passwords (bcrypt or
equivalent) per SRS NFR-3, and the plaintext `password` field must never be part of any real API
response — `findMockUser` in `lib/mock-auth.ts` already strips it before it reaches `AuthContext`
or `localStorage`, modeling the boundary a real backend would enforce.

**Settings is deliberately modest.** Profile fields are read-only (a real name/email/office change
would need to go through the same admin-managed Users store, not a separate self-service path, to
avoid two disagreeing sources of truth) — the page states this plainly rather than offering a form
that doesn't actually persist anywhere. Theme switching (light/dark/system) is fully real, reusing
`next-themes` from Step 1. "Change Password" is visibly present but disabled, labeled honestly
rather than wired to nothing.

## Architecture decisions worth knowing (Step 1, still true)





**Path alias**, **shadcn/ui vendored, not a dependency**, **theming is one file**, **identifier
styling via `.font-identifier`**, **auth is mocked behind one seam**, **route protection via
`<ProtectedRoute>`/`<PublicOnlyRoute>`** — see inline code comments in
`context/auth-context.tsx`, `routes/protected-route.tsx`, and `src/index.css`. None of this
changed in Step 2.

## New in Step 2

**Photography is real, licensed, and isolated to one file.** `features/citizen-portal/data/images.ts`
is the *only* place image URLs are referenced. All photography is sourced from Unsplash under the
Unsplash License (free for commercial use, no attribution required). The success-story portraits
and training/office photos are illustrative stock photography, not real WCHUO clients or facilities
— clearly commented in that file. Swapping in real, consented photography later touches only that
one file.

**Custom illustrations, not photos, for abstract concepts.** `components/common/illustrations.tsx`
holds hand-built SVG illustrations (ID verification, business growth, application-submitted
celebration, empty search results, appointment confirmed) in one consistent flat style using only
theme color tokens — so they re-theme automatically in dark mode and never need a network request.

**One `Timeline` component, three uses.** `components/common/timeline.tsx` renders both the
horizontal "Application → Verification → Approval → Certificate" process view (Requirements page),
the horizontal live status stepper (Track Application), and the vertical Bureau history timeline
(About page) — same component, two orientations, so it's also ready for the admin Transformation
Timeline whenever that page gets built.

**`StatCard` (built in Step 1 for the admin dashboard) is reused as-is** for the portal's animated
homepage/about statistics via a thin `StatsSection` wrapper — no second stat-card implementation
was created.

**Registration Wizard form typing.** The multi-step wizard uses a single Zod schema
(`registration-wizard/schema.ts`) validated per-step via RHF's `trigger()`. Numeric fields
(age/capital/employees) are deliberately validated as `string` with `.refine()` rather than
`z.coerce.number()` — shadcn's `<FormField>` wrapper doesn't support resolvers whose input and
output types diverge (the `TTransformedValues` generic), so keeping the schema's input/output
types identical avoids that friction entirely. The string → number conversion happens for display
purposes only, in `ReviewStep` and the success-ID generator.

## What's intentionally not here yet

- Remaining admin business pages: Businesses, Follow-up, Transformation, Reports. No route/nav
  scaffolding gaps remain for anything else — Registration Management, Citizen Management,
  Appointments, Users, and Settings are all done (Step 3, above).
- A real backend connection (`VITE_API_BASE_URL` is wired up and `apiFetch()` is ready; the
  Citizen Portal's registration wizard, appointment booking, tracking, and contact form all
  currently simulate submission against local/demo data, clearly commented as such in each file).
- Tests (no test runner configured yet — recommend Vitest + React Testing Library + Playwright,
  matching this repo's existing Playwright-based manual smoke-testing approach).
- i18n / Amharic localization (flagged as a requirement in the SRS; not part of this step).
