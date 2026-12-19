# Water ripples under the pointer
Group: Shader / WebGL2 | Slug: `shader-webgl2/webgl-ripple` | Status: NEW (not in our first finals)

## What it does
A WebGL2 shader distorts an image with expanding rings spawned where the pointer moves or taps (up to 8 at once).

## Wow level: 4/5
signature moment a visitor would mention. Touching a picture and watching rings spread is memorable and instantly understood; it suits water, glass, oil or anything liquid. Not for everything.

## How to use (3 lines)
1. Swap the generated picture in `source()` for your image drawn to the canvas.
2. Tune `data-strength` (default 1) and the ring speed constants in the shader.
3. Rings spawn on move (throttled) and on click or tap.

## Weight
250 bytes CSS + 3034 bytes JS = 3284 bytes raw (1726 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Full-quad shader with an 8-ring loop, only animating for about 3 seconds after each touch; idle cost is zero.

## Reduced-motion twin
No rings spawn: the picture stays still. A tap draws nothing; the page loses no information.

## Accessibility
Canvas role=img with label; decorative. Do not put important text inside the distorted image.

## Suits
bakery / product, farm / place, restaurant, maker / jewellery, portfolio

## Needs from the business
A rich image (water, glass, patterned surface) at about 1000px.

## Known limits
Distorts text inside the canvas; use for imagery only. Rings are procedural, not a real wave simulation (no reflections).

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. WebGL2 widely available; checked only with software rendering (SwiftShader).

## Sources / inspiration
- https://webgl2fundamentals.org/
- https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/uniform
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 0, pixel diff 36.4% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
