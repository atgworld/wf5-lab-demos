# Shader gradient background
Group: Three.js (WebGL2) | Slug: `three/gradient-mesh` | Status: NEW (not in our first finals)

## What it does
A full-screen fragment shader blends four colours through domain-warped fractal noise and adds a trace of grain; the pointer nudges the field. Text sits on top as normal HTML.

## Wow level: 3/5
noticeable, people remember the moment. A live colour field in your brand palette that slowly warps like silk. One shader, nothing to load, dramatically richer than a CSS gradient.

## How to use (3 lines)
1. Set `data-colors` on the host to four brand hex colours.
2. Move the HTML copy block inside the host as you like.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
894 bytes CSS + 1683 bytes JS = 2577 bytes raw (1409 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: Four noise octaves times three layers per pixel; rendered at 1x DPR on purpose (a gradient needs no extra pixels) and scaled by the browser.

## Reduced-motion twin
One frozen frame of the field; no drift, no pointer. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Text contrast must be checked against the lightest part of the field; the poster gradient is a close static match.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, maker / jewellery, portfolio, service

## Needs from the business
Four brand colours (include one light and one dark so text stays readable).

## Known limits
Colours are mixed in linear light, so mid-tones look brighter than CSS gradients; check contrast.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/materials/ShaderMaterial
- https://thebookofshaders.com/13/
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 0, pixel diff 88.24% | @390: style delta 0, pixel diff 89.01%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
