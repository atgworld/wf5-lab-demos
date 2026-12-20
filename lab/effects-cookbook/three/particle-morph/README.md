# Particle cloud that forms a word
Group: Three.js (WebGL2) | Slug: `three/particle-morph` | Status: NEW (not in our first finals)

## What it does
5,000 points have two stored positions (cloud and word, sampled from a hidden text canvas). A single mix value, eased on hover, tap or Enter, blends them with a swirl in between. All of it is a vertex shader.

## Wow level: 4/5
signature moment a visitor would mention. Thousands of points drift as a cloud, then gather into your name when hovered. A memorable logo or greeting moment.

## How to use (3 lines)
1. Set `data-text` to your short word or brand name.
2. The cloud shape and colours are in the first lines of effect.js.
3. Copy the demo folder and `_shared/three/`; the page loads `effect.js` as a module.

## Weight
696 bytes CSS + 3792 bytes JS = 4488 bytes raw (2154 bytes gzipped). No image or model files (stand-ins are drawn in code). Needs the shared three.js build (about 814 KB raw, about 194 KB gzipped; one copy in `_shared/three/`, cached once for the whole site) and the 5 KB `fx3.js` helper. Total first-visit cost is dominated by three.js, not by this effect.

## Phone cost
MEDIUM: 2,600 points on phones. One draw call; fill-rate bound only when points are large.

## Reduced-motion twin
The word is shown formed and still. No cloud, no motion. No WebGL2 (or a lost GPU context): the canvas is never created and the CSS poster stays; the page is complete without the 3D.

## Accessibility
Keyboard: focus the host and press Enter or Space to toggle. The poster text and label state the word.

## Suits
restaurant, bakery / product, maker / jewellery, portfolio, service

## Needs from the business
A short word, name or a logo as a bitmap if you want a logo shape (sample its alpha instead of text).

## Known limits
Fine text needs enough points; words over about 10 letters blur.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs WebGL2.

## Sources / inspiration
- https://threejs.org/docs/#api/en/objects/Points
- https://threejs.org/docs/#api/en/core/BufferGeometry
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-20, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (hover): @1440: style delta 0, pixel diff 9.44% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
