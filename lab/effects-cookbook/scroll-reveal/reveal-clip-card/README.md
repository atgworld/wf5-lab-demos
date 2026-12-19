# Unfolding card (clip reveal)
Group: Scroll reveals | Slug: `scroll-reveal/reveal-clip-card` | Status: NEW (not in our first finals)

## What it does
A card is revealed by a rounded clip that opens upward while its inner content scales slightly down into place.

## Wow level: 3/5
noticeable, people remember the moment. The card is cut open from the bottom edge while its content settles; crisper than a fade.

## How to use (3 lines)
1. Markup: `<div class="fx-cc"><div class="fx-cc__in">...</div></div>`.
2. Tune `--round` (corner radius) and the range through `--to`.
3. No JS.

## Weight
645 bytes CSS + 0 bytes JS = 645 bytes raw (297 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: clip-path animation repaints the card each frame; fine for 1 to 3 cards in view.

## Reduced-motion twin
The card fades in with scroll; no clip, no scale.

## Accessibility
Content is in DOM and readable once the clip opens; clip is not used on text that must be found early.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
clip-path repaints; avoid on a screen full of cards. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 3, pixel diff 99.72% | @390: style delta 3, pixel diff 96.51%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 1, pixel diff 99.74% | @390: style delta 1, pixel diff 96.51%
- Verdict: PASS
