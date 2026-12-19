# Film grain + vignette + light leak
Group: Shader / WebGL2 | Slug: `shader-webgl2/webgl-grain-vignette` | Status: NEW (not in our first finals)

## What it does
A transparent WebGL2 overlay draws animated film grain, a soft vignette and a warm light leak over any section, without touching the content beneath.

## Wow level: 3/5
noticeable, people remember the moment. A cheap way to make flat gradients and photos feel photographed; felt more than seen. Easy to overdo.

## How to use (3 lines)
1. Put `<canvas class="fx-gv" aria-hidden="true">` as the last child of a `position:relative` block (`.fx-gv-host`).
2. Tune `--grain` via `data-grain` (default .12) and the leak colour in the shader.
3. Grain refreshes at about 12 fps and pauses off-screen or in a hidden tab.

## Weight
254 bytes CSS + 2250 bytes JS = 2504 bytes raw (1343 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: A half-resolution canvas redrawn 12 times a second while visible; use on one section, not the whole page, on low-end phones.

## Reduced-motion twin
One still frame of grain, vignette and leak is drawn and never updated: the same mood, no flicker.

## Accessibility
aria-hidden overlay, pointer-events none; grain at 12% never lowers text contrast below AA on a dark base (check yours). No flashing: noise is low amplitude and 12 fps.

## Suits
bakery / product, farm / place, restaurant, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Canvas overlays above video/photos can cost battery on long pages; keep to hero. Colours are fixed in the shader.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. WebGL2 widely available; checked only with software rendering (SwiftShader).

## Sources / inspiration
- https://webgl2fundamentals.org/
- https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 0, pixel diff 73.14% | @390: style delta 0, pixel diff 73.54%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
