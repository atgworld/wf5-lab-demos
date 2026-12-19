# Gliding tab indicator (shared element)
Group: Transitions | Slug: `transition/vt-shared-indicator` | Status: NEW (not in our first finals)

## What it does
One indicator element is moved from tab to tab inside a view transition, so the browser animates it gliding and resizing between positions.

## Wow level: 3/5
noticeable, people remember the moment. A small underline that flows between choices makes a nav feel connected; tiny, but it is what people notice in good apps.

## How to use (3 lines)
1. Markup: `.fx-tabs` with buttons and one `.fx-tabs__ind`; include `effect.js`.
2. Tune `--duration` (default .45s); the spring is the shared token.
3. Add buttons freely; each carries `data-t` for the text it shows.

## Weight
782 bytes CSS + 490 bytes JS = 1272 bytes raw (625 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Animates one small snapshot.

## Reduced-motion twin
The indicator jumps to the new tab and the panel text cross-fades in 120ms.

## Accessibility
Real buttons with aria-current; panel is an aria-live region. Indicator is decorative. Arrow-key tablist semantics are NOT implemented (it is a button group, not role=tablist).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Without view-transition support the indicator jumps (correct, no glide). The root cross-fade affects the whole page for 150ms; scope by naming the panel if needed.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Without view-transition support the state still changes instantly.

## Sources / inspiration
- https://developer.chrome.com/docs/web-platform/view-transitions/same-document
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 13, pixel diff 2.27% | @390: style delta 13, pixel diff 2.27%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 13, pixel diff 2.27% | @390: style delta 13, pixel diff 2.27%
- Verdict: PASS
