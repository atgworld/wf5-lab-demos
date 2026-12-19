# Ripple on click
Group: Micro-interactions | Slug: `micro/ripple-click` | Status: NEW (not in our first finals)

## What it does
A circular wave grows from the exact pointer position when a button is pressed, then fades.

## Wow level: 2/5
pleasant, expected. Confirms the tap with a soft wave; familiar from app UIs, so it adds feel rather than surprise.

## How to use (3 lines)
1. Add class `fx-ripple` to a button or link.
2. Include `effect.js`; set `--duration` (default .7s); colour follows `currentColor`.
3. Keyboard activation ripples from the centre.

## Weight
534 bytes CSS + 470 bytes JS = 1004 bytes raw (587 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: One short-lived span per tap, animating scale and opacity only.

## Reduced-motion twin
The wave does not expand: a flat tint flashes at the touch point and fades (opacity only), so a tap is still acknowledged.

## Accessibility
Spans are created inside the control but are aria-hidden and pointer-events none. Works for keyboard (centre ripple).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
overflow:hidden on the control clips outlines drawn outside it; focus ring is drawn with outline-offset negative to stay inside.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerdown_event
- https://m3.material.io/foundations/interaction/states/applying-states
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 2, pixel diff 0% | @390: style delta 2, pixel diff 10.35%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff 2.81% | @390: style delta 2, pixel diff 0%
- Verdict: PASS
