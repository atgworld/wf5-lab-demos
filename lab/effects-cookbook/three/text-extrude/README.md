# Extruded 3D lettering
Group: Three.js (WebGL2) | Slug: `three/text-extrude` | Status: NEW (not in our first finals)

## What it does
Text is drawn to a hidden canvas, scanned into horizontal runs, and each run becomes one stretched box in an InstancedMesh, giving block lettering in any installed font with no font file. The group tilts with the pointer.

## Wow level: 3/5
noticeable, people remember the moment. A word with real thickness that turns toward the pointer: sign-painter energy for shop names and openings.

## How to use (3 lines)
1. Set `data-text` on the host to your short word (3 to 8 letters work best).
2. Change the font stack in effect.js, or colour in the material.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
684 bytes CSS + 2843 bytes JS = 3527 bytes raw (1758 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
CHEAP: A few hundred boxes in one draw call.

## Reduced-motion twin
One still, slightly turned view. No tilt response, no sway. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
The visible poster and aria-label carry the word; for the page heading keep a real heading element nearby.

## Suits
restaurant, bakery / product, farm / place, maker / jewellery, portfolio, service

## Needs from the business
A short word or name; brand font if a pixel-style look is acceptable.

## Known limits
Pixel-block look, not smooth curves. TextGeometry with a typeface JSON font gives crisp outlines but needs a font file and about 200 KB of geometry code.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/objects/InstancedMesh
- https://threejs.org/docs/#examples/en/geometries/TextGeometry
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 0, pixel diff 26.45% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
