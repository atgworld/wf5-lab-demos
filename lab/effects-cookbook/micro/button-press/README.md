# Button press (spring depress)
Group: Micro-interactions | Slug: `micro/button-press` | Status: NEW (not in our first finals)

## What it does
A chunky button that sits on a hard shadow, lifts a hair on hover and depresses into the page on press with a springy return.

## Wow level: 2/5
pleasant, expected. Tactile and well made, but every visitor has seen a pressed button.

## How to use (3 lines)
1. Add class `fx-press` to a button or link.
2. Set `--accent` (colour) and `--duration` on the element or a parent.
3. Load `_shared/tokens.css` for the shared spring, or rely on the built-in fallback.

## Weight
1003 bytes CSS + 0 bytes JS = 1003 bytes raw (477 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Only translate and box-shadow transitions on interaction; no scroll or rAF work.

## Reduced-motion twin
No movement at all. Hover brightens, press shows an inset shadow and darker fill, so the press is still visible without travel.

## Accessibility
Native button, keyboard Enter/Space work, visible focus ring kept (3px outline). Press state is not hover-only.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Brand accent colour only.

## Known limits
Hard shadow is a flat-design look; needs recolouring to match soft brands.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear
- https://developer.mozilla.org/en-US/docs/Web/CSS/:active
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (press): @1440: style delta 2, pixel diff 1.94% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff 3.05% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
