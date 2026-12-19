# Depth zoom (dolly through layers)
Group: Parallax / depth | Slug: `parallax-depth/depth-zoom-scroll` | Status: NEW (not in our first finals)

## What it does
A pinned stage where foreground, middle and background scale at different rates with scroll, so it feels like moving forward through the scene.

## Wow level: 4/5
signature moment a visitor would mention. The foreground rushes past the camera while the background barely moves, as in a dolly shot; with real layered photos this is a signature opening.

## How to use (3 lines)
1. Same pinned scaffold as the progress scene: `.fx-dz > .fx-dz__pin` with three layers.
2. Set speeds with `--z0`, `--z1`, `--z2` (extra scale at p=1).
3. Foreground fades after p=.7 so it never blocks the view.

## Weight
832 bytes CSS + 0 bytes JS = 832 bytes raw (459 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Scale of three large layers on scroll; keep layers under ~1600px.

## Reduced-motion twin
A single static mid-zoom frame of the same composition, no pin.

## Accessibility
Native scroll. Decorative scene: headline text lives on a non-scaling layer.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
A layered scene (3 cut-outs) to be convincing; stand-in shapes here.

## Known limits
Needs clean layers and repaired backgrounds; low-res foregrounds blur at 3x scale. Pin length is 300svh. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- https://developer.mozilla.org/en-US/docs/Web/CSS/scale
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pin): @1440: style delta 13, pixel diff 21.75% | @390: style delta 13, pixel diff 27.28%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
