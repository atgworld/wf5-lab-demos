# Before / after clip wipe
Group: Image effects | Slug: `image/clip-wipe` | Status: NEW (not in our first finals)

## What it does
Two stacked images; the top one is wiped away left-to-right as the pair crosses the middle of the screen, revealing the second.

## Wow level: 3/5
noticeable, people remember the moment. A wipe tied to scroll shows a transformation (raw to finished, past to present) with no controls.

## How to use (3 lines)
1. Put two `.fx-cw__a` (top) and `.fx-cw__b` (under) in `.fx-cw`.
2. Tune the range with `--from` and `--to` (default cover 30% to 60%).
3. Aspect ratio via `--ar`.

## Weight
789 bytes CSS + 0 bytes JS = 789 bytes raw (361 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: clip-path on a large layer during the wipe.

## Reduced-motion twin
A static split: left half shows image A, right half image B with a thin divider. Both are visible, nothing moves.

## Accessibility
Both images need alt text; the pair conveys one comparison, so describe it once.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
Two images of the same framing (before/after, raw/finished, past/present).

## Known limits
Images must align exactly. Only one wipe direction in CSS here. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 1, pixel diff 67.83% | @390: style delta 1, pixel diff 69.41%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
