# Image mask reveal (circle opens)
Group: Image effects | Slug: `image/image-mask-reveal` | Status: NEW (not in our first finals)

## What it does
The image is revealed by an expanding circle (or any polygon with the same point count) while the picture inside scales down from 1.3x.

## Wow level: 3/5
noticeable, people remember the moment. A shape opens onto the image while the image settles; more designed than a fade, still a reveal.

## How to use (3 lines)
1. Markup: `<div class="fx-mr"><div class="fx-mr__img ph"></div></div>`.
2. Change shape: set `--from` and `--to` clip-paths (matching function and point count).
3. Set `--origin` (default 50% 50%).

## Weight
626 bytes CSS + 0 bytes JS = 626 bytes raw (294 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: clip-path repaints the image each frame during the reveal only.

## Reduced-motion twin
A plain fade-in with scroll; no mask, no inner scale.

## Accessibility
Alt text on the image; mask never hides the image at rest (final clip covers all).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
A strong image whose subject is centred.

## Known limits
Subject offset from the origin needs --origin tuned. Different shape functions do not interpolate. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/basic-shape/circle
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 2, pixel diff 99.75% | @390: style delta 2, pixel diff 96.72%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 1, pixel diff 99.74% | @390: style delta 1, pixel diff 96.51%
- Verdict: PASS
