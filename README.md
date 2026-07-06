# Medical Supply Web — UI Implementation

Next.js (App Router) + TypeScript + Tailwind CSS implementation of the Medical
Supply Web Project wireframes: Government, Manufacturer, and Pharmacy
dashboards, plus a public, no-login verification page.

## Run it

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## What's here

- `app/page.tsx` — landing page with a live-lookup hero and role entry points
- `app/verify` — public verification page (no login)
- `app/government` — drug type registry, license issuance/revocation/renewal, participants, audit log
- `app/manufacturer` — license overview, unit creation, transfer to pharmacy
- `app/pharmacy` — units on hand, transfer to citizen
- `lib/store.tsx` — in-memory registry (React context) shared by every dashboard for this demo, seeded from `lib/mock-data.ts`
- `components/` — shared UI primitives (`ui/`) and the `CustodyChain` chain-of-custody timeline

## Notes

- There's no backend or auth wired up — this is a functional front-end
  demonstration. Every dashboard has an "Acting as" switch (or a role picker
  on the home page) instead of a login, and all data lives in memory for the
  session.
- Because everything is client-side state, refreshing the page resets the
  registry back to the seed data in `lib/mock-data.ts`.
- Design tokens (color, type, the perforated "manifest" custody chain) are
  defined in `tailwind.config.ts` and `app/globals.css`.
