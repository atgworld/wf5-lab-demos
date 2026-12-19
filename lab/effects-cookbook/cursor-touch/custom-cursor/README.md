# Custom cursor (dot + trailing ring)
Group: Cursor / touch | Slug: `cursor-touch/custom-cursor` | Status: NEW (not in our first finals)

## What it does
A small dot tracks the pointer exactly and a larger ring follows with easing, growing over links and buttons. The native cursor stays visible.

## Wow level: 3/5
noticeable, people remember the moment. A trailing ring that swells over links adds personality on desktop; zero value on phones and some visitors find it irritating, so it stays an accent, not the main thing.

## How to use (3 lines)
1. Add class `fx-cursor-zone` to the section where it should appear; include `effect.js`.
2. Set `--accent` and `--size` (ring diameter, default 36px).
3. Mark special targets with `data-cursor` to grow the ring.

## Weight
787 bytes CSS + 1010 bytes JS = 1797 bytes raw (858 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Does nothing on touch devices (fine pointer only); on desktop a single rAF loop runs only while the pointer moves.

## Reduced-motion twin
The ring follows instantly (no lag, no growth transition); dot and ring still show where the pointer is.

## Accessibility
Cursor elements are aria-hidden and pointer-events none; the native cursor stays so nobody loses their pointer. Never hide the real cursor without a contrast-safe replacement.

## Suits
maker / jewellery, portfolio, farm / place, furniture / catalogue, restaurant

## Needs from the business
Nothing.

## Known limits
Desktop only; native cursor is kept on purpose (hiding it is possible but risky). Zone-limited so it does not fight with maps or forms.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 2, pixel diff 0.16% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff 0.16% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
