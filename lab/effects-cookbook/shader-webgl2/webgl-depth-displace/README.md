# Depth-map displacement (2.5D photo)
Group: Shader / WebGL2 | Slug: `shader-webgl2/webgl-depth-displace` | Status: NEW (not in our first finals)

## What it does
A tiny WebGL2 shader offsets each pixel by its depth value times the pointer position, so a still image turns into a shallow 3D diorama. Demo draws its own picture and depth map; swap in two images.

## Wow level: 4/5
signature moment a visitor would mention. A flat picture gains real parallax: near things slide more than far things as the pointer moves. With a real photo and a good depth map this is the most convincing cheap 3D.

## How to use (3 lines)
1. Replace `scene()` with `<img>` + depth `<img>` (grey, near = white); keep the canvas element `.fx-dd`.
2. Set `data-amount` (default .035) on the canvas for strength.
3. No libraries; falls back to the flat picture if WebGL2 is missing.

## Weight
197 bytes CSS + 3158 bytes JS = 3355 bytes raw (1621 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: One full-quad fragment shader, redrawn only while the pointer moves or eases; idle cost is zero. Keep the canvas at or under about 1000px wide on phones.

## Reduced-motion twin
Rendered once, flat and centred. No pointer response and no auto sway; the picture is complete without the motion.

## Accessibility
Canvas has role=img and a text label; decorative. Provide the real photo with alt text in the page for search and screen readers if the image carries content.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
One photo plus a depth map (tools/make_depth.py exists in this lab; or an image-to-depth model). Images must be same size.

## Known limits
Depth maps from models smear at edges (halo); keep amount low. Touch: only responds while dragging a finger on the canvas (no gyro).

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. WebGL2 widely available; only checked here under software rendering (SwiftShader).

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext
- https://webgl2fundamentals.org/
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 0, pixel diff 4.92% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
