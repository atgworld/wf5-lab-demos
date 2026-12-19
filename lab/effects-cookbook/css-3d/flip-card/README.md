# Flip card (accessible)
Group: CSS 3D | Slug: `css-3d/flip-card` | Status: NEW (not in our first finals)

## What it does
A button-card flips in 3D to show a back face; state is a real aria-pressed toggle, and the hidden face is removed from the accessibility tree.

## Wow level: 2/5
pleasant, expected. Flipping to reveal a second face is a familiar device; its value is fitting two pieces of information in one tile.

## How to use (3 lines)
1. Markup: `button.fx-flip[aria-pressed=false] > .fx-flip__in > .fx-flip__a + .fx-flip__b`; include `effect.js`.
2. Set `--duration` (default .7s) and `--w` / `--h` for size.
3. Keep both faces to short text or an image.

## Weight
1035 bytes CSS + 298 bytes JS = 1333 bytes raw (641 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Single rotation per tap; backface hidden.

## Reduced-motion twin
No rotation: the faces cross-fade (150ms). Same toggle, same states.

## Accessibility
Native button with aria-pressed; the face not shown is aria-hidden; keyboard Enter/Space flip; focus ring visible. Never hover-only.

## Suits
bakery / product, farm / place, furniture / catalogue, maker / jewellery, portfolio

## Needs from the business
Two short facets per item (name/story, name/price).

## Known limits
Long back-face text overflows; 3D rendering softens thin fonts mid-flip.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/backface-visibility
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 2, pixel diff 99.58% | @390: style delta 2, pixel diff 99.58%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 3, pixel diff 99.58% | @390: style delta 3, pixel diff 99.58%
- Verdict: PASS
