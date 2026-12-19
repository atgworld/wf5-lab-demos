# Aurora gradient background
Group: Light and material | Slug: `light-material/aurora-background` | Status: NEW (not in our first finals)

## What it does
Three blurred colour blobs drift slowly behind content over a dark base, in pure CSS.

## Wow level: 3/5
noticeable, people remember the moment. Slow coloured light drifting behind a hero replaces a stock video cheaply; easy to make tacky, so keep colours inside the brand.

## How to use (3 lines)
1. Wrap the hero: `<section class="fx-aurora"><i></i><i></i><i></i> ...content...</section>`.
2. Set `--a1`, `--a2`, `--a3` (blob colours) and `--duration` (default 22s).
3. Keep content in a child with `position:relative`.

## Weight
750 bytes CSS + 0 bytes JS = 750 bytes raw (410 bytes gzipped). No assets, no libraries.

## Phone cost
MEDIUM: Three large blurred layers animating transform; blur is rasterised once, transforms are compositor-driven, but memory is high. Lower blur radius for old phones.

## Reduced-motion twin
The same gradient is shown frozen at one pleasant pose; no drift.

## Accessibility
Decorative, behind text; check text contrast against the brightest blob (dark base keeps AA for white text).

## Suits
bakery / product, restaurant, service, maker / jewellery, portfolio

## Needs from the business
Brand colours (3).

## Known limits
Heavy GPU memory with large blur; do not stack with video. Colours drift across text areas, so contrast must be checked at the brightest pose.

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://ui.aceternity.com/components/aurora-background
- references/EFFECTS-REFS.md section 3 (top-15 list)
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (time): @1440: style delta 6, pixel diff 50.07% | @390: style delta 6, pixel diff 65.8%
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 0, pixel diff 0% | @390: style delta 0, pixel diff 0%
- Verdict: PASS
