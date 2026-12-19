# Line mask reveal
Group: Text | Slug: `text/line-mask-reveal` | Status: NEW (not in our first finals)

## What it does
Each line of a heading rises out of a clipped slot, one after another, as the heading enters the screen.

## Wow level: 3/5
noticeable, people remember the moment. The editorial classic: lines slide up from behind an invisible edge. Looks expensive for almost no cost.

## How to use (3 lines)
1. Wrap each line: `<span class="l"><span>text</span></span>` inside `.fx-lm`.
2. Set `--step` (stagger %, default 9%) and `--rise` (start offset, default 110%).
3. Line breaks are yours (set by hand for phones and desktop).

## Weight
762 bytes CSS + 0 bytes JS = 762 bytes raw (351 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Transform only; no filters.

## Reduced-motion twin
Lines are in place; the heading fades in as one block with the scroll (opacity only).

## Accessibility
Plain text in DOM order. Hand-broken lines should not break sentence meaning for screen readers (use aria-label on the heading if lines are split mid-phrase).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Line breaks are manual, so responsive wrapping needs care; clipped slot cuts descenders unless padding-bottom is added (included). Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/overflow
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 3, pixel diff 2.83% | @390: style delta 3, pixel diff 10.27%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 1, pixel diff 2.74% | @390: style delta 1, pixel diff 8.01%
- Verdict: PASS
