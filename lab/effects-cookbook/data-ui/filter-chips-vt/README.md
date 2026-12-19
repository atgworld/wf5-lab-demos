# Filter chips with reflowing tiles (view transitions)
Group: Data / UI motion | Slug: `data-ui/filter-chips-vt` | Status: PROVEN in experiments/final-shackletonthomas-v1 (catalogue filter and sort)

## What it does
Chips filter a tile grid; each tile has its own view-transition-name so the browser animates every move, appear and disappear.

## Wow level: 3/5
noticeable, people remember the moment. Tiles slide to their new places instead of popping; it makes filtering feel physical. Proven on the 159-piece catalogue.

## How to use (3 lines)
1. Markup: `.fx-fc` with chips `[data-f="key"]` (`*` for all) and `li[data-k="key"]` tiles; include `effect.js`.
2. Tile names are set by JS (any count).
3. Tune `--duration`; the spring is the shared token.

## Weight
1079 bytes CSS + 517 bytes JS = 1596 bytes raw (820 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Each moving tile is a snapshot; fine for 6 to 30 tiles, heavy for hundreds (limit named tiles to the visible ones).

## Reduced-motion twin
Tiles do not travel: the grid cross-fades once (150ms) to the new set.

## Accessibility
Chips are buttons with aria-pressed; hidden tiles use `hidden` (removed from tab order and accessibility tree); result count should be announced via an aria-live region in production.

## Suits
furniture / catalogue, bakery / product, farm / place, maker / jewellery, restaurant, portfolio

## Needs from the business
Real categories per item.

## Known limits
Needs startViewTransition (without it the filter still works, instantly). Do not name hundreds of tiles; name only the visible ones.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.chrome.com/docs/web-platform/view-transitions/same-document
- https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-name
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 23, pixel diff 54.08% | @390: style delta 19, pixel diff 70.8%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 23, pixel diff 54.08% | @390: style delta 19, pixel diff 70.8%
- Verdict: PASS
