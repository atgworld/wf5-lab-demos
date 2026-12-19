# Card to detail (shared-element view transition)
Group: Transitions | Slug: `transition/vt-card-to-detail` | Status: NEW (not in our first finals)

## What it does
Tapping a card morphs its picture into the detail picture using a same-document view transition; the reverse plays on Back. Focus is handed to the right control.

## Wow level: 4/5
signature moment a visitor would mention. The tapped image grows into the detail view and shrinks back; it feels like a native app and is hard to get wrong with this API. A signature move for catalogues.

## How to use (3 lines)
1. Markup: `.fx-cd` with `.fx-cd__grid` (cards `button.fx-cd__card[data-t]` holding `.fx-cd__img`) and `.fx-cd__detail[hidden]`.
2. Include `effect.js`. Tune `--duration`; the spring is the shared token.
3. Detail content can be anything; only the image shares the name `fx-hero`.

## Weight
1030 bytes CSS + 1186 bytes JS = 2216 bytes raw (925 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: The browser animates two snapshots (GPU); cost is the snapshot size. Fine for card-sized images, heavy for full-bleed 4K.

## Reduced-motion twin
The morph is removed and the page cross-fades quickly (150ms). Same states, no travel.

## Accessibility
Cards are real buttons; focus moves to Back on open and back to the card on close; detail is a normal page region. Hidden state uses the hidden attribute.

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Card images and a detail view per item.

## Known limits
Needs document.startViewTransition (Chrome/Edge 111+, Safari 18+, Firefox later); without it the swap is instant (works, no morph). One shared name at a time.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Without view-transition support the swap is instant and fully works.

## Sources / inspiration
- https://developer.chrome.com/docs/web-platform/view-transitions/same-document
- https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 50, pixel diff 98.3% | @390: style delta 50, pixel diff 89.31%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 50, pixel diff 98.3% | @390: style delta 50, pixel diff 89.31%
- Verdict: PASS
