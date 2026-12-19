# Scrub highlight (words light up)
Group: Text | Slug: `text/scrub-highlight` | Status: PROVEN in experiments/final-roeser-v1 (word-by-word light in the 1911 text)

## What it does
A paragraph starts in faint ink and each word darkens in order as it passes the middle of the screen.

## Wow level: 3/5
noticeable, people remember the moment. Reading pace becomes the animation: words go from ghost to ink as you scroll. Proven nice on the bakery; one paragraph per page.

## How to use (3 lines)
1. Add class `fx-sh` to a paragraph; include `effect.js` (splits words, sets --i and --n).
2. Set `--dim` (ghost colour) and `--ink` (final colour).
3. Tune the band with `--from` and `--span` (percent of the scroll range).

## Weight
533 bytes CSS + 503 bytes JS = 1036 bytes raw (557 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Colour-only animation per word; no layout or filters.

## Reduced-motion twin
All words are at full ink immediately. Nothing is hidden behind scroll.

## Accessibility
Ghost ink must keep readable contrast (default dim is 35% opacity of ink, check yours). Full text is in the DOM; calm users see it at full contrast at once.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
One real paragraph of the business own words.

## Known limits
Needs a paragraph of about 15 to 60 words; very long text finishes too fast. Per-word spans split inline links. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 74, pixel diff 0% | @390: style delta 74, pixel diff 0%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
