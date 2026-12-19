# Hover zoom following the cursor
Group: Image effects | Slug: `image/hover-zoom-follow` | Status: NEW (not in our first finals)

## What it does
On hover the image zooms in and the zoom origin follows the pointer, so moving across the picture pans the magnified detail.

## Wow level: 3/5
noticeable, people remember the moment. Lets people inspect detail (grain, stitching, crumb) by moving the pointer; a genuinely useful desktop interaction.

## How to use (3 lines)
1. Add class `fx-hz` to the frame containing the image/element `.fx-hz__i`; include `effect.js`.
2. Set `--zoom` (default 2).
3. Provide a larger source image than the frame for real detail.

## Weight
678 bytes CSS + 284 bytes JS = 962 bytes raw (574 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Scale transform on one layer. On touch no hover exists, so the image is simply shown (pinch zoom still available).

## Reduced-motion twin
Hover snaps to the zoom instantly and holds the centre; no follow, no easing.

## Accessibility
Not hover-only for information: the detail also exists in the page (link to the full image). Keyboard: focusable frame zooms on focus.

## Suits
bakery / product, farm / place, furniture / catalogue, maker / jewellery, portfolio

## Needs from the business
High resolution product or place photos (2x the display size).

## Known limits
A bigger source file means more bytes; use srcset. Not useful on touch devices.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/transform-origin
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 0, pixel diff 59.89% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
