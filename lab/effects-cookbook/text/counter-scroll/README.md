# Number counter on scroll
Group: Text | Slug: `text/counter-scroll` | Status: NEW (not in our first finals)

## What it does
A number counts from zero to its target while its block scrolls into view, pure CSS (registered integer property plus a CSS counter).

## Wow level: 2/5
pleasant, expected. Counting up draws the eye to a fact; common in corporate sites, so it is not a surprise.

## How to use (3 lines)
1. Markup: `<div class="fx-count" style="--to:1911"><span class="fx-count__n"></span> label</div>`.
2. Change `--to`; set the range with `--from` and `--till` percentages if needed.
3. No JS.

## Weight
467 bytes CSS + 0 bytes JS = 467 bytes raw (285 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Text-only repaint of a small span per frame while in range.

## Reduced-motion twin
The final number is shown immediately; no counting.

## Accessibility
Generated content from a CSS counter is read as its final value in most readers; put the true number in an aria-label or visually-hidden text for certainty. Never count up time-critical info (hours, price).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
A real, checkable fact (year, count, rating). Do not invent figures.

## Known limits
Integers only; no thousands separator or decimals (use two counters or JS for formatting). Counter text cannot be selected or copied. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/@property
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 1, pixel diff 0% | @390: style delta 1, pixel diff 0%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
