# CALQUIVA Design System

## Product and visual direction
CALQUIVA is a task-first calculator product. Its interface should make it quick to find a tool, enter values, understand the result and inspect the formula.

**Visual language:** editorial precision in strict monochrome. White and paper-grey surfaces, black ink, clear borders, sharp rectangular geometry, restrained depth and purposeful motion. Light mode is the default; dark mode uses the same semantic roles.

## Design principles
- Use distinct card patterns for different jobs: featured discovery cards, compact calculator cards, input field cards, result panels, benefit cards and related-tool cards.
- Do not repeat the same icon-heading-description card for unrelated content.
- Keep copy concise: action labels, short descriptions and only useful helper text.
- Make the primary action visually dominant; secondary and icon-only actions must remain clearly distinct.
- Inputs have persistent visible labels. Errors are plain-language, associated with the affected controls and announced.
- Keep calculator output, units, assumptions and formulas legible.
- Use sliders only where the calculator has a defensible bounded range.
- Keep the full calculator workflow available without an account.
- Preserve keyboard operation, visible focus, touch-friendly targets and reduced-motion support.

## Tokens

### Semantic colour tokens
| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--page` | `#f2f2f2` | `#111111` | Page background |
| `--paper` | `#ffffff` | `#1c1c1c` | Main surfaces |
| `--paper-2` | `#e9e9e9` | `#282828` | Secondary surface |
| `--ink` | `#111111` | `#f5f5f5` | Primary text/action |
| `--muted` | `#555555` | `#c5c5c5` | Supporting text |
| `--quiet` | `#707070` | `#a2a2a2` | Low-priority metadata |
| `--line` | `#d8d8d8` | `#3a3a3a` | Dividers |
| `--line-strong` | `#a6a6a6` | `#666666` | Control/card borders |
| `--accent` | `#111111` | `#ffffff` | Active/primary |
| `--night` | `#101010` | `#080808` | High-contrast surface |

No gradients, glass effects, decorative colour accents or rounded card corners.

### Typography
- Display and headings: Sora, with clear size and weight steps.
- Interface/body: Inter.
- Numeric and formula details: IBM Plex Mono.
- Use tabular numerals for changing values; reserve monospace for numbers, formulas and compact metadata.

### Geometry and spacing
- Cards and controls use square corners.
- 4px spacing base: 4, 8, 12, 16, 20, 24, 32px.
- Borders define card boundaries; soft offset shadows are used only for elevation, never hard block shadows.
- Content width and grid density adapt to the available viewport.

## Components

### Buttons
- **Primary:** solid black, white label, action icon on the trailing edge.
- **Secondary:** white/paper fill with strong border.
- **Ghost/icon:** transparent at rest, gains a clear surface on hover/focus.
- **Destructive/error:** explicit text and error treatment; never colour alone.
- States: default, hover, focus-visible, active, disabled and loading where asynchronous work exists.
- Minimum touch target: 44px.

### Cards
- **Featured tool:** larger dark card, category metadata, clear title, short description and explicit open action.
- **Directory tool:** bordered white card, icon tile, title, two-line description and bottom action row. Three columns wide, two on tablet, one on narrow phones.
- **Benefit:** compact explanatory card with one icon, heading and one sentence.
- **Input field:** inset bordered field group with persistent label, value control and optional range control.
- **Result:** high-contrast black panel with a large value, supporting breakdown, input recap and copy action.
- **Formula:** paper panel with formula and a concise assumptions note.
- **Related tool:** compact bordered action card.

### Controls
- Search: full-width bordered control with visible search affordance and a clear action.
- Category filters: rectangular segmented buttons with a distinct selected state and `aria-pressed`.
- Numeric inputs: persistent labels, clear focus border, tabular numerals, appropriate mobile input mode.
- Range inputs: show current value in the paired field; only present where a useful range is defined.
- Errors: linked with `aria-describedby`, marked with `aria-invalid`, and announced with an alert region.
- Results: announce the updated primary value through a concise status region.

## Layout patterns
- Home: compact hero with live percentage example; horizontal featured-tool rail; searchable category groups; calculator cards; short benefit cards.
- Calculator: breadcrumb; title and concise description; two-column input/result workspace on wide screens; stacked cards on mobile; formula and related-tool cards below.
- Content pages: narrow reading measure and simple footer.

## Motion
- 150–220ms transitions for control and card feedback.
- Small lift and border/background change for interactive cards.
- Result value gets a restrained entrance only when it changes.
- Horizontal carousel uses native touch scrolling and scroll snap.
- Respect `prefers-reduced-motion`; no decorative looping motion.

## Accessibility and responsive behavior
- Visible focus indicator with adequate contrast.
- All icon-only controls have accessible names.
- Labels remain visible after entry; placeholders are not labels.
- Error text is associated with fields and is not conveyed by colour alone.
- Keyboard, touch and screen-reader flows are supported.
- Layout reflows without horizontal page scrolling down to 320px.
- Touch controls have at least 44px targets.
- Test 320px, 390px, 720px, 980px and wide desktop widths, including 200% zoom.

## Content voice
Short, useful, neutral. Prefer labels like “Calculate”, “Reset”, “Copy result” and “Open calculator”. Avoid redundant eyebrow labels, repeated claims, long card descriptions and filler text.

## Quality gate
A change is not complete until typecheck, tests and production build pass, and the deployed version is checked at desktop and mobile sizes. If a real browser capture is unavailable, state that visual QA remains outstanding rather than claiming it passed.
