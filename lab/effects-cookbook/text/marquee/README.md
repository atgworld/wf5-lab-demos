# Marquee (pause on hover)
Group: Text | Slug: `text/marquee` | Status: NEW (not in our first finals)

## What it does
An endless horizontal strip of items, edge-faded, that pauses on hover or focus.

## Wow level: 2/5
pleasant, expected. A looping strip is a staple; good for a list of facts or places, rarely a memory.

## How to use (3 lines)
1. Put items in two identical `<ul class="fx-marquee__track">` (second one aria-hidden) inside `.fx-marquee`.
2. Set `--duration` (default 24s) and `--gap`.
3. Direction: add `data-dir="reverse"`.

## Weight
898 bytes CSS + 0 bytes JS = 898 bytes raw (469 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: One transform animation on the compositor; no layout.

## Reduced-motion twin
The strip stops looping and becomes a manual swipe strip (scroll-snap) with all items reachable. Designed to be browsed, not watched.

## Accessibility
Duplicate track is aria-hidden; motion pauses on hover and focus-within; reduced motion removes looping (WCAG 2.2.2). Do not put links in the duplicate.

## Suits
bakery / product, farm / place, restaurant, service, maker / jewellery, portfolio

## Needs from the business
3 to 8 short items (words or logos).

## Known limits
Needs enough items to fill the widest screen; text speed fixed by duration, not by width.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 2, pixel diff 5.68% | @390: style delta 2, pixel diff 3.23%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
