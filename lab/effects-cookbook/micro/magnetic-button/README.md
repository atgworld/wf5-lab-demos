# Magnetic button
Group: Micro-interactions | Slug: `micro/magnetic-button` | Status: NEW (not in our first finals)

## What it does
The button leans toward the pointer when the pointer comes near, then springs back when it leaves.

## Wow level: 3/5
noticeable, people remember the moment. Reads as alive and deliberate on desktop; nothing happens on touch, so it is a desktop-only delight.

## How to use (3 lines)
1. Add class `fx-mag` to a button; optional `data-radius="80"` (px reach) and `data-pull=".35"` (0..1 strength).
2. Include `effect.js` once; it binds every `.fx-mag`.
3. Change `--accent` for colour; the spring comes from `--fx-ease-spring`.

## Weight
937 bytes CSS + 505 bytes JS = 1442 bytes raw (746 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Does nothing on touch (feature-gated on hover:hover and fine pointer); on desktop one rect read per move.

## Reduced-motion twin
JS does not attach. Hover fills the button from the bottom with colour (a clip fill, no pull), so the hover is still acknowledged.

## Accessibility
Native button; the offset is visual only so the hit target stays near its real box. Keyboard users get the normal focus ring. Nothing is hover-only.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Pull moves the clickable area slightly; keep pull under .4. Not for small tap targets close to other controls.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 6, pixel diff 1.87% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 3, pixel diff 1.65% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
