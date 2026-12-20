# Levitating product with soft shadow
Group: Three.js (WebGL2) | Slug: `three/levitate-shadow` | Status: NEW (not in our first finals)

## What it does
A bottle built from a lathe profile bobs and turns toward the pointer; a blurred shadow disc on the floor scales and fades with the height, faking contact shadow without any shadow maps.

## Wow level: 3/5
noticeable, people remember the moment. A product that floats and breathes, with a shadow that tightens as it rises. Calm, premium, and the shadow trick is the part people forget.

## How to use (3 lines)
1. Replace the lathe meshes with your product model.
2. Shadow softness is the radial gradient in effect.js; scale link is `k`.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
633 bytes CSS + 2668 bytes JS = 3301 bytes raw (1544 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
CHEAP: No shadow maps, a few meshes, reflections from a prefiltered environment.

## Reduced-motion twin
One still frame with the object resting slightly lifted. No bobbing, no pointer tilt. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Decorative; product details belong in HTML.

## Suits
bakery / product, furniture / catalogue, maker / jewellery, farm / place

## Needs from the business
A product model or at least a clean cut-out in 3D form.

## Known limits
Fake shadow assumes a flat floor and overhead light; fine for a plain studio backdrop only.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/materials/MeshBasicMaterial
- https://threejs.org/docs/#api/en/geometries/LatheGeometry
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 1, pixel diff 13.51% | @390: style delta 1, pixel diff 16.98%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
