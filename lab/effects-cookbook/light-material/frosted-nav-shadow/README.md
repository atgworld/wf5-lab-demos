# Frosted nav with layered tinted shadow
Group: Light and material | Slug: `light-material/frosted-nav-shadow` | Status: NEW (not in our first finals)

## What it does
A sticky nav starts transparent and, over the first 120px of scroll, gains backdrop blur, a tint and a multi-layer shadow in the page hue.

## Wow level: 2/5
pleasant, expected. The cheapest premium signal on the list: the bar frosts and gains a soft layered shadow only once content passes under it. Felt, not noticed.

## How to use (3 lines)
1. Add class `fx-nav` to the sticky header.
2. Set `--tint` (page hue for the shadow) and `--blur` (default 14px).
3. No JS; scroll(root) timeline.

## Weight
753 bytes CSS + 0 bytes JS = 753 bytes raw (405 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: backdrop-filter forces a re-blur of what scrolls behind; fine on a bar 60px tall.

## Reduced-motion twin
The bar is solid from the start (no fade-in of blur); shadow is fixed.

## Accessibility
Text contrast is on the solid tint, not on the blur; works without backdrop-filter support (solid fallback).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
backdrop-filter is costly on huge bars. Tinted shadows need the page hue to look right. Scroll-driven gotcha: any ancestor with overflow hidden/auto/scroll becomes the timeline scroller and freezes the effect; use overflow: clip on wrappers.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://www.joshwcomeau.com/css/designing-shadows/
- https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter
- references/EFFECTS-REFS.md section 3 (top-15 list)
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (scrollpage): @1440: style delta 2, pixel diff 0% | @390: style delta 2, pixel diff 0%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
