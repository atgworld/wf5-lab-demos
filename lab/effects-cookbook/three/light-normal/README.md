# Light that follows the pointer (normal map)
Group: Three.js (WebGL2) | Slug: `three/light-normal` | Status: NEW (not in our first finals)

## What it does
A height pattern is converted once to a normal map in JavaScript; a point light under the pointer relights a flat plane each frame, so every dimple shades correctly. Roughness and metalness shape the highlight.

## Wow level: 4/5
signature moment a visitor would mention. A flat surface that suddenly has texture: hammered copper, plaster or linen catching a small light as it moves. Tactile in a way a photo never is.

## How to use (3 lines)
1. Replace the generated dimples with a real height or normal texture of the material you sell (leather, wood, stone, fabric).
2. Adjust `normalScale`, `roughness`, `metalness` and the light intensity.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
621 bytes CSS + 3112 bytes JS = 3733 bytes raw (1744 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: One lit plane; the normal map is generated once (512px, about 20 ms). Redraws only while the light moves.

## Reduced-motion twin
The light rests at a fixed, flattering position; no tracking. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Decorative texture; put any real content in HTML above or beside it.

## Suits
furniture / catalogue, maker / jewellery, bakery / product, farm / place, portfolio

## Needs from the business
A seamless texture of the real material (colour + normal or height). Without it the effect is generic.

## Known limits
Pure relighting of one surface; no cast shadows. On touch it tracks the finger while dragging.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/materials/MeshStandardMaterial.normalMap
- https://threejs.org/docs/#api/en/lights/PointLight
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 0, pixel diff 97.92% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
