# Layered scroll parallax
Group: Parallax / depth | Slug: `parallax-depth/parallax-layers` | Status: NEW (not in our first finals)

## What it does
Three stacked layers shift vertically at different rates as the frame crosses the screen, giving a sense of depth.

## Wow level: 3/5
noticeable, people remember the moment. Depth from layers moving at different speeds is a known trick; with real cut-out layers it feels physical, with gradients it is just drift.

## How to use (3 lines)
1. Give each layer class `fx-pl__l` and `style="--depth:.2"` (far) to `1` (near).
2. Set `--shift` (px, default 60) on `.fx-pl`.
3. Layers need to be 20% taller than the frame so gaps never show.

## Weight
475 bytes CSS + 0 bytes JS = 475 bytes raw (284 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Translate only, scroll-linked on the compositor.

## Reduced-motion twin
Layers stay at their midpoint: depth by overlap and tone, no travel.

## Accessibility
Decorative; keep text outside moving layers or inside the nearest (slowest relative) layer; no hijacked scroll.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
Ideally 3 cut-out layers of one scene (background, middle, foreground) from the business photos.

## Known limits
Real photos need clean cut-outs and repaired plates behind them (see ladder C). Gaps show if shift exceeds the oversize. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 3, pixel diff 0% | @390: style delta 3, pixel diff 0%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
