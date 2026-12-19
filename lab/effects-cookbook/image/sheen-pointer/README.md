# Glare / sheen following pointer
Group: Image effects | Slug: `image/sheen-pointer` | Status: NEW (not in our first finals)

## What it does
A soft diagonal highlight tracks the pointer across a card, as light catching a glossy print.

## Wow level: 3/5
noticeable, people remember the moment. A glossy band slides across a card as the pointer moves, like a foil or varnish; adds material feel to product cards.

## How to use (3 lines)
1. Add class `fx-sheen` to a card; include `effect.js`.
2. Set `--sheen` colour and `--w` band width (default 18%).
3. Fixed rest position via `--rest` (default 50%).

## Weight
583 bytes CSS + 344 bytes JS = 927 bytes raw (536 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: One registered percentage changes; a gradient repaints on a small card. On touch it follows the finger while dragging.

## Reduced-motion twin
The sheen stays fixed at its rest position: a printed highlight that does not move.

## Accessibility
Decorative overlay with pointer-events none; does not cover text contrast (soft-light blend, low alpha).

## Suits
bakery / product, farm / place, furniture / catalogue, maker / jewellery, portfolio

## Needs from the business
Nothing; best on glossy product or packaging shots.

## Known limits
Soft-light on very bright photos is subtle; use screen blend for dark cards.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/@property
- https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 1, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
