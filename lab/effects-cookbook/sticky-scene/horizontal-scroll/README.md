# Horizontal scroll scene
Group: Sticky / pinned scenes | Slug: `sticky-scene/horizontal-scroll` | Status: PROVEN in experiments/final-roeser-v1 (bakery case, as a snap strip; pinned variant NEW)

## What it does
A tall section pins a viewport-sized stage while a row of panels slides sideways, tied to vertical scroll progress.

## Wow level: 3/5
noticeable, people remember the moment. Vertical scroll turns into a sideways gallery; engaging for a short series, annoying if long.

## How to use (3 lines)
1. Markup: `.fx-hs[style="--n:5"] > .fx-hs__pin > ul.fx-hs__track > li`.
2. Set `--n` (panel count) to size the scroll length (70svh per panel).
3. Panel width via `--w` (default 70vw capped 380px).

## Weight
808 bytes CSS + 0 bytes JS = 808 bytes raw (429 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: One transform animation of the track, compositor-driven.

## Reduced-motion twin
No pin: the row becomes a native swipe strip with scroll-snap. Same content, the visitor drives it.

## Accessibility
Native vertical scroll (no hijack). Keyboard users can tab to panels in the calm twin; in the pinned mode panels are not individually focusable, so keep interactive content out of off-screen panels.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
4 to 8 panels with equal height content.

## Known limits
Uses contain range on a tall section; Safari/Firefox may differ. Page height grows with --n. Pattern proven as a snap strip (bakery case), the pinned version is new. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/demo/horizontal-scroll/
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pin): @1440: style delta 1, pixel diff 50% | @390: style delta 1, pixel diff 50%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
