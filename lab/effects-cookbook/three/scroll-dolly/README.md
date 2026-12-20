# Scroll-driven camera dolly
Group: Three.js (WebGL2) | Slug: `three/scroll-dolly` | Status: NEW (not in our first finals)

## What it does
A tall section with a sticky full-height canvas. Scroll progress picks a point on a CatmullRom spline for the camera and another for where it looks; motion is eased so it glides.

## Wow level: 4/5
signature moment a visitor would mention. The page becomes a walk through a space: scrolling moves the camera along a rail past five objects. Reads as an immersive tour with only a scroll bar for UI.

## How to use (3 lines)
1. Replace the five stand-in forms with your scene (models or planes carrying photos).
2. Edit the `stops` array to place camera stations; section height (`420vh`) sets scroll length.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
972 bytes CSS + 2980 bytes JS = 3952 bytes raw (1861 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: Light scene (15 meshes). Cost is the full-viewport canvas; DPR capped at 1.5. Pause when off-screen.

## Reduced-motion twin
The camera jumps station to station (five snapped positions), no gliding. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Page remains normally scrollable and readable; captions are real HTML. Canvas is decorative.

## Suits
farm / place, restaurant, service, portfolio, furniture / catalogue

## Needs from the business
A designed set: venue, workshop or showroom as a small scene or a series of photo planes; caption copy per stop.

## Known limits
Needs a tall scroll section; hijack-free (native scroll) so safe for touch. Do not stack with other full-screen WebGL.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2; uses position: sticky.

## Sources / inspiration
- https://threejs.org/docs/#api/en/extras/curves/CatmullRomCurve3
- https://threejs.org/docs/#api/en/cameras/PerspectiveCamera
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pin): @1440: style delta 2, pixel diff 21.2% | @390: style delta 2, pixel diff 31.55%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff 20.14% | @390: style delta 2, pixel diff 31.12%
- Verdict: PASS
