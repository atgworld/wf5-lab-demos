# Liquid ripple image on hover
Group: Three.js (WebGL2) | Slug: `three/liquid-hover` | Status: NEW (not in our first finals)

## What it does
The pointer drops up to 14 expanding ripples; a fragment shader bends the image along each ring and fades it out over three seconds. Everything happens on one full-screen quad.

## Wow level: 4/5
signature moment a visitor would mention. A picture that behaves like water under the pointer. Instantly understood, instantly tactile, and it gives a gallery tile a reason to be touched.

## How to use (3 lines)
1. Replace the drawn artwork with your photo texture.
2. Strength is the `.03` in the shader; ring speed is `.32`.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
593 bytes CSS + 2718 bytes JS = 3311 bytes raw (1705 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: One full-screen shader with a 14-step loop; sleeps once ripples have faded, so idle cost is zero.

## Reduced-motion twin
The still picture only: no ripples are ever started. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Decorative treatment of an image: keep the real image with alt text for screen readers when it carries meaning.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio

## Needs from the business
One strong, high-contrast photo (soft photos hide the effect).

## Known limits
Distorts any text inside the image. On touch it only ripples where the finger drags or taps.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/materials/ShaderMaterial
- https://threejs.org/docs/#api/en/cameras/OrthographicCamera
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (hover): @1440: style delta 0, pixel diff 13.07% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
