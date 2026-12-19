# Relightable surface (normal map)
Group: Light and material | Slug: `light-material/webgl-relight-normal-map` | Status: PROVEN in concept in experiments/rockledge-07-relight-concept and final-rockledge-v1 (interactive relight rated best feel); this WebGL2 version is NEW

## What it does
A WebGL2 shader turns a height map into normals and lights it with a point light that follows the pointer (diffuse plus specular), so grain and carving rake with the light.

## Wow level: 4/5
signature moment a visitor would mention. The light moves with your finger or cursor and the grain answers with real shading; it is the most physical-feeling effect in the set, and it was the best-feeling on the farm slab. Works for SURFACES (wood, stone, paper, metal), not for food or furniture geometry.

## How to use (3 lines)
1. Replace `height()` with your height or grey map (or normal map: skip the derivative step).
2. Set `data-bump` (default 6) for depth, `data-spec` for sheen.
3. Colour ramp in the shader (`base`) can be replaced by sampling your colour photo.

## Weight
251 bytes CSS + 3086 bytes JS = 3337 bytes raw (1696 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Full-quad shader with 5 texture reads; redraws only while the light eases. Idle cost is zero.

## Reduced-motion twin
The light still follows the pointer but with no easing and no idle motion (direct manipulation by the visitor, like dragging); the start angle is a fixed flattering one.

## Accessibility
Canvas role=img with label; decorative. Never place important text on the lit surface without a plain-text copy.

## Suits
farm / place, furniture / catalogue, maker / jewellery, portfolio

## Needs from the business
A height or normal map of a real surface (can be derived from a photo of the surface under flat light); our lab notes say real 6 to 8 light angle photos are better for food and furniture.

## Known limits
Plasticky for 3D objects such as food (confirmed on the bakery and furniture finals). Grey-from-photo normals invent detail; real capture is better.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. WebGL2 widely available; checked only with software rendering (SwiftShader).

## Sources / inspiration
- https://webgl2fundamentals.org/webgl/lessons/webgl-3d-lighting-point.html
- https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 0, pixel diff 96.78% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 96.27% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
