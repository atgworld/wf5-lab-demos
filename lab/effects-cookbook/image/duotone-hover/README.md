# Duotone with colour on hover
Group: Image effects | Slug: `image/duotone-hover` | Status: NEW (not in our first finals)

## What it does
Photos sit in a two-colour tone (shadow and highlight colours of the brand); hover or focus fades to the original colours.

## Wow level: 2/5
pleasant, expected. Unifies mismatched photos in one brand colour pair; the hover reveal is a nice touch but the main value is consistency, not wow.

## How to use (3 lines)
1. Markup: `<a class="fx-duo"><div class="img"></div><div class="fx-duo__tone"><div class="img"></div></div></a>` (use the same image twice).
2. Set `--hi` (highlight) and `--lo` (shadow) colours.
3. Remove the second layer if you do not want a colour reveal.

## Weight
748 bytes CSS + 0 bytes JS = 748 bytes raw (380 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Blend modes on a small stack; no scroll work.

## Reduced-motion twin
Duotone stays; hover/focus swaps to colour instantly without fade.

## Accessibility
Focusable link so colour reveal is also on keyboard focus (not hover-only). Tone must not drop text contrast if text sits on it.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
A set of photos from different shoots that need a common look.

## Known limits
mix-blend-mode needs an isolated stacking context (already set). Blend mix is an approximation of a true duotone (use SVG feColorMatrix for exact ramps).

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode
- https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/grayscale
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (hover): @1440: style delta 1, pixel diff 99.93% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 1, pixel diff 99.93% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
