# CALQUIVA

A fast, accurate, accessible calculator platform built with React, TypeScript, Vite and Tailwind CSS.

## Principles
- Calculations run locally in the browser; no account is required to use calculators.
- India-first defaults (INR, Indian GST context) with international unit and currency support where applicable.
- Each calculator gets a dedicated, indexable route with original explanations, formulas, examples and FAQs.
- Supabase is optional and reserved for account features. CALQUIVA database objects live in the dedicated `calquiva` schema in the shared Supabase project. The initial tables are `calquiva.calquiva_users` and `calquiva.calquiva_profiles`, each protected by row-level security and user-ownership policies. Do not create CALQUIVA tables in `public` or modify other products' tables.
- Cloudflare Pages hosts the application. Cloudflare R2 is reserved for CALQUIVA assets.

## Development
```sh
npm install
npm run dev
npm run typecheck
npm run test
npm run build
```

## Project status
Initial application scaffold is being established. Calculator formulas and UI should be covered by unit tests before release.
