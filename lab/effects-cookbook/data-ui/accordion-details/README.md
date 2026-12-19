# Accordion that animates open (details + interpolate-size)
Group: Data / UI motion | Slug: `data-ui/accordion-details` | Status: NEW (not in our first finals)

## What it does
Exclusive accordion built on native `<details name>`; panels animate to their natural height with `interpolate-size` and `::details-content`.

## Wow level: 2/5
pleasant, expected. Smooth height animation on a native element with no JS; it is hygiene for FAQs, not a draw.

## How to use (3 lines)
1. Markup: `.fx-acc > details[name="g"] > summary + content`.
2. Same `name` makes it exclusive; remove it for independent panels.
3. Tune `--duration`.

## Weight
1023 bytes CSS + 0 bytes JS = 1023 bytes raw (473 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Height transition on one panel at a time.

## Reduced-motion twin
Panels open and close instantly; the chevron swaps from + to a minus (no rotation).

## Accessibility
Native details/summary: keyboard, screen-reader state, find-in-page auto-expands closed panels. Do not remove the summary focus ring.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Real Q and A text.

## Known limits
Height animation uses interpolate-size and ::details-content (Chrome 131+); elsewhere panels open instantly (still works).

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Browsers without interpolate-size open and close instantly.

## Sources / inspiration
- https://developer.chrome.com/docs/css-ui/animate-to-height-auto
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 2, pixel diff 2.23% | @390: style delta 2, pixel diff 3.88%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff 2.22% | @390: style delta 2, pixel diff 3.85%
- Verdict: PASS
