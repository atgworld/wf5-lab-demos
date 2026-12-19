# Pinned scene with one progress variable
Group: Sticky / pinned scenes | Slug: `sticky-scene/pinned-scene-progress` | Status: PROVEN in experiments/final-rockledge-v1, final-shackletonthomas-v1 (hero pins with range tables)

## What it does
A tall section pins a stage; one registered number --fx-p runs 0 to 1 over the pin and every beat (text, shape, bar, colour) reads it with calc().

## Wow level: 4/5
signature moment a visitor would mention. Not flashy by itself, but it is the scaffold every signature moment sits on: one 0..1 number drives every beat. This is how the hero finals were built.

## How to use (3 lines)
1. Markup: `.fx-scene > .fx-scene__pin` with your beats inside; read `var(--fx-p)` in any property.
2. Set pin length with `--len` (default 400svh); write the range table (which beat, which p) before CSS.
3. Fade windows: `opacity: calc(clamp(0,(var(--fx-p) - a)*k,1) * clamp(0,(b - var(--fx-p))*k,1))`.

## Weight
1279 bytes CSS + 0 bytes JS = 1279 bytes raw (620 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: The one animated custom property changes style on the scene subtree; keep beats to transform/opacity.

## Reduced-motion twin
No pin and no progress: the beats are laid out as stacked static panels with the progress bar at 100%. Every beat is still readable.

## Accessibility
Native scroll only. Reading order equals beat order. In the calm twin all beats are visible text.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
A written range table (what moves over which p) and the real beat content.

## Known limits
Registered property on scroll re-styles the scene subtree each frame; do not put 100 elements inside. Pin length is derived from beat count. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- https://developer.mozilla.org/en-US/docs/Web/CSS/@property
- research/LADDER-v3.md (D1, D2: range table + one pin scaffold)
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pin): @1440: style delta 13, pixel diff 4.62% | @390: style delta 13, pixel diff 11.92%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
