# Toggle switch (spring thumb)
Group: Micro-interactions | Slug: `micro/toggle-switch` | Status: NEW (not in our first finals)

## What it does
A real checkbox presented as a switch: the thumb springs across, the track fills with colour, the label stays the click target.

## Wow level: 2/5
pleasant, expected. A good switch is satisfying, but it is still a switch.

## How to use (3 lines)
1. Markup: `<label class="fx-switch"><input type="checkbox" role="switch"><span class="fx-switch__t"></span>Label</label>`.
2. Set `--accent` and `--duration`.
3. State lives in the checkbox, so forms and :checked selectors keep working.

## Weight
934 bytes CSS + 0 bytes JS = 934 bytes raw (475 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: One translate and one background transition on tap.

## Reduced-motion twin
The thumb jumps to the new side and the track colour changes at once; state is carried by colour and thumb position.

## Accessibility
Native input with role=switch; space toggles; focus ring on the track via :focus-visible. State is not colour-only (thumb position changes).

## Suits
bakery / product, farm / place, furniture / catalogue, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Nothing.

## Known limits
role=switch is announced as on/off; avoid for actions that need a Save button.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/switch_role
- https://developer.mozilla.org/en-US/docs/Web/CSS/:checked
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (click): @1440: style delta 2, pixel diff 0.33% | @390: style delta 2, pixel diff 1.24%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff 0.33% | @390: style delta 2, pixel diff 1.24%
- Verdict: PASS
