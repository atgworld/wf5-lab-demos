# Focus pull (blur to sharp)
Group: Scroll reveals | Slug: `scroll-reveal/reveal-focus-pull` | Status: NEW (not in our first finals)

## What it does
A large image starts slightly oversized and blurred and sharpens into place as it enters.

## Wow level: 3/5
noticeable, people remember the moment. Like a camera racking focus; striking on large imagery, costly if overused.

## How to use (3 lines)
1. Add class `fx-fp` to an image or media block.
2. Tune `--blur` (default 14px) and `--zoom` (default 1.2).
3. Use on one hero-sized image per page.

## Weight
322 bytes CSS + 0 bytes JS = 322 bytes raw (211 bytes gzipped). No assets, no libraries.

## Phone cost
HEAVY: Blur on a large layer is re-rasterised each frame on scroll; use only on one image and keep it under ~800px wide.

## Reduced-motion twin
The image is sharp and in place; it simply fades in with scroll.

## Accessibility
Image alt text unaffected. Blur starts and ends within the entry range, so the image is never left blurred for stationary readers (ends at 70% entry).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
One high quality image (stand-in here).

## Known limits
filter: blur is the cost; test on a real phone. No benefit on small thumbnails. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/blur
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 3, pixel diff 99.74% | @390: style delta 3, pixel diff 96.51%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 1, pixel diff 99.77% | @390: style delta 1, pixel diff 96.79%
- Verdict: PASS
