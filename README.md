# Calcrekha

A fast, accurate, accessible calculator platform built with React, TypeScript, Vite and custom CSS.

## Principles
- Calculations run locally in the browser; no account is required to use calculators.
- India-first presentation with INR examples and an India-relevant GST calculator. Currency selection and broader international tax support are not implemented yet.
- Each calculator has a dedicated route with a formula explanation, validation, examples in the interface and common FAQs.
- Supabase is optional and reserved for account features. Calcrekha database objects live in the dedicated `calcrekha` schema in the shared Supabase project. The initial tables are `calcrekha.calcrekha_users` and `calcrekha.calcrekha_profiles`, each protected by row-level security and user-ownership policies. Do not create Calcrekha tables in `public` or modify other products' tables.
- The Cloudflare Pages production project is `calcrekha` and its canonical hostname is https://calcrekha.pages.dev. The old Calcurekha hostname is retained only as a legacy redirect during the hostname migration. Cloudflare R2 is reserved for Calcrekha assets.
- The active database namespace is `calcrekha`; the legacy `calquiva` compatibility schema has been removed. Historical migration files remain unchanged to preserve migration history.

## Development
```sh
npm install
npm run dev
npm run typecheck
npm run test
npm run build
```

## Current implementation
- Searchable calculator directory with category filters and responsive layouts.
- Calculator pages for percentage, discount, average, ratio, profit/loss, markup, reverse percentage, percentage change, EMI, simple and compound interest, GST, SIP, lump sum, inflation, CGPA-to-percentage using a user-supplied multiplier, attendance, marks percentage, weighted average, profit margin, commission, break-even, power, square root, logarithm, factorial, sine, temperature, length, weight, fuel cost, bill splitting, age, date difference, electricity bill estimation and daily wages.
- Formula explanations, validation, result details, reset controls, related links, page metadata, sitemap and robots.txt.
- About, Contact, Privacy, Terms and Disclaimer pages.
- CI runs typecheck, unit tests and production build.

## Not yet implemented
More date/time operations, advanced scientific expression parsing, broader unit-conversion directions, tax estimation, water bills, account UI and authentication integration, production domain setup, analytics and ad integrations. Do not present these as available until implemented and tested.

## Development
Run `npm install`, then `npm run dev`. Before merging, run `npm run typecheck`, `npm test` and `npm run build`.
