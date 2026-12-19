# Success check that draws itself
Group: Delight details | Slug: `delight/success-check-draw` | Status: NEW (not in our first finals)

## What it does
On confirm, the button morphs to a success colour and an SVG tick draws itself stroke by stroke; the label changes via a live region.

## Wow level: 2/5
pleasant, expected. A tiny reward after a form action; the drawn tick feels like a handwritten confirmation. Small, but it closes the loop.

## How to use (3 lines)
1. Markup: `button.fx-check > svg path` plus `<span class="fx-check__t">`; include `effect.js` (toggles class `is-done`).
2. Set `--accent` (done colour) and `--duration`.
3. Wire the class to your real success event instead of the click.

## Weight
591 bytes CSS + 218 bytes JS = 809 bytes raw (434 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Stroke-dashoffset on one tiny path.

## Reduced-motion twin
The tick appears at once, fully drawn; colour and label still change.

## Accessibility
Label text changes (not colour-only); the button has aria-live=polite so the change is announced; focus stays on the button.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Demo toggles on click; production should toggle only after the real request succeeds. Draw time is fixed by --duration.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/stroke-dashoffset
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 6, pixel diff 1.68% | @390: style delta 6, pixel diff 6.22%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 6, pixel diff 1.68% | @390: style delta 6, pixel diff 6.22%
- Verdict: PASS
