# Fade-up reveal
Group: Scroll reveals | Slug: `scroll-reveal/reveal-fade-up` | Status: PROVEN in experiments/final-rockledge-v1 (E4 reveals; rated least wow for effort there)

## What it does
Elements drift up a short distance and fade in as they enter the screen, driven by scroll position so it reverses on scroll-up.

## Wow level: 2/5
pleasant, expected. The baseline reveal. Nice in moderation; a plain fade-up is not a signature, which is why it is a 2 and not more.

## How to use (3 lines)
1. Add class `fx-ru` to any block.
2. Tune `--dist` (default 32px) and the range via `--from`/`--to` (percent of entry).
3. No JS.

## Weight
311 bytes CSS + 0 bytes JS = 311 bytes raw (194 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Opacity and translate only, compositor-friendly.

## Reduced-motion twin
Blocks only fade (opacity), no travel.

## Accessibility
Content exists in DOM and order; if animation-timeline is unsupported it is simply visible. Do not hide content people must find via search-in-page.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Elements near the very bottom of the page can never reach full opacity if the page ends before the range finishes (add bottom padding). Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 6, pixel diff 51.93% | @390: style delta 6, pixel diff 38.99%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 3, pixel diff 51.92% | @390: style delta 3, pixel diff 38.93%
- Verdict: PASS
