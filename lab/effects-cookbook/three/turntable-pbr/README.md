# Product turntable with studio lighting
Group: Three.js (WebGL2) | Slug: `three/turntable-pbr` | Status: NEW (not in our first finals)

## What it does
A jar built from a lathe profile with a physically based glaze (clearcoat, sheen) and a metal band, lit by a generated softbox environment (prefiltered once), spinning slowly on a shadowed floor. Drag or arrow keys turn it.

## Wow level: 4/5
signature moment a visitor would mention. A product that looks photographed: glossy clearcoat, real reflections, soft contact shadow, drag to turn. People remember products they have turned in their hands.

## How to use (3 lines)
1. Replace the lathe meshes with your GLB (GLTFLoader is a separate 40 KB file in three.js examples/jsm; vendor it the same way).
2. Change `color`, `roughness`, `clearcoat` on the material to match the product.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
741 bytes CSS + 3736 bytes JS = 4477 bytes raw (1944 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: One draw per mesh, MSAA, no shadows maps (fake blob). Environment is prefiltered once at load. DPR capped at 1.75.

## Reduced-motion twin
One still frame at a flattering angle. No auto-spin; dragging or arrow keys still turn it (that is the visitor acting). No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Focusable host with arrow-key rotation and a text label naming the product; provide the product facts in normal HTML next to it.

## Suits
bakery / product, furniture / catalogue, maker / jewellery, farm / place

## Needs from the business
A real model (GLB, ideally under 1 MB with Draco/meshopt) or a product scanned/modelled; correct PBR textures. Without a model this stays a showpiece, not a product page.

## Known limits
Stand-in geometry only. No HDRI file is used; for exact brand reflections load a small .hdr/.exr (about 1 MB).

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/materials/MeshPhysicalMaterial
- https://threejs.org/docs/#api/en/extras/PMREMGenerator
- https://threejs.org/docs/#api/en/geometries/LatheGeometry
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 0, pixel diff 0.48% | @390: style delta 1, pixel diff 4.64%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
