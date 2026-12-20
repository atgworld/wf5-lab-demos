# Dust in a light beam
Group: Three.js (WebGL2) | Slug: `three/dust-beam` | Status: NEW (not in our first finals)

## What it does
1,600 soft points drift in the vertex shader (sine paths, wrap-around) and brighten only while inside an angled cone; an additive cone mesh fakes the volumetric beam.

## Wow level: 3/5
noticeable, people remember the moment. Atmosphere in one glance: a warm shaft of light with specks that only glow inside it. Moody, cheap, and costs nothing per frame on the CPU.

## How to use (3 lines)
1. Move the beam by changing the points `A` and `B`; tint with the two RGB triples.
2. Lower `N` for phones (already 700 under 600px).
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
567 bytes CSS + 3200 bytes JS = 3767 bytes raw (1785 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: Additive points are fill-rate bound at large sizes; 700 points on phones. DPR capped at 1.5.

## Reduced-motion twin
A single frozen frame of the same beam and dust; nothing drifts. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Decorative; keep text contrast checked against the brightest beam area.

## Suits
restaurant, farm / place, maker / jewellery, portfolio, service

## Needs from the business
Nothing except colours. Pairs well with a dark hero and a headline.

## Known limits
Not real volumetric lighting (no shadows, no depth). The beam will look flat over very busy backgrounds.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/objects/Points
- https://threejs.org/docs/#api/en/materials/ShaderMaterial
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 0, pixel diff 1.32% | @390: style delta 0, pixel diff 0.69%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
