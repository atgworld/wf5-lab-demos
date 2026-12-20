# Glass objects with real refraction
Group: Three.js (WebGL2) | Slug: `three/glass-refraction` | Status: NEW (not in our first finals)

## What it does
MeshPhysicalMaterial with transmission, thickness and index of refraction renders a bottle, a sphere and a ring in glass over a striped wall that slowly shifts, so the bending is obvious.

## Wow level: 4/5
signature moment a visitor would mention. Clear glass that actually bends what is behind it. Reads as expensive and material; ideal for drinks, perfumery, jewellery or a signature object.

## How to use (3 lines)
1. Swap the three stand-in meshes for your own model.
2. Tune `thickness`, `ior`, `attenuationColor` on the glass material.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
549 bytes CSS + 2376 bytes JS = 2925 bytes raw (1445 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
HEAVY: Three.js renders the opaque scene a second time into a buffer for transmission. Use on one hero only, DPR capped at 1.25, and prefer the poster on low-end phones.

## Reduced-motion twin
One still frame; nothing rotates or shifts. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Decorative; do not carry key information inside the glass.

## Suits
restaurant, bakery / product, maker / jewellery, portfolio

## Needs from the business
A proper model of the product or object; a colourful backdrop to refract.

## Known limits
Slowest effect here. Rough glass (frosted) needs a higher-cost blur chain; avoid many transmissive objects.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/materials/MeshPhysicalMaterial.transmission
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 1, pixel diff 51.81% | @390: style delta 0, pixel diff 76.73%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
