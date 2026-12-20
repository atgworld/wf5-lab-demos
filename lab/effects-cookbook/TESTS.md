# Effects test results (regenerated 2026-12-20 from _tools/results.json)

How: `node _tools/test.js` (headless Chrome via CDP, software WebGL/SwiftShader, 390 and 1440 wide, motion and calm modes). The 14 `three/` demos were run 2026-12-20; the other 54 keep their earlier results (not re-run, unchanged). No-WebGL2 path: `node _tools/test-fallback.js` (14/14 PASS at 390 and 1440). Not verified: Safari, Firefox, real GPU, real phones, jank numbers.

Pass: 67 of 68

| Effect | Verdict | JS errors | Overflow 390/1440 | Motion (1440) | Calm (1440) |
|---|---|---|---|---|---|
| data-ui/range-ruler | PASS | 0 | no / no | @1440: style delta 27, pixel diff 30.24% | @1440: style delta 23, pixel diff 30.1% |
| data-ui/filter-chips-vt | PASS | 0 | no / no | @1440: style delta 23, pixel diff 54.08% | @1440: style delta 23, pixel diff 54.08% |
| data-ui/price-table-highlight | PASS | 0 | no / no | @1440: style delta 7, pixel diff 41.76% | @1440: style delta 7, pixel diff 41.76% |
| data-ui/accordion-details | PASS | 0 | no / no | @1440: style delta 2, pixel diff 2.23% | @1440: style delta 2, pixel diff 2.22% |
| light-material/light-sweep-mask | PASS | 0 | no / no | @1440: style delta 1, pixel diff 8.36% | @1440: style delta 0, pixel diff 0% |
| light-material/glow-pointer | PASS | 0 | no / no | @1440: style delta 32, pixel diff 53.62% | @1440: style delta 0, pixel diff 0% |
| delight/scroll-progress-ring | PASS | 0 | no / no | @1440: style delta 3, pixel diff 80.92% | @1440: style delta 1, pixel diff 19.3% |
| delight/success-check-draw | PASS | 0 | no / no | @1440: style delta 6, pixel diff 1.68% | @1440: style delta 6, pixel diff 1.68% |
| parallax-depth/parallax-layers | PASS | 0 | no / no | @1440: style delta 3, pixel diff 0% | @1440: style delta 0, pixel diff 0% |
| parallax-depth/parallax-pointer | PASS | 0 | no / no | @1440: style delta 15, pixel diff 9.06% | @1440: style delta 0, pixel diff 0% |
| parallax-depth/depth-zoom-scroll | PASS | 0 | no / no | @1440: style delta 13, pixel diff 21.75% | @1440: style delta 0, pixel diff 0% |
| parallax-depth/scroll-tilt-rise | PASS | 0 | no / no | @1440: style delta 3, pixel diff 99.74% | @1440: style delta 1, pixel diff 99.74% |
| image/image-mask-reveal | PASS | 0 | no / no | @1440: style delta 2, pixel diff 99.75% | @1440: style delta 1, pixel diff 99.74% |
| image/clip-wipe | PASS | 0 | no / no | @1440: style delta 1, pixel diff 67.83% | @1440: style delta 0, pixel diff 0% |
| image/duotone-hover | PASS | 0 | no / no | @1440: style delta 1, pixel diff 99.93% | @1440: style delta 1, pixel diff 99.93% |
| image/sheen-pointer | PASS | 0 | no / no | @1440: style delta 1, pixel diff 0% | @1440: style delta 0, pixel diff 0% |
| image/hover-zoom-follow | PASS | 0 | no / no | @1440: style delta 0, pixel diff 59.89% | @1440: style delta 0, pixel diff 0% |
| micro/border-beam | PASS | 0 | no / no | @1440: style delta 1, pixel diff 0.08% | @1440: style delta 0, pixel diff 0% |
| light-material/aurora-background | PASS | 0 | no / no | @1440: style delta 6, pixel diff 50.07% | @1440: style delta 0, pixel diff 0% |
| light-material/frosted-nav-shadow | PASS | 0 | no / no | @1440: style delta 2, pixel diff 0% | @1440: style delta 0, pixel diff 0% |
| css-3d/cover-flow | PASS | 0 | no / no | @1440: style delta 9, pixel diff 53.77% | @1440: style delta 0, pixel diff 76.26% |
| micro/button-press | PASS | 0 | no / no | @1440: style delta 2, pixel diff 1.94% | @1440: style delta 2, pixel diff 3.05% |
| micro/magnetic-button | PASS | 0 | no / no | @1440: style delta 6, pixel diff 1.87% | @1440: style delta 3, pixel diff 1.65% |
| micro/ripple-click | PASS | 0 | no / no | @1440: style delta 2, pixel diff 0% | @1440: style delta 2, pixel diff 2.81% |
| micro/focus-ring-draw | PASS | 0 | no / no | @1440: style delta 3, pixel diff 0.16% | @1440: style delta 2, pixel diff 0.16% |
| micro/toggle-switch | PASS | 0 | no / no | @1440: style delta 2, pixel diff 0.33% | @1440: style delta 2, pixel diff 0.33% |
| scroll-reveal/reveal-fade-up | PASS | 0 | no / no | @1440: style delta 6, pixel diff 51.93% | @1440: style delta 3, pixel diff 51.92% |
| scroll-reveal/reveal-stagger-grid | PASS | 0 | no / no | @1440: style delta 24, pixel diff 92.18% | @1440: style delta 8, pixel diff 91.96% |
| scroll-reveal/reveal-clip-card | PASS | 0 | no / no | @1440: style delta 3, pixel diff 99.72% | @1440: style delta 1, pixel diff 99.74% |
| scroll-reveal/reveal-focus-pull | PASS | 0 | no / no | @1440: style delta 3, pixel diff 99.74% | @1440: style delta 1, pixel diff 99.77% |
| sticky-scene/stacked-cards | PASS | 0 | no / no | @1440: style delta 4, pixel diff 95.66% | @1440: style delta 0, pixel diff 95.77% |
| sticky-scene/horizontal-scroll | PASS | 0 | no / no | @1440: style delta 1, pixel diff 50% | @1440: style delta 0, pixel diff 0% |
| sticky-scene/pinned-scene-progress | PASS | 0 | no / no | @1440: style delta 13, pixel diff 4.62% | @1440: style delta 0, pixel diff 0% |
| sticky-scene/sticky-image-swap | PASS | 0 | no / no | @1440: style delta 1, pixel diff 47.36% | @1440: style delta 0, pixel diff 0% |
| shader-webgl2/webgl-depth-displace | PASS | 0 | no / no | @1440: style delta 0, pixel diff 4.92% | @1440: style delta 0, pixel diff 0% |
| shader-webgl2/webgl-ripple | PASS | 0 | no / no | @1440: style delta 0, pixel diff 36.4% | @1440: style delta 0, pixel diff 0% |
| shader-webgl2/webgl-grain-vignette | PASS | 0 | no / no | @1440: style delta 0, pixel diff 73.14% | @1440: style delta 0, pixel diff 0% |
| light-material/webgl-relight-normal-map | PASS | 0 | no / no | @1440: style delta 0, pixel diff 96.78% | @1440: style delta 0, pixel diff 96.27% |
| text/word-reveal-scroll | PASS | 0 | no / no | @1440: style delta 36, pixel diff 13.26% | @1440: style delta 1, pixel diff 11.81% |
| text/line-mask-reveal | PASS | 0 | no / no | @1440: style delta 3, pixel diff 2.83% | @1440: style delta 1, pixel diff 2.74% |
| text/counter-scroll | PASS | 0 | no / no | @1440: style delta 1, pixel diff 0% | @1440: style delta 0, pixel diff 0% |
| text/marquee | PASS | 0 | no / no | @1440: style delta 2, pixel diff 5.68% | @1440: style delta 0, pixel diff 0% |
| text/scrub-highlight | PASS | 0 | no / no | @1440: style delta 74, pixel diff 0% | @1440: style delta 0, pixel diff 0% |
| text/variable-weight-scroll | PASS | 0 | no / no | @1440: style delta 2, pixel diff 1.42% | @1440: style delta 0, pixel diff 0% |
| transition/vt-card-to-detail | PASS | 0 | no / no | @1440: style delta 50, pixel diff 98.3% | @1440: style delta 50, pixel diff 98.3% |
| transition/vt-page-fade | FAIL: 1 JS error(s) | 1 | no / no | @1440: style delta 2, pixel diff null%, navigated=true | @1440: style delta 2, pixel diff null%, navigated=true |
| transition/vt-shared-indicator | PASS | 0 | no / no | @1440: style delta 13, pixel diff 2.27% | @1440: style delta 13, pixel diff 2.27% |
| loader-entrance/loader-curtain | PASS | 0 | no / no | @1440: style delta 1, pixel diff 98.68% | @1440: style delta 0, pixel diff 0% |
| loader-entrance/popover-starting-style | PASS | 0 | no / no | @1440: style delta 21, pixel diff 7.86% | @1440: style delta 19, pixel diff 7.86% |
| cursor-touch/custom-cursor | PASS | 0 | no / no | @1440: style delta 2, pixel diff 0.16% | @1440: style delta 2, pixel diff 0.16% |
| cursor-touch/tilt-card | PASS | 0 | no / no | @1440: style delta 4, pixel diff 85.85% | @1440: style delta 0, pixel diff 0% |
| cursor-touch/drag-to-scrub | PASS | 0 | no / no | @1440: style delta 2, pixel diff 81.02% | @1440: style delta 2, pixel diff 81.02% |
| css-3d/cube-rotate-scroll | PASS | 0 | no / no | @1440: style delta 10, pixel diff 7.7% | @1440: style delta 0, pixel diff 0.03% |
| css-3d/flip-card | PASS | 0 | no / no | @1440: style delta 2, pixel diff 99.58% | @1440: style delta 3, pixel diff 99.58% |
| three/depth-parallax | PASS | 0 | no / no | @1440: style delta 0, pixel diff 6.38% | @1440: style delta 0, pixel diff 0% |
| three/turntable-pbr | PASS | 0 | no / no | @1440: style delta 0, pixel diff 0.48% | @1440: style delta 0, pixel diff 0% |
| three/scroll-dolly | PASS | 0 | no / no | @1440: style delta 2, pixel diff 21.2% | @1440: style delta 2, pixel diff 20.14% |
| three/dust-beam | PASS | 0 | no / no | @1440: style delta 0, pixel diff 1.32% | @1440: style delta 0, pixel diff 0% |
| three/liquid-hover | PASS | 0 | no / no | @1440: style delta 0, pixel diff 13.07% | @1440: style delta 0, pixel diff 0% |
| three/grain-vignette | PASS | 0 | no / no | @1440: style delta 0, pixel diff 87.02% | @1440: style delta 0, pixel diff 0% |
| three/instanced-floaters | PASS | 0 | no / no | @1440: style delta 1, pixel diff 68.77% | @1440: style delta 0, pixel diff 0% |
| three/text-extrude | PASS | 0 | no / no | @1440: style delta 0, pixel diff 26.45% | @1440: style delta 0, pixel diff 0% |
| three/gradient-mesh | PASS | 0 | no / no | @1440: style delta 0, pixel diff 88.24% | @1440: style delta 0, pixel diff 0% |
| three/light-normal | PASS | 0 | no / no | @1440: style delta 0, pixel diff 97.92% | @1440: style delta 0, pixel diff 0% |
| three/glass-refraction | PASS | 0 | no / no | @1440: style delta 1, pixel diff 51.81% | @1440: style delta 0, pixel diff 0% |
| three/particle-morph | PASS | 0 | no / no | @1440: style delta 0, pixel diff 9.44% | @1440: style delta 0, pixel diff 0% |
| three/levitate-shadow | PASS | 0 | no / no | @1440: style delta 1, pixel diff 13.51% | @1440: style delta 0, pixel diff 0% |
| three/dot-wave | PASS | 0 | no / no | @1440: style delta 0, pixel diff 23.77% | @1440: style delta 0, pixel diff 0% |
