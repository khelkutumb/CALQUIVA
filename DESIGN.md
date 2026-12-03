# CALQUIVA Design System

## Product architecture
CALQUIVA is a task-first calculator platform. The site architecture uses one consistent brand system with two distinct calculator families:

- **Set A — Everyday & study:** percentage, discount, average, ratio, marks percentage, attendance and other quick education/everyday tools. Prioritise fast scanning, compact inputs and a clear single result.
- **Set B — Money & business:** EMI, SIP, GST, compound interest, profit margin, break-even and related tools. Prioritise structured inputs, assumptions, result breakdowns and formula visibility.

Scientific, conversion, date/time, household and other tools remain available in the searchable directory and use the most suitable calculator form pattern. The two sets are discovery pathways, not restrictions on access.

## Visual direction
Acid neo-brutalism, adapted for a calculation product:
- Paper background: `#F8F4E8`
- Ink and borders: `#09090B`
- Acid accent: `#D2E823`
- White/paper cards, 2px ink borders, 8–16px radii.
- Dela Gothic One for display headings; Space Grotesk for interface/body; IBM Plex Mono for formulas and numeric metadata.
- Hard offset shadows only; no blurred shadows, glass cards or decorative gradients.
- Noise texture is restrained to the hero background and must not reduce text clarity.
- Light mode is the default; dark mode maps the same semantic roles.

## Page architecture
1. Sticky compact navigation with brand, primary page links, theme toggle and mobile menu.
2. Hero with concise value proposition and a working percentage quick-calculator panel.
3. Two calculator-family cards with direct links to representative tools. No testimonial carousel, fanned portrait deck or previous/next carousel controls.
4. Searchable, filterable directory containing every calculator.
5. Short trust/benefit section and legal/support footer.
6. Individual calculator pages with breadcrumb, title, concise description, input panel, result panel, formula, assumptions and related tools.

## Components and behaviour
- **Family card:** distinct editorial panel for each calculator set; Set A uses the paper treatment, Set B uses an ink treatment with acid highlights.
- **Calculator link card:** full-card link, visible title, concise description and clear directional affordance.
- **Input fields:** persistent labels, 2px ink outlines, visible focus, suitable input modes and linked error messages.
- **Result panel:** high-contrast ink surface, large acid result, breakdown and copy action when useful.
- **Actions:** only include actions that perform a useful task. No decorative previous/next controls.
- **Search and category filters:** retain keyboard access, clear selected state and touch-friendly hit areas.
- **Forms:** calculator inputs and calculation/reset/copy actions only where relevant.

## Motion and accessibility
- Use cubic-bezier `(.16, 1, .3, 1)` for short interaction feedback.
- Buttons press physically: small translation and reduced hard shadow; hover is not required to understand an action.
- No continuous marquee, floating cards, glitching body copy or custom cursor; they distract from calculation and can impair touch devices.
- Under `prefers-reduced-motion`, remove movement and preserve the same readable content and controls.
- Keep visible focus, semantic headings, field labels, error associations, sufficient contrast and touch targets.
- Reflow at 390px and below; prevent page-level horizontal overflow. Directory grids reduce from three columns to two, then one on very narrow screens.

## Quality gate
Do not mark the redesign complete until typecheck, tests and production build pass, then inspect the deployed home page and representative calculator pages at desktop and mobile widths. Report any remaining visual or functional gaps accurately.
