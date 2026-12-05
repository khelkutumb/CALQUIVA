# CALCUREKHA Design System

## Product direction
CALCUREKHA is a task-first calculator platform. The visual language is editorial, precise and monochrome: white and paper-grey surfaces, black ink, clear borders, restrained depth and purposeful motion. Light mode is the default; dark mode follows the same semantic roles.

## Home architecture
- Compact hero with a live percentage example.
- Two static calculator collections: Everyday & study, and Money & business.
- Searchable category directory containing every calculator.
- Short benefit section and compact legal/support footer.
- No testimonial carousel, fanned portrait deck, decorative carousel arrows or unnecessary controls.

## Calculator collections
- **Everyday & study:** percentage, discount, average, ratio, marks percentage and attendance.
- **Money & business:** EMI, SIP, GST, compound interest, profit margin and break-even.
- These are discovery shortcuts; every other calculator remains available through search and category filters.
- Both collections use the existing CALCUREKHA card, typography, border, spacing and hover language. They are not separate themes.

## Visual tokens
- Page: `#f2f2f2`; cards: `#ffffff`; ink: `#111111`; muted: `#555555`; borders: `#d8d8d8`.
- Dark surfaces: `#101010`; dark cards: `#1c1c1c`.
- Typography: Sora headings, Inter interface/body, IBM Plex Mono for formulas and compact metadata.
- Square geometry, thin borders, soft restrained shadows. No gradients, glass, acid palette or hard offset shadows.

## Components
- Featured discovery cards, directory cards, input cards, result panels, formula panels, benefit cards and related-tool links each serve distinct purposes.
- Calculator inputs retain visible labels and clear focus/error states.
- Results show units, assumptions, breakdowns and formulas where appropriate.
- Only provide controls that perform a useful action.

## Responsive and motion
- Reflow grids for tablet and mobile; avoid horizontal page overflow at 390px and 320px.
- Keep visible keyboard focus, accessible labels and touch-friendly controls.
- Use restrained transitions and respect `prefers-reduced-motion`.

## Quality gate
Run typecheck, tests and production build. Inspect the deployed home page and representative calculator pages at desktop and mobile widths before calling the change complete.
