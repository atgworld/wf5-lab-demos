# Glow following the pointer (spotlight cards)
Group: Light and material | Slug: `light-material/glow-pointer` | Status: NEW (not in our first finals)

## What it does
Each dark card shows a radial glow and a glowing border at the pointer position; the light carries across neighbouring cards.

## Wow level: 3/5
noticeable, people remember the moment. A soft light and a lit border follow the cursor across a card grid; it makes dark UI feel premium on desktop. Common in SaaS, so 3 at most.

## How to use (3 lines)
1. Add class `fx-glow` to the grid and `.fx-glow__c` to each card; include `effect.js`.
2. Set `--glow` colour and `--r` radius (default 240px).
3. Needs a dark card surface to read.

## Weight
1264 bytes CSS + 340 bytes JS = 1604 bytes raw (750 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Gradient repaint of the hovered cards only; nothing on touch devices.

## Reduced-motion twin
No moving light: hovered card gets a steady border highlight (no follow).

## Accessibility
Pure decoration; text contrast is set by the dark card colour, not by the glow. Keyboard focus shows a normal ring.

## Suits
maker / jewellery, portfolio, service, bakery / product, restaurant

## Needs from the business
Nothing; requires dark card surfaces.

## Known limits
Light-on-dark only. Many large cards repaint on every move; keep under about 12.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/mask-composite
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 32, pixel diff 53.62% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
