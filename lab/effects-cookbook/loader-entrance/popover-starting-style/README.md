# Menu entrance with @starting-style
Group: Loaders / entrances | Slug: `loader-entrance/popover-starting-style` | Status: NEW (not in our first finals)

## What it does
A native popover menu fades and springs in from a small offset and animates out too, using @starting-style and discrete-display transitions, anchored under its button when anchor positioning exists.

## Wow level: 2/5
pleasant, expected. A menu that eases open and shut (even from display:none) feels finished; it is pure polish, not a feature.

## How to use (3 lines)
1. Markup: `<button popovertarget="m">` and `<div id="m" popover class="fx-pop">`.
2. Tune `--duration`; slide distance via `--rise` (default 8px).
3. Works for dialogs, toasts and tooltips with the same three lines.

## Weight
1229 bytes CSS + 0 bytes JS = 1229 bytes raw (543 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Opacity, translate and scale on one small panel.

## Reduced-motion twin
Opacity-only 150ms fade; no scale or slide.

## Accessibility
Native popover: Esc closes, light-dismiss, focus handling by the browser; button has an implicit relationship via popovertarget.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
popover + discrete transitions need Chrome 117+/Safari 17.4+/Firefox 125+; anchor positioning is newer (Chrome 125+). Unsupported: opens centred and instant.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Anchor positioning falls back to a centred popover position when unsupported.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style
- https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 21, pixel diff 7.86% | @390: style delta 21, pixel diff 29.25%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 19, pixel diff 7.86% | @390: style delta 19, pixel diff 29.25%
- Verdict: PASS
