# `src/features/`

This directory holds one folder per business domain module — e.g.
`registrations/`, `citizens/`, `businesses/`, `follow-ups/`,
`transformations/`, `reports/`, `users/`. None of these exist yet;
this file documents the pattern every future module should follow, so
each one looks and works the same way.

Only `features/auth/` exists so far (`login-schema.ts`), since sign-in
is part of the app shell rather than a WCHUO business domain — it's
here mainly to establish the pattern.

## Standard module shape

```
features/<domain>/
├── <domain>-schema.ts      Zod schemas + inferred TS types for forms
├── <domain>-api.ts         Functions calling apiFetch(), one per endpoint
├── <domain>-queries.ts     useQuery/useMutation hooks wrapping the API functions
├── components/             Domain-specific components not reused elsewhere
│   ├── <domain>-table.tsx
│   ├── <domain>-form.tsx
│   └── ...
└── types.ts                 Domain entity types (if not already covered by
                              the generated API types)
```

## Rules of thumb

- **Pages live in `src/pages/<domain>/`, not here.** A page composes
  components from `features/<domain>/components/` and
  `src/components/common/` together with a layout; it should stay thin.
- **Cross-domain reuse belongs in `src/components/common/` or
  `src/components/ui/`, not in a feature folder.** If a component in
  `features/citizens/components/` turns out to be useful in
  `features/businesses/`, promote it out to `common/` rather than
  importing across feature boundaries.
- **API calls always go through `apiFetch()`** (`src/lib/api-client.ts`),
  never raw `fetch()`, so auth headers and error normalization stay
  consistent everywhere.
- **Every form uses React Hook Form + a Zod schema from the same
  module's `<domain>-schema.ts`**, following the pattern in
  `src/pages/auth/login-page.tsx`.
- **Every list/detail data fetch uses TanStack Query** via a hook in
  `<domain>-queries.ts` — components should not call `apiFetch`
  directly.

## Adding the first real module (example: Registrations)

1. Add route path constants — already done, see `ROUTES.registrations`
   in `src/lib/constants.ts`.
2. Add the sidebar entry — already done, see `nav-config.ts`.
3. Create `src/features/registrations/registrations-schema.ts`,
   `registrations-api.ts`, `registrations-queries.ts`.
4. Build `src/pages/registrations/registrations-list-page.tsx` (and any
   detail/approval sub-pages) using `PageHeader`, `StatusBadge`,
   `EmptyState`, and shadcn `Table`/`Card` from `components/ui`.
5. Wire the page into `src/routes/index.tsx` under the existing
   `ProtectedRoute > DashboardLayout` branch — one `<Route>` line.

No other architecture changes should be necessary.
