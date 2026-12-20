# Effects cookbook: index

68 effects. One folder each: `<group>/<slug>/` with demo.html, effect.css, [effect.js], README.md. Shared easing + timing: `_shared/tokens.css`. Gallery: `gallery/index.html` (serve over http). Machine-readable: `index.json`. Check: `python check.py`.

Wow scale: 1 polish only, 2 pleasant, 3 memorable moment, 4 signature moment, 5 needs bespoke assets/art direction (none of the stand-in demos is a 5, on purpose).

## Micro-interactions (6)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Border beam on the primary button](micro/border-beam/README.md) | 3 | cheap | 788 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Button press (spring depress)](micro/button-press/README.md) | 2 | cheap | 1003 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Magnetic button](micro/magnetic-button/README.md) | 3 | cheap | 1442 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Ripple on click](micro/ripple-click/README.md) | 2 | cheap | 1004 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Focus ring that arrives](micro/focus-ring-draw/README.md) | 1 | cheap | 597 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Toggle switch (spring thumb)](micro/toggle-switch/README.md) | 2 | cheap | 934 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |

## Text (6)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Word-by-word reveal on scroll](text/word-reveal-scroll/README.md) | 3 | medium | 1099 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Line mask reveal](text/line-mask-reveal/README.md) | 3 | cheap | 762 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Number counter on scroll](text/counter-scroll/README.md) | 2 | cheap | 467 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Marquee (pause on hover)](text/marquee/README.md) | 2 | cheap | 898 | new | bakery, farm, restaurant, service, maker, portfolio |
| [Scrub highlight (words light up)](text/scrub-highlight/README.md) | 3 | cheap | 1036 | proven (experiments/final-roeser-v1 (word-by-word light in the 1911 text)) | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Variable-font weight on scroll](text/variable-weight-scroll/README.md) | 3 | medium | 545 | new | bakery, farm, furniture, restaurant, maker, portfolio |

## Scroll reveals (4)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Fade-up reveal](scroll-reveal/reveal-fade-up/README.md) | 2 | cheap | 311 | proven (experiments/final-rockledge-v1 (E4 reveals; rated least wow for effort there)) | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Staggered grid reveal](scroll-reveal/reveal-stagger-grid/README.md) | 3 | cheap | 398 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Unfolding card (clip reveal)](scroll-reveal/reveal-clip-card/README.md) | 3 | medium | 645 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Focus pull (blur to sharp)](scroll-reveal/reveal-focus-pull/README.md) | 3 | heavy | 322 | new | bakery, farm, furniture, restaurant, maker, portfolio |

## Sticky / pinned scenes (4)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Stacked cards](sticky-scene/stacked-cards/README.md) | 3 | medium | 630 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Horizontal scroll scene](sticky-scene/horizontal-scroll/README.md) | 3 | cheap | 808 | proven (experiments/final-roeser-v1 (bakery case, as a snap strip; pinned variant NEW)) | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Pinned scene with one progress variable](sticky-scene/pinned-scene-progress/README.md) | 4 | cheap | 1279 | proven (experiments/final-rockledge-v1, final-shackletonthomas-v1 (hero pins with range tables)) | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Sticky image swap](sticky-scene/sticky-image-swap/README.md) | 3 | cheap | 1334 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |

## Parallax / depth (4)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Layered scroll parallax](parallax-depth/parallax-layers/README.md) | 3 | cheap | 475 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Pointer parallax (layers follow cursor)](parallax-depth/parallax-pointer/README.md) | 3 | cheap | 911 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Depth zoom (dolly through layers)](parallax-depth/depth-zoom-scroll/README.md) | 4 | medium | 832 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Perspective rise (plane stands up)](parallax-depth/scroll-tilt-rise/README.md) | 3 | cheap | 402 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |

## Image effects (5)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Image mask reveal (circle opens)](image/image-mask-reveal/README.md) | 3 | medium | 626 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Before / after clip wipe](image/clip-wipe/README.md) | 3 | medium | 789 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Duotone with colour on hover](image/duotone-hover/README.md) | 2 | cheap | 748 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Glare / sheen following pointer](image/sheen-pointer/README.md) | 3 | cheap | 927 | new | bakery, farm, furniture, maker, portfolio |
| [Hover zoom following the cursor](image/hover-zoom-follow/README.md) | 3 | cheap | 962 | new | bakery, farm, furniture, maker, portfolio |

## Shader / WebGL2 (3)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Depth-map displacement (2.5D photo)](shader-webgl2/webgl-depth-displace/README.md) | 4 | medium | 3355 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Water ripples under the pointer](shader-webgl2/webgl-ripple/README.md) | 4 | medium | 3284 | new | bakery, farm, restaurant, maker, portfolio |
| [Film grain + vignette + light leak](shader-webgl2/webgl-grain-vignette/README.md) | 3 | medium | 2504 | new | bakery, farm, restaurant, maker, portfolio |

## Transitions (3)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Card to detail (shared-element view transition)](transition/vt-card-to-detail/README.md) | 4 | medium | 2216 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Page-to-page fade (cross-document view transition)](transition/vt-page-fade/README.md) | 2 | cheap | 745 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Gliding tab indicator (shared element)](transition/vt-shared-indicator/README.md) | 3 | cheap | 1272 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |

## Loaders / entrances (2)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Entrance curtain](loader-entrance/loader-curtain/README.md) | 3 | cheap | 965 | new | bakery, restaurant, maker, portfolio |
| [Menu entrance with @starting-style](loader-entrance/popover-starting-style/README.md) | 2 | cheap | 1229 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |

