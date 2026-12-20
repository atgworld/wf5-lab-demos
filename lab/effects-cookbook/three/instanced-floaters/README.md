# Instanced floating objects
Group: Three.js (WebGL2) | Slug: `three/instanced-floaters` | Status: NEW (not in our first finals)

## What it does
An InstancedMesh holds 260 low-poly pebbles with per-instance colour; each bobs on its own phase and is pushed away from the pointer. All matrices update in one buffer upload.

## Wow level: 3/5
noticeable, people remember the moment. A drift of objects that parts around the pointer: lively and brand-colourful, and 260 objects cost one draw call.

## How to use (3 lines)
1. Swap `IcosahedronGeometry` for your own shape (a leaf, a bean, a tile).
2. Change the five colours in `pal`; `N` sets the count (140 under 600px).
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
745 bytes CSS + 2202 bytes JS = 2947 bytes raw (1451 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: One draw call; CPU updates 260 matrices per frame (cheap). 140 on phones.

## Reduced-motion twin
A single frozen arrangement. No drift and no pointer push. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Decorative; keep headline text contrast over the busiest frame.

## Suits
bakery / product, farm / place, restaurant, maker / jewellery, portfolio, service

## Needs from the business
A simple recognisable shape from the business (menu icon, leaf, tile) to replace the pebbles.

## Known limits
Objects are small and simple; high counts of complex meshes need LOD or GPU-driven animation.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/objects/InstancedMesh
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 1, pixel diff 68.77% | @390: style delta 1, pixel diff 48.6%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
