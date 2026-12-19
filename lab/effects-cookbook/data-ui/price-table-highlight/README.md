# Price table: row and column highlight
Group: Data / UI motion | Slug: `data-ui/price-table-highlight` | Status: NEW (not in our first finals)

## What it does
Hovering or focusing a cell lights its whole row and column using :has(), so a price is easy to trace back to its size and option.

## Wow level: 2/5
pleasant, expected. Helps read a grid of prices; it is clarity, not spectacle, and it needs no JS.

## How to use (3 lines)
1. Put a normal `<table class="fx-pt">`; give column header cells `tabindex="0"` for keyboard.
2. Set `--hl` (highlight colour). Columns 2 to 4 are wired; copy the column rule for more.
3. No JS.

## Weight
847 bytes CSS + 0 bytes JS = 847 bytes raw (367 bytes gzipped). No assets, no libraries.

## Phone cost
CHEAP: Background colour changes only.

## Reduced-motion twin
Same highlight with the transition removed (it is a colour change, so nothing is taken away).

## Accessibility
Real table markup with th scope; column headers are focusable so keyboard users get the column highlight; highlight is not the only cue (cell text stays).

## Suits
bakery / product, furniture / catalogue, farm / place, maker / jewellery, restaurant, service

## Needs from the business
Real price table.

## Known limits
Column rules are written per column (3 here). For wide tables generate them in the template. Hover is not available on touch (focus is).

## Browser support
Verified in headless Chrome (Windows) only. Safari and Firefox UNVERIFIED. Needs a 2026 evergreen browser; unsupported browsers get the plain static content.

## Sources / inspiration
- https://developer.mozilla.org/en-US/docs/Web/CSS/:has
(Technique is public CSS/JS; this implementation is written from scratch, no code copied.)

## Test results (headless Chrome, 2026-12-19, served over http)
- JS errors: 0 | horizontal overflow at 390 / 1440: none
- Motion proof (hover): @1440: style delta 7, pixel diff 41.76% | @390: n/a (touch width, pointer probe)
- Calm twin (CALM=1 / prefers-reduced-motion: reduce): @1440: style delta 7, pixel diff 41.76% | @390: n/a (touch width, pointer probe)
- Verdict: PASS
