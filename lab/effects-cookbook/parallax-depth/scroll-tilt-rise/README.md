# Perspective rise (plane stands up)
Group: Parallax / depth | Slug: `parallax-depth/scroll-tilt-rise` | Status: NEW (not in our first finals)

## What it does
A panel starts laid back in 3D perspective and rotates upright to face the viewer as it enters.

## Wow level: 3/5
noticeable, people remember the moment. A flat panel tips up into view like a sign being raised; a cheap way to add depth to a screenshot or menu card.

## How to use (3 lines)
1. Wrap a panel in `.fx-tr` and give it class `fx-tr__p`.
2. Tune `--tilt` (start angle, default 40deg) and `--persp` (default 900px).
3. No JS.

## Weight
402 bytes CSS + 0 bytes JS = 402 bytes raw (251 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: One 3D rotation animation; promotes a layer.

## Reduced-motion twin
The panel is upright and fades in with scroll; no 3D tilt.

## Accessibility
Text inside is rotated only during entry and ends upright; never leave tilted text as the final state.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
A panel such as a menu card, screenshot or poster image.

## Known limits
Text inside looks soft while rotated; perspective origin should be near the panel. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/perspective
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 3, pixel diff 99.74% | @390: style delta 3, pixel diff 96.51%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 1, pixel diff 99.74% | @390: style delta 1, pixel diff 96.51%
- Verdict: PASS