## Cursor / touch (3)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Custom cursor (dot + trailing ring)](cursor-touch/custom-cursor/README.md) | 3 | cheap | 1797 | new | maker, portfolio, farm, furniture, restaurant |
| [3D tilt card with glare](cursor-touch/tilt-card/README.md) | 3 | cheap | 1375 | new | bakery, farm, furniture, maker, portfolio |
| [Drag to scrub (turntable / frame sequence)](cursor-touch/drag-to-scrub/README.md) | 3 | cheap | 1449 | new | bakery, maker, furniture, farm |

## CSS 3D (3)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Cover-flow strip](css-3d/cover-flow/README.md) | 3 | medium | 702 | new | bakery, furniture, farm, maker, portfolio |
| [Scroll-turned cube](css-3d/cube-rotate-scroll/README.md) | 3 | medium | 1235 | new | bakery, maker, portfolio |
| [Flip card (accessible)](css-3d/flip-card/README.md) | 2 | cheap | 1333 | new | bakery, farm, furniture, maker, portfolio |

## Data / UI motion (4)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Range slider as a ruler (budget filter)](data-ui/range-ruler/README.md) | 3 | cheap | 2046 | proven (experiments/final-rockledge-v1 (folding rule budget filter)) | farm, furniture, bakery, maker, restaurant |
| [Filter chips with reflowing tiles (view transitions)](data-ui/filter-chips-vt/README.md) | 3 | medium | 1596 | proven (experiments/final-shackletonthomas-v1 (catalogue filter and sort)) | furniture, bakery, farm, maker, restaurant, portfolio |
| [Price table: row and column highlight](data-ui/price-table-highlight/README.md) | 2 | cheap | 847 | new | bakery, furniture, farm, maker, restaurant, service |
| [Accordion that animates open (details + interpolate-size)](data-ui/accordion-details/README.md) | 2 | cheap | 1023 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |

## Light and material (5)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Masked light sweep across an object](light-material/light-sweep-mask/README.md) | 4 | cheap | 975 | proven (experiments/final-rockledge-v1 (beam masked to slab alpha) and final-shackletonthomas-v1 (raking light on wood only)) | bakery, farm, furniture, maker, portfolio |
| [Glow following the pointer (spotlight cards)](light-material/glow-pointer/README.md) | 3 | cheap | 1604 | new | maker, portfolio, service, bakery, restaurant |
| [Aurora gradient background](light-material/aurora-background/README.md) | 3 | medium | 750 | new | bakery, restaurant, service, maker, portfolio |
| [Frosted nav with layered tinted shadow](light-material/frosted-nav-shadow/README.md) | 2 | medium | 753 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Relightable surface (normal map)](light-material/webgl-relight-normal-map/README.md) | 4 | medium | 3337 | proven (concept in experiments/rockledge-07-relight-concept and final-rockledge-v1 (interactive relight rated best feel); this WebGL2 version is NEW) | farm, furniture, maker, portfolio |

## Delight details (2)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Back-to-top button with progress ring](delight/scroll-progress-ring/README.md) | 2 | cheap | 1048 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |
| [Success check that draws itself](delight/success-check-draw/README.md) | 2 | cheap | 809 | new | bakery, farm, furniture, restaurant, service, maker, portfolio |

## Three.js (WebGL2) (14)

| Effect | Wow | Phone | Bytes | Status | Suits |
|---|---|---|---|---|---|
| [Photo to 2.5D (mesh depth parallax)](three/depth-parallax/README.md) | 4 | medium | 3389 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Product turntable with studio lighting](three/turntable-pbr/README.md) | 4 | medium | 4477 | new | bakery, furniture, maker, farm |
| [Scroll-driven camera dolly](three/scroll-dolly/README.md) | 4 | medium | 3952 | new | farm, restaurant, service, portfolio, furniture |
| [Dust in a light beam](three/dust-beam/README.md) | 3 | medium | 3767 | new | restaurant, farm, maker, portfolio, service |
| [Liquid ripple image on hover](three/liquid-hover/README.md) | 4 | medium | 3311 | new | bakery, farm, furniture, restaurant, maker, portfolio |
| [Post-process: film grain and vignette](three/grain-vignette/README.md) | 3 | medium | 3841 | new | restaurant, bakery, farm, maker, portfolio |
| [Instanced floating objects](three/instanced-floaters/README.md) | 3 | medium | 2947 | new | bakery, farm, restaurant, maker, portfolio, service |
| [Extruded 3D lettering](three/text-extrude/README.md) | 3 | cheap | 3527 | new | restaurant, bakery, farm, maker, portfolio, service |
| [Shader gradient background](three/gradient-mesh/README.md) | 3 | medium | 2577 | new | bakery, farm, furniture, restaurant, maker, portfolio, service |
| [Light that follows the pointer (normal map)](three/light-normal/README.md) | 4 | medium | 3733 | new | furniture, maker, bakery, farm, portfolio |
| [Glass objects with real refraction](three/glass-refraction/README.md) | 4 | heavy | 2925 | new | restaurant, bakery, maker, portfolio |
| [Particle cloud that forms a word](three/particle-morph/README.md) | 4 | medium | 4488 | new | restaurant, bakery, maker, portfolio, service |
| [Levitating product with soft shadow](three/levitate-shadow/README.md) | 3 | cheap | 3301 | new | bakery, furniture, maker, farm |
| [Dotted wave terrain](three/dot-wave/README.md) | 3 | medium | 3008 | new | service, portfolio, maker, restaurant, bakery |
