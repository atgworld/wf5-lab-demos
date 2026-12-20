# Dotted wave terrain
Group: Three.js (WebGL2) | Slug: `three/dot-wave` | Status: NEW (not in our first finals)

## What it does
A 150 x 70 grid of points is lifted by layered sine waves in the vertex shader and tinted by height; the pointer is ray-cast to the ground plane and sends a ring through the grid.

## Wow level: 3/5
noticeable, people remember the moment. A field of dots rolling like swell, with a ripple under the pointer. A quiet hero background for service, studio and tech-leaning brands.

## How to use (3 lines)
1. Change the two colours in the fragment shader to the brand.
2. Wave height and speed are the constants at the top of the vertex shader.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
637 bytes CSS + 2371 bytes JS = 3008 bytes raw (1620 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: 10,500 points (3,960 on phones), one draw call, additive blending. DPR capped at 1.5.

## Reduced-motion twin
One frozen wave shape, no movement, no pointer ripple. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Decorative; text over it needs a contrast check against the brightest crest.

## Suits
service, portfolio, maker / jewellery, restaurant, bakery / product

## Needs from the business
Two brand colours; nothing else.

## Known limits
Cool, abstract look: less suited to warm hospitality unless tinted amber. Sparse points on large 4K screens.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/objects/Points
- https://threejs.org/docs/#api/en/core/Raycaster
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 0, pixel diff 23.77% | @390: style delta 0, pixel diff 14.61%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
