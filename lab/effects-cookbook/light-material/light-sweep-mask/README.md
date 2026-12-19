# Masked light sweep across an object
Group: Light and material | Slug: `light-material/light-sweep-mask` | Status: PROVEN in experiments/final-rockledge-v1 (beam masked to slab alpha) and final-shackletonthomas-v1 (raking light on wood only)

## What it does
A soft beam crosses an object as you scroll, clipped to the object own silhouette by an alpha mask, so the background is never lit.

## Wow level: 4/5
signature moment a visitor would mention. Light that glints only on the object, not on the background, is what made the farm slab hero feel real. Needs a clean cut-out to deliver; with a stand-in shape it demonstrates the mechanism.

## How to use (3 lines)
1. Set `--cutout:url(your-alpha.png)` (a transparent PNG/SVG of the object shape) on `.fx-sweep`.
2. Use the same image as the base object so beam and object align.
3. Tune `--beam` (colour) and the scroll range via `--from`/`--to`.

## Weight
975 bytes CSS + 0 bytes JS = 975 bytes raw (563 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Background-position animation on one masked layer; no filters.

## Reduced-motion twin
The beam is parked at a flattering static position (light from the side); no sweep.

## Accessibility
Decorative. The object image keeps its alt text; do not light unwritten text before it is read (light after the moment, per the ladder).

## Suits
bakery / product, farm / place, furniture / catalogue, maker / jewellery, portfolio

## Needs from the business
A transparent cut-out of the real object (repair edges per ladder step C).

## Known limits
Needs http (mask-image from files is blocked on file://; data URIs are fine). Ragged cut-outs show ragged light. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 1, pixel diff 8.36% | @390: style delta 1, pixel diff 0%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
