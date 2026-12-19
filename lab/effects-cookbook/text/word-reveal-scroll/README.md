# Word-by-word reveal on scroll
Group: Text | Slug: `text/word-reveal-scroll` | Status: NEW (not in our first finals)

## What it does
Each word of a statement rises, unblurs and fades in, staggered, tied directly to scroll position (not a timer).

## Wow level: 3/5
noticeable, people remember the moment. Words lift and sharpen in sequence as the line enters; strong for a single brand sentence, tiring if used on every paragraph.

## How to use (3 lines)
1. Add class `fx-wr` to a heading or short paragraph; include `effect.js` (splits words, 200 bytes).
2. Tune `--step` (stagger in %, default 2.2%) on the element.
3. Keep it to one or two sentences per page.

## Weight
596 bytes CSS + 503 bytes JS = 1099 bytes raw (575 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Per-word transform+opacity+blur on scroll; blur is the costly part. Drop the blur line for older phones.

## Reduced-motion twin
Words are not split into motion: the whole sentence fades in once with the scroll (opacity only, no lift, no blur).

## Accessibility
Words stay real text in order; if JS fails the sentence is simply visible. Do not use for text people must read instantly (prices, hours).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing; real brand sentence.

## Known limits
Splits only text nodes; inline links keep working but a split link underlines per word. Long copy staggers beyond the range (raise --step carefully). Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- https://scroll-driven-animations.style/
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 36, pixel diff 13.26% | @390: style delta 36, pixel diff 26.32%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 1, pixel diff 11.81% | @390: style delta 1, pixel diff 19.6%
- Verdict: PASS
