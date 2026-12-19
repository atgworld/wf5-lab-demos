# Page-to-page fade (cross-document view transition)
Group: Transitions | Slug: `transition/vt-page-fade` | Status: NEW (not in our first finals)

## What it does
Navigating between two real pages cross-fades with a small vertical drift while the nav bar stays pinned, using `@view-transition { navigation: auto }`. No JS, no single-page app.

## Wow level: 2/5
pleasant, expected. Page changes stop flashing white and the nav stays put. Valuable polish across a multi-page site, but visitors will not remark on it.

## How to use (3 lines)
1. Add `@view-transition{navigation:auto}` to the CSS used on every page of the site.
2. Give shared chrome (nav, logo) a `view-transition-name` so it does not animate.
3. Tune the `::view-transition-old/new(root)` keyframes.

## Weight
745 bytes CSS + 0 bytes JS = 745 bytes raw (325 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: The browser crossfades two snapshots; page weight and cache matter more than the effect.

## Reduced-motion twin
Plain 120ms cross-fade with no drift.

## Accessibility
Normal links, normal history and focus behaviour: it is a real navigation. Page titles and landmarks unchanged.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
A real multi-page site where all pages are same-origin.

## Known limits
Same-origin only; needs Chrome/Edge 126+ or Safari 18.2+; Firefox unsupported (pages simply swap). Slow pages make the transition wait for first render. TEST NOTE: in the headless run Chrome logged one InvalidStateError (transition aborted, page already revealed) on the click-through; navigation and the page content still worked, but cause is unconfirmed (likely a headless timing race) so this effect is marked FAIL in TESTS.md until checked in a headed browser.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Pages without support navigate normally with no transition.

## Sources / inspiration
- https://developer.chrome.com/docs/web-platform/view-transitions/cross-document
- https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 1 | horizontal overflow at 390 / 1440: none
- Motion proof (nav): @1440: style delta 2, pixel diff null%, navigated=true | @390: style delta 2, pixel diff null%, navigated=true
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff null%, navigated=true | @390: style delta 2, pixel diff null%, navigated=true
- Verdict: FAIL: 1 JS error(s)
