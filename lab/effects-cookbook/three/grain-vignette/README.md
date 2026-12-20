# Post-process: film grain and vignette
Group: Three.js (WebGL2) | Slug: `three/grain-vignette` | Status: NEW (not in our first finals)

## What it does
The scene renders into a half-float target (MSAA), then one full-screen pass adds vignette, animated grain and a slight edge colour fringe before tone mapping and colour conversion. No post-processing library needed.

## Wow level: 3/5
noticeable, people remember the moment. Takes a clean 3D render and gives it a photographic, warm finish. Subtle, but it is what separates a tech demo from a styled scene.

## How to use (3 lines)
1. Keep the `post` ShaderMaterial and render pipeline; swap the scene group for your own.
2. Tune `.09` (grain), `.78` (vignette), `.012` (fringe) in the shader.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
555 bytes CSS + 3286 bytes JS = 3841 bytes raw (1936 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: Doubles pixel work (render target + screen pass). DPR capped at 1.5; antialiasing is done by the target samples.

## Reduced-motion twin
One still frame, grain frozen out (no flicker), vignette kept. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D. The button toggles the effect for comparison.

## Accessibility
Button is a native button with aria-pressed; scene is decorative. Grain never flickers in the calm twin.

## Suits
restaurant, bakery / product, farm / place, maker / jewellery, portfolio

## Needs from the business
A scene worth finishing; brand warmth can be tuned in the shader.

## Known limits
Custom pass only does what is coded; bloom, depth of field and SSAO need the larger postprocessing library or three/examples EffectComposer.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2 and half-float render targets (all WebGL2 browsers).

## Sources / inspiration
- https://threejs.org/docs/#api/en/renderers/WebGLRenderTarget
- https://github.com/pmndrs/postprocessing
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 0, pixel diff 87.02% | @390: style delta 1, pixel diff 88.36%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
