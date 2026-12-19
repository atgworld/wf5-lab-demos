# 3D tilt card with glare
Group: Cursor / touch | Slug: `cursor-touch/tilt-card` | Status: NEW (not in our first finals)

## What it does
The card rotates in perspective toward the pointer position (max 10 degrees) with a soft glare under it, easing back on leave.

## Wow level: 3/5
noticeable, people remember the moment. The card leans toward the pointer with a moving highlight; instantly tactile on desktop and on touch-drag. A well-known pattern, so 3.

## How to use (3 lines)
1. Add class `fx-tilt` to a card; include `effect.js`.
2. Strength with `data-max="10"` (degrees).
3. Glare colour via `--glare`.

## Weight
795 bytes CSS + 580 bytes JS = 1375 bytes raw (704 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Transform on one element while the finger or pointer moves; vertical scroll stays native (touch-action: pan-y).

## Reduced-motion twin
The card does not tilt or glare; hover only adds a border ring.

## Accessibility
Decorative motion; links inside stay clickable; do not tilt cards that contain long text blocks.

## Suits
bakery / product, farm / place, furniture / catalogue, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Text inside looks soft at max tilt; keep 10 degrees or less.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/perspective
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 4, pixel diff 85.85% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
