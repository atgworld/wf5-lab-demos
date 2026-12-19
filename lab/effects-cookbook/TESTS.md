# Effects test results (2026-12-19)

How: `node _tools/test.js` serves effects/ over http (python http.server), drives headless Chrome 159 on Windows via CDP with software WebGL (SwiftShader). Each demo is loaded at 390 and 1440 wide, in motion mode (prefers-reduced-motion: no-preference) and calm mode (reduce).
Motion proof = computed-style delta (count of changed style fields across the stage subtree between state A and state B) plus a pixel frame-diff of the stage rectangle (% of pixels that changed by more than 8/765). State A/B depends on the probe: scroll (entering vs centred), pin (pin start vs 60% through), pointer (two positions), hover, press, click, focus (Tab), key (Home), drag, time (two moments), nav (click through to page 2).
Not verified: Safari, Firefox, real phones (touch), real GPU, jank numbers. Emulated 390 width is not a phone.

Pass: 53 of 54. Gallery: {"errors":[],"overflow390":false,"cards390":54,"wow4390":7,"micro390":6,"chip390":52,"iframe390":1,"overflow1440":false,"cards1440":54,"wow41440":7,"micro1440":6,"chip1440":52,"iframe1440":1}

| Effect | Verdict | JS errors | Overflow 390 / 1440 | Probe | Motion (1440) | Calm twin (1440) |
|---|---|---|---|---|---|---|
| data-ui/range-ruler | PASS | 0 | no / no | key | style delta 27, pixel diff 30.24% | style delta 23, pixel diff 30.1% |
| data-ui/filter-chips-vt | PASS | 0 | no / no | click | style delta 23, pixel diff 54.08% | style delta 23, pixel diff 54.08% |
| data-ui/price-table-highlight | PASS | 0 | no / no | hover | style delta 7, pixel diff 41.76% | style delta 7, pixel diff 41.76% |
| data-ui/accordion-details | PASS | 0 | no / no | click | style delta 2, pixel diff 2.23% | style delta 2, pixel diff 2.22% |
| light-material/light-sweep-mask | PASS | 0 | no / no | scroll | style delta 1, pixel diff 8.36% | style delta 0, pixel diff 0% |
| light-material/glow-pointer | PASS | 0 | no / no | pointer | style delta 32, pixel diff 53.62% | style delta 0, pixel diff 0% |
| delight/scroll-progress-ring | PASS | 0 | no / no | scrollpage | style delta 3, pixel diff 80.92% | style delta 1, pixel diff 19.3% |
| delight/success-check-draw | PASS | 0 | no / no | click | style delta 6, pixel diff 1.68% | style delta 6, pixel diff 1.68% |
| parallax-depth/parallax-layers | PASS | 0 | no / no | scroll | style delta 3, pixel diff 0% | style delta 0, pixel diff 0% |
| parallax-depth/parallax-pointer | PASS | 0 | no / no | pointer | style delta 15, pixel diff 9.06% | style delta 0, pixel diff 0% |
| parallax-depth/depth-zoom-scroll | PASS | 0 | no / no | pin | style delta 13, pixel diff 21.75% | style delta 0, pixel diff 0% |
| parallax-depth/scroll-tilt-rise | PASS | 0 | no / no | scroll | style delta 3, pixel diff 99.74% | style delta 1, pixel diff 99.74% |
| image/image-mask-reveal | PASS | 0 | no / no | scroll | style delta 2, pixel diff 99.75% | style delta 1, pixel diff 99.74% |
| image/clip-wipe | PASS | 0 | no / no | scroll | style delta 1, pixel diff 67.83% | style delta 0, pixel diff 0% |
| image/duotone-hover | PASS | 0 | no / no | hover | style delta 1, pixel diff 99.93% | style delta 1, pixel diff 99.93% |
| image/sheen-pointer | PASS | 0 | no / no | pointer | style delta 1, pixel diff 0% | style delta 0, pixel diff 0% |
| image/hover-zoom-follow | PASS | 0 | no / no | pointer | style delta 0, pixel diff 59.89% | style delta 0, pixel diff 0% |
| micro/border-beam | PASS | 0 | no / no | time | style delta 1, pixel diff 0.08% | style delta 0, pixel diff 0% |
| light-material/aurora-background | PASS | 0 | no / no | time | style delta 6, pixel diff 50.07% | style delta 0, pixel diff 0% |
| light-material/frosted-nav-shadow | PASS | 0 | no / no | scrollpage | style delta 2, pixel diff 0% | style delta 0, pixel diff 0% |
| css-3d/cover-flow | PASS | 0 | no / no | hscroll | style delta 9, pixel diff 53.77% | style delta 0, pixel diff 76.26% |
| micro/button-press | PASS | 0 | no / no | press | style delta 2, pixel diff 1.94% | style delta 2, pixel diff 3.05% |
| micro/magnetic-button | PASS | 0 | no / no | pointer | style delta 6, pixel diff 1.87% | style delta 3, pixel diff 1.65% |
| micro/ripple-click | PASS | 0 | no / no | click | style delta 2, pixel diff 0% | style delta 2, pixel diff 2.81% |
| micro/focus-ring-draw | PASS | 0 | no / no | focus | style delta 3, pixel diff 0.16% | style delta 2, pixel diff 0.16% |
| micro/toggle-switch | PASS | 0 | no / no | click | style delta 2, pixel diff 0.33% | style delta 2, pixel diff 0.33% |
| scroll-reveal/reveal-fade-up | PASS | 0 | no / no | scroll | style delta 6, pixel diff 51.93% | style delta 3, pixel diff 51.92% |
| scroll-reveal/reveal-stagger-grid | PASS | 0 | no / no | scroll | style delta 24, pixel diff 92.18% | style delta 8, pixel diff 91.96% |
| scroll-reveal/reveal-clip-card | PASS | 0 | no / no | scroll | style delta 3, pixel diff 99.72% | style delta 1, pixel diff 99.74% |
| scroll-reveal/reveal-focus-pull | PASS | 0 | no / no | scroll | style delta 3, pixel diff 99.74% | style delta 1, pixel diff 99.77% |
| sticky-scene/stacked-cards | PASS | 0 | no / no | pin | style delta 4, pixel diff 95.66% | style delta 0, pixel diff 95.77% |
| sticky-scene/horizontal-scroll | PASS | 0 | no / no | pin | style delta 1, pixel diff 50% | style delta 0, pixel diff 0% |
| sticky-scene/pinned-scene-progress | PASS | 0 | no / no | pin | style delta 13, pixel diff 4.62% | style delta 0, pixel diff 0% |
| sticky-scene/sticky-image-swap | PASS | 0 | no / no | scroll | style delta 1, pixel diff 47.36% | style delta 0, pixel diff 0% |
| shader-webgl2/webgl-depth-displace | PASS | 0 | no / no | pointer | style delta 0, pixel diff 4.92% | style delta 0, pixel diff 0% |
| shader-webgl2/webgl-ripple | PASS | 0 | no / no | pointer | style delta 0, pixel diff 36.4% | style delta 0, pixel diff 0% |
| shader-webgl2/webgl-grain-vignette | PASS | 0 | no / no | time | style delta 0, pixel diff 73.14% | style delta 0, pixel diff 0% |
| light-material/webgl-relight-normal-map | PASS | 0 | no / no | pointer | style delta 0, pixel diff 96.78% | style delta 0, pixel diff 96.27% |
| text/word-reveal-scroll | PASS | 0 | no / no | scroll | style delta 36, pixel diff 13.26% | style delta 1, pixel diff 11.81% |
| text/line-mask-reveal | PASS | 0 | no / no | scroll | style delta 3, pixel diff 2.83% | style delta 1, pixel diff 2.74% |
| text/counter-scroll | PASS | 0 | no / no | scroll | style delta 1, pixel diff 0% | style delta 0, pixel diff 0% |
| text/marquee | PASS | 0 | no / no | time | style delta 2, pixel diff 5.68% | style delta 0, pixel diff 0% |
| text/scrub-highlight | PASS | 0 | no / no | scroll | style delta 74, pixel diff 0% | style delta 0, pixel diff 0% |
| text/variable-weight-scroll | PASS | 0 | no / no | scroll | style delta 2, pixel diff 1.42% | style delta 0, pixel diff 0% |
| transition/vt-card-to-detail | PASS | 0 | no / no | click | style delta 50, pixel diff 98.3% | style delta 50, pixel diff 98.3% |
| transition/vt-page-fade | FAIL: 1 JS error(s) | 1 | no / no | nav | style delta 2, pixel diff null%, navigated=true | style delta 2, pixel diff null%, navigated=true |
| transition/vt-shared-indicator | PASS | 0 | no / no | click | style delta 13, pixel diff 2.27% | style delta 13, pixel diff 2.27% |
| loader-entrance/loader-curtain | PASS | 0 | no / no | time | style delta 1, pixel diff 98.68% | style delta 0, pixel diff 0% |
| loader-entrance/popover-starting-style | PASS | 0 | no / no | click | style delta 21, pixel diff 7.86% | style delta 19, pixel diff 7.86% |
| cursor-touch/custom-cursor | PASS | 0 | no / no | pointer | style delta 2, pixel diff 0.16% | style delta 2, pixel diff 0.16% |
| cursor-touch/tilt-card | PASS | 0 | no / no | pointer | style delta 4, pixel diff 85.85% | style delta 0, pixel diff 0% |
| cursor-touch/drag-to-scrub | PASS | 0 | no / no | drag | style delta 2, pixel diff 81.02% | style delta 2, pixel diff 81.02% |
| css-3d/cube-rotate-scroll | PASS | 0 | no / no | pin | style delta 10, pixel diff 7.7% | style delta 0, pixel diff 0.03% |
| css-3d/flip-card | PASS | 0 | no / no | click | style delta 2, pixel diff 99.58% | style delta 3, pixel diff 99.58% |
