# Focus ring that arrives
Group: Micro-interactions | Slug: `micro/focus-ring-draw` | Status: NEW (not in our first finals)

## What it does
The keyboard focus ring glides in from a wider offset and pulses once, instead of snapping on. Always visible, always high contrast.

## Wow level: 1/5
barely noticed, polish only. Mostly invisible polish; its job is clarity for keyboard users, not delight.

## How to use (3 lines)
1. Add class `fx-focus` to links, buttons or inputs (or apply the selector globally).
2. Set `--accent` for the ring colour.
3. Test with the Tab key; mouse clicks do not show it (:focus-visible).

## Weight
597 bytes CSS + 0 bytes JS = 597 bytes raw (307 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Outline-offset and one box-shadow pulse; only on focus.

## Reduced-motion twin
The ring appears instantly at its final offset with no pulse; it is just as visible, which is the whole point.

## Accessibility
This IS the accessibility feature: 3px ring, offset 4px, colour contrast should be checked against the page. Never remove outlines without a replacement.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Brand colour with 3:1 contrast on the page.

## Known limits
Needs enough free space around controls for the offset ring (about 8px).

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
- https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (focus): @1440: style delta 3, pixel diff 0.16% | @390: style delta 2, pixel diff 0.6%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff 0.16% | @390: style delta 2, pixel diff 0.6%
- Verdict: PASS
