# Variable-font weight on scroll
Group: Text | Slug: `text/variable-weight-scroll` | Status: NEW (not in our first finals)

## What it does
A headline grows from hairline to black weight (and slightly wider) while it crosses the screen.

## Wow level: 3/5
noticeable, people remember the moment. Letters thicken as you scroll; striking with a real variable brand font, flat with a system fallback.

## How to use (3 lines)
1. Add class `fx-vw` to a headline; set `font-family` to a variable font with a wght axis.
2. Set `--w0` and `--w1` (start and end weight) and `--s0`/`--s1` for width if the font has wdth.
3. Self-host the variable font (woff2) next to the page.

## Weight
545 bytes CSS + 0 bytes JS = 545 bytes raw (320 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Font variation changes force glyph re-layout of one line per frame; fine for one headline, bad for paragraphs.

## Reduced-motion twin
The headline sits at one strong weight (700); no animation.

## Accessibility
Weight change must not drop below readable contrast at the thin end (min wght 200). Text is plain text.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
A licensed variable font file with a wght axis (this demo uses whichever system variable font exists; on machines without one the weight will not visibly change).

## Known limits
Honest: needs a real variable font. Static fonts show no change. Reflow when weight changes (width-compensate with a wdth axis or fixed container). Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/font-variation-settings
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- https://variablefonts.io/
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 2, pixel diff 1.42% | @390: style delta 2, pixel diff 2.56%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
