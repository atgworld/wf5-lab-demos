# Range slider as a ruler (budget filter)
Group: Data / UI motion | Slug: `data-ui/range-ruler` | Status: PROVEN in experiments/final-rockledge-v1 (folding rule budget filter)

## What it does
A native range input is skinned as a ruler with ticks and a pin thumb; items above the chosen value dim and sink (never hide or reorder), driven by one CSS variable.

## Wow level: 3/5
noticeable, people remember the moment. A slider drawn as a measuring ruler that dims what you cannot afford answers the buyer first question physically. Proven on the farm gift shop; not flashy but memorable.

## How to use (3 lines)
1. Markup: `.fx-ruler` (with `style="--v:60"`), a range input and `li[style="--p:PRICE"]` items.
2. Include `effect.js` (2 lines: writes --v and the output text).
3. Change min/max on the input and the tick spacing via `--ticks`.

## Weight
1817 bytes CSS + 229 bytes JS = 2046 bytes raw (796 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Opacity and translate on a handful of list items on input.

## Reduced-motion twin
Items change state instantly (dim, no sinking) when the value changes.

## Accessibility
It is a native input[type=range]: keyboard arrows, Home/End, screen readers announce the value; output element shows the value as text. Dimmed items stay readable (opacity .3 minimum) and in order.

## Suits
farm / place, furniture / catalogue, bakery / product, maker / jewellery, restaurant

## Needs from the business
Real prices (or any numeric attribute) per item.

## Known limits
Price clusters crowd the left on phones when the range is wide (a non-linear scale would help). Prices must be numbers in --p.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range
- https://developer.mozilla.org/en-US/docs/Web/CSS/clamp
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (key): @1440: style delta 27, pixel diff 30.24% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 23, pixel diff 30.1% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
