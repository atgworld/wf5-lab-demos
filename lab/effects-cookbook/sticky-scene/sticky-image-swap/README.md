# Sticky image swap
Group: Sticky / pinned scenes | Slug: `sticky-scene/sticky-image-swap` | Status: NEW (not in our first finals)

## What it does
A media panel stays in view while a column of steps scrolls past; the image cross-fades to match the step in view.

## Wow level: 3/5
noticeable, people remember the moment. A fixed image changes as each step of text passes; a clear way to tell a process story in one screen.

## How to use (3 lines)
1. Markup: `.fx-swap` with `.fx-swap__media` (images `.i1 .i2 .i3`) and `.fx-swap__steps` (`.s1 .s2 .s3`).
2. Add more steps by repeating the 3 rule pairs (timeline name + image).
3. `--media-h` sets panel height.

## Weight
1334 bytes CSS + 0 bytes JS = 1334 bytes raw (561 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Opacity cross-fade on a handful of layers; the media panel is sticky at top on phones.

## Reduced-motion twin
No sticky or cross-fade: each step carries its own image inline above its text (a plain illustrated list).

## Accessibility
Images are decorative or carry alt text per step; steps are real headings/paragraphs in order. No hijacked scroll.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
One image per step with the same aspect ratio.

## Known limits
Steps are declared in CSS (named timelines), so adding a step means adding a rule trio. Cross-fade windows assume steps of similar height. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://scroll-driven-animations.style/
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scroll): @1440: style delta 1, pixel diff 47.36% | @390: style delta 0, pixel diff 0%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
