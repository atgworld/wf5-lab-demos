# Photo to 2.5D (mesh depth parallax)
Group: Three.js (WebGL2) | Slug: `three/depth-parallax` | Status: NEW (not in our first finals)

## What it does
A photo and a grey depth map drive a subdivided plane: each vertex is pushed toward the camera by its depth value, and the camera sways with the pointer, so near objects slide more than far ones. Demo draws its own picture and depth map in code.

## Wow level: 4/5
signature moment a visitor would mention. A flat picture becomes a shallow 3D diorama with real perspective parallax. The strongest cheap hero for any business that has one good photograph.

## How to use (3 lines)
1. Replace `scene(false)` with your photo texture and `scene(true)` with its depth map (white = near), same size; keep the host `.fx3-dp`.
2. Tune `uDepth` (default .34) and the camera sway (.16 / .1) for strength.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
515 bytes CSS + 2874 bytes JS = 3389 bytes raw (1690 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: 10k-vertex plane and one texture lookup per pixel; redraws only while the pointer is moving, sleeps otherwise. DPR capped at 1.5.

## Reduced-motion twin
One still frame, centred. No sway, no pointer response; the picture alone carries the page. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Host has role=img and a label; the real photo with proper alt text should also exist in the page content if it carries meaning. Keyboard users get the still frame.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
One photo and one depth map of identical size (AI depth models work; edges halo, so keep depth low).

## Known limits
Large depth values stretch pixels at silhouettes. Touch: pointer sway only while dragging a finger; no gyroscope.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2. Checked only under software rendering (SwiftShader).

## Sources / inspiration
- https://threejs.org/docs/#api/en/geometries/PlaneGeometry
- https://threejs.org/docs/#api/en/materials/ShaderMaterial
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pointer): @1440: style delta 0, pixel diff 6.38% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
