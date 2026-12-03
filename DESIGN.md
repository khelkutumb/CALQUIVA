# CALQUIVA Design System

## Product promise
CALQUIVA is not a generic four-function calculator clone. Its interface makes the calculation understandable: inputs, method, result, assumptions and scenario changes are visible without creating an account.

## Visual direction
Editorial precision: a calm paper-like workspace, high-contrast ink surfaces for focus, and one cobalt signal colour for actions and active states. The visual language should feel like a carefully typeset financial or analytical publication, not a playful utility template.

## Design principles
- The task leads. Remove decorative labels, filler cards and repeated icon-heading-description tiles.
- Distinguish browsing from doing: swipeable featured tools for discovery; compact rows for the full directory; dedicated calculator workspaces for calculation.
- Calculator pages prioritize input clarity, legible results, formula visibility and assumptions.
- Scenario sliders appear only where a useful and bounded range is defined. Never imply that an arbitrary range is a valid input range.
- Use motion to communicate state or affordance: horizontal scroll snap, restrained hover lift, result update. Respect reduced motion.
- Keep the interface usable by keyboard, touch and screen reader.
- Light theme is the default; dark theme is a full semantic-token counterpart.

## Tokens
| Role | Light | Dark |
|---|---|---|
| Page | #f2f1ec | #15171b |
| Surface | #ffffff | #202329 |
| Ink | #17191d | #f1f2f5 |
| Muted text | #666b73 | #b7bbc4 |
| Border | #d9d9d2 | #383d46 |
| Accent | #3157df | #91a6ff |
| Focus surface | #e9edff | #252d4d |
| High-contrast surface | #15171b | #0d0f12 |

## Typography
- Display and section headings: Manrope, 700–800.
- Interface and body: Inter, 400–700.
- Numeric micro-labels only: DM Mono.
- Use tabular numerals for changing values. Avoid decorative typefaces and excessive letter spacing.

## Components
- Header: compact, sticky, minimal navigation; square-cornered controls.
- Featured tool rail: horizontal native scroll with snap points, one featured lead item, clear category metadata, and previous/next controls. Touch swipe is native.
- Directory: searchable category groups and compact rows, not a grid of repeated cards.
- Calculator workspace: input panel paired with a high-contrast result panel.
- Scenario controls: bounded sliders only for supported calculator fields; slider changes recalculate immediately.
- Result details: output, supporting details and exact input recap; copy result action.
- Formula panel: formula and caveat, never claim an estimate is an official quote or advice.

## Motion
- 180–240ms ease-out for hover and control feedback.
- Horizontal scroll uses native smooth scrolling and CSS scroll snap.
- Result value uses a short, restrained entrance.
- prefers-reduced-motion: reduce disables non-essential transitions and animations.

## Content voice
Direct, calm, specific. Explain what a tool calculates, which assumptions matter and how to use the result. Do not claim accuracy beyond the implemented formula. Financial results are estimates, not advice.

## Do not
- Return to generic same-size icon cards across the whole homepage.
- Add gradients, glass effects, decorative blobs, random accent colours or emoji icons.
- Put a generic result placeholder in place of useful input guidance.
- Add sliders where their range would mislead users.
- Claim step-by-step workings or tax/legal coverage that the calculator does not implement.
