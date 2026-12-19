# Back-to-top button with progress ring
Group: Delight details | Slug: `delight/scroll-progress-ring` | Status: NEW (not in our first finals)

## What it does
A fixed round button whose ring fills with page scroll progress (registered number on scroll(root)); it fades in after the first screen.

## Wow level: 2/5
pleasant, expected. A small honest detail: the ring shows how far down you are and the button appears only when useful. Pleasant, not remarkable.

## How to use (3 lines)
1. Add `<a class="fx-ring" href="#top" aria-label="Back to top"></a>` and an element with id `top`.
2. Set `--accent` and `--size` (default 52px).
3. No JS.

## Weight
1048 bytes CSS + 0 bytes JS = 1048 bytes raw (531 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: One conic-gradient repaint on a 52px element per scroll frame.

## Reduced-motion twin
The ring still tracks progress (it is information tied 1:1 to scroll) but the button appears without the fade or slide.

## Accessibility
Real link with an accessible name, 52px target, visible focus ring. Ring is decorative; progress is not the only cue.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Appears after the first screen via an animation-range, so it is not available on short pages. Needs a #top anchor. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll
- https://developer.mozilla.org/en-US/docs/Web/CSS/conic-gradient
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scrollpage): @1440: style delta 3, pixel diff 80.92% | @390: style delta 3, pixel diff 80.92%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 1, pixel diff 19.3% | @390: style delta 1, pixel diff 19.34%
- Verdict: PASS
