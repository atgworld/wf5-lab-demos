# Stacked cards
Group: Sticky / pinned scenes | Slug: `sticky-scene/stacked-cards` | Status: NEW (not in our first finals)

## What it does
Full-width cards stick near the top one after another; each earlier card scales down and darkens as the next covers it.

## Wow level: 3/5
noticeable, people remember the moment. Cards pile up like a deck and recede as the next one lands; a clear way to sequence 3 to 5 things.

## How to use (3 lines)
1. Markup: `.fx-stack > .fx-sc[style="--i:N"] > .fx-sc__card`.
2. Set `--peek` (offset per card, default 1.1rem) and `--card-h` (default 70svh).
3. No JS.

## Weight
630 bytes CSS + 0 bytes JS = 630 bytes raw (363 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Sticky plus scale and filter on 3 to 5 large layers; fine on recent phones, test on older.

## Reduced-motion twin
No sticking or scaling: the cards flow as an ordinary vertical list with space between them.

## Accessibility
DOM order is reading order; no scroll hijacking (native scroll). Content in covered cards remains in the tab order, so keep links off covered cards or use inert.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
3 to 5 cards of similar height.

## Known limits
Total card height must stay inside the viewport; very tall cards break the effect. Last card does not scale. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/demo/stacking-cards/
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pin): @1440: style delta 4, pixel diff 95.66% | @390: style delta 4, pixel diff 91.64%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 95.77% | @390: style delta 0, pixel diff 91.73%
- Verdict: PASS
