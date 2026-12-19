# Scroll-turned cube
Group: CSS 3D | Slug: `css-3d/cube-rotate-scroll` | Status: NEW (not in our first finals)

## What it does
A pinned CSS 3D cube rotates through its faces tied to scroll progress (one registered number), no canvas.

## Wow level: 3/5
noticeable, people remember the moment. A real 3D solid turns with scroll; striking for a 4-sided story (four services, four seasons), a gimmick for anything else.

## How to use (3 lines)
1. Same scaffold as the progress scene: `.fx-cube > .fx-cube__pin > .fx-cube__s` with 4 or 6 `.fx-cube__f` faces.
2. Size via `--s` (default min(46vw,240px)); pin length `--len` (default 350svh).
3. Faces can hold text or images; only the front is readable at a time.

## Weight
1235 bytes CSS + 0 bytes JS = 1235 bytes raw (560 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Preserve-3d with 6 faces; fine for text and flat colour, heavier with large photos on faces.

## Reduced-motion twin
Static cube at a 3/4 angle with nothing pinned; face content should also be listed as text.

## Accessibility
Each face content must also exist as plain text (visible list or aria-label) because only one face is readable at a time.

## Suits
bakery / product, maker / jewellery, portfolio

## Needs from the business
4 to 6 short face items (text or image).

## Known limits
Backfaces of faces look mirrored without care; images need `backface-visibility: hidden`. 3D rendering of text can blur. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/transform-style
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (pin): @1440: style delta 10, pixel diff 7.7% | @390: style delta 10, pixel diff 17.47%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0.03% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
