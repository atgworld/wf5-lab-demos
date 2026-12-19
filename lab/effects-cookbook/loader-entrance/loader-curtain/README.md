# Entrance curtain
Group: Loaders / entrances | Slug: `loader-entrance/loader-curtain` | Status: NEW (not in our first finals)

## What it does
On load, a full-screen curtain with a word splits and slides away, revealing the page. Pure CSS, time-boxed; the curtain hides itself even if animations stall.

## Wow level: 3/5
noticeable, people remember the moment. Two panels part to reveal the page after a short brand beat; memorable first second, but it must never delay content. This one is time-boxed to 1.6s.

## How to use (3 lines)
1. Add `<div class="fx-curtain" aria-hidden="true"><i></i><i></i><b>Brand</b></div>` as the first child of body.
2. Set `--c` (panel colour) and the total time via `--t` (default 1.6s).
3. Keep under 2 seconds; skip it for returning visitors if you can detect them.

## Weight
965 bytes CSS + 0 bytes JS = 965 bytes raw (472 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Two transform animations on large layers, once.

## Reduced-motion twin
No curtain at all: the page content fades in over 300ms. Nobody waits.

## Accessibility
aria-hidden and pointer-events none from the first frame, so it never traps focus or blocks taps; content is in the DOM behind it. Hard cap 1.6s.

## Suits
bakery / product, restaurant, maker / jewellery, portfolio

## Needs from the business
A wordmark or one brand word.

## Known limits
Delays first paint perception by up to 1.6s on every load; do not use on utility sites (bakery orders, hours) unless the owner insists. Time-boxed by CSS only; a slow network still shows the curtain first.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 1, pixel diff 98.68% | @390: style delta 1, pixel diff 98.41%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
