# Drag to scrub (turntable / frame sequence)
Group: Cursor / touch | Slug: `cursor-touch/drag-to-scrub` | Status: NEW (not in our first finals)

## What it does
Horizontal dragging on the stage steps through a sequence of frames; a native range slider mirrors it for keyboard and screen-reader users.

## Wow level: 3/5
noticeable, people remember the moment. Drag sideways to spin an object. With 24 to 36 real photos of a product this becomes a 4; the stand-in frames here only prove the mechanism.

## How to use (3 lines)
1. Put frames as `.f` children of `.fx-scrub__frames` (or `<img>` tags); keep the `input[type=range]` with max = frames minus 1.
2. Drag sensitivity via `data-px` (pixels per frame, default 14).
3. Preload by keeping all frames in the DOM (visibility toggled).

## Weight
791 bytes CSS + 658 bytes JS = 1449 bytes raw (798 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Toggles visibility on one of N already-decoded frames; weight depends on the frame images (use AVIF/WebP, about 20 to 40 KB each).

## Reduced-motion twin
Identical: dragging is the visitor moving things directly, so nothing is removed. No inertia is added.

## Accessibility
Slider has an accessible name; Left/Right arrows step frames; frames are aria-hidden and the product has a normal image elsewhere.

## Suits
bakery / product, maker / jewellery, furniture / catalogue, farm / place

## Needs from the business
A turntable shoot: 24 to 36 photos around the product, same distance, same light. This is a re-shoot item.

## Known limits
Stand-in frames are not photos. Heavy if frames are large; lazy-load far frames. Horizontal drag conflicts with horizontal page swipes (touch-action: pan-y set).

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (drag): @1440: style delta 2, pixel diff 81.02% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 2, pixel diff 81.02% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
