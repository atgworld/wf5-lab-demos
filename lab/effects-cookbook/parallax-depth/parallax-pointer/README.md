# Pointer parallax (layers follow cursor)
Group: Parallax / depth | Slug: `parallax-depth/parallax-pointer` | Status: NEW (not in our first finals)

## What it does
Layers shift by different amounts opposite the pointer position over the frame, springing back to centre when it leaves.

## Wow level: 3/5
noticeable, people remember the moment. Layers lean against the cursor like a diorama; delightful on desktop, absent on touch.

## How to use (3 lines)
1. Give `.fx-pp` layers `.fx-pp__l` with `style="--depth:.3"`.
2. Include `effect.js`; tune `--reach` (px, default 28).
3. Same layer sources as scroll parallax.

## Weight
441 bytes CSS + 470 bytes JS = 911 bytes raw (481 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Transform only, and only when a fine pointer exists (touch: nothing runs).

## Reduced-motion twin
Layers sit still; depth comes from overlap. JS does not attach.

## Accessibility
Decorative only. Nothing important moves under the pointer; no hover-only information.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
Same as layered parallax: cut-outs with repaired plates.

## Known limits
Desktop only unless you add deviceorientation (needs permission on iOS). Edges of oversized layers must cover the shift.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/API/Element/pointermove_event
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 15, pixel diff 9.06% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
