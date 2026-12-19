# Border beam on the primary button
Group: Micro-interactions | Slug: `micro/border-beam` | Status: NEW (not in our first finals)

## What it does
A conic highlight travels around the border of a button (registered angle property, masked to a 2px ring), looping slowly and pausing on hover.

## Wow level: 3/5
noticeable, people remember the moment. A bead of light circling the one button that matters pulls the eye better than a colour change; it only works on a single element.

## How to use (3 lines)
1. Add class `fx-beam` to ONE primary button or card.
2. Set `--beam` (colour), `--w` (ring width) and `--duration` (default 4s).
3. No JS.

## Weight
788 bytes CSS + 0 bytes JS = 788 bytes raw (438 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: One gradient repaint of a thin ring per frame on one small element (not compositor-only, so use on one element).

## Reduced-motion twin
The ring is a static two-tone border; nothing travels.

## Accessibility
Decorative ring via pseudo-element; the button keeps a normal focus outline; contrast comes from the button text, not the beam.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
Repaints every frame (angle animation is main-thread); one per page. Looks wrong on very small radius changes.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://magicui.design/docs/components/border-beam
- https://developer.mozilla.org/en-US/docs/Web/CSS/@property
- references/EFFECTS-REFS.md section 3 (top-15 list)
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 1, pixel diff 0.08% | @390: style delta 1, pixel diff 0.3%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
