# Cover-flow strip
Group: CSS 3D | Slug: `css-3d/cover-flow` | Status: NEW (not in our first finals)

## What it does
A scroll-snap strip whose items rotate and scale by their own horizontal position in the strip (view timeline on the inline axis).

## Wow level: 3/5
noticeable, people remember the moment. Items swing in 3D as they pass the centre of a swipe strip; a catalogue-browsing feel in pure CSS, and it is native swipe on phones.

## How to use (3 lines)
1. Items go in `.fx-cf > .fx-cf__i`.
2. Tune `--angle` (default 40deg) and `--item` (width).
3. No JS; works with touch swipe, wheel and keyboard scroll.

## Weight
702 bytes CSS + 0 bytes JS = 702 bytes raw (421 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: 3D transforms on 5 to 9 visible items while swiping; images should be small.

## Reduced-motion twin
Items stay flat and equal size; same scroll-snap strip (nothing rotates).

## Accessibility
Native horizontal scroll container: make it focusable (tabindex=0) with an accessible name so keyboard arrows scroll it.

## Suits
bakery / product, furniture / catalogue, farm / place, maker / jewellery, portfolio

## Needs from the business
6 to 12 equal-ratio product images.

## Known limits
Needs view() on the inline axis (Chrome 115+). Centre item is only perfectly flat at snap points. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/demos/cover-flow/css/
- references/EFFECTS-REFS.md section 3 (top-15 list)
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (hscroll): @1440: style delta 9, pixel diff 53.77% | @390: style delta 7, pixel diff 54.36%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 76.26% | @390: style delta 0, pixel diff 73.93%
- Verdict: PASS
