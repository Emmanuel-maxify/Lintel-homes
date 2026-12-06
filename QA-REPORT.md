# Lintel QA report

Run: `node qa/run.mjs` against the preview build (11 pages × 5 widths: 1440, 1280, 768, 390, 360 = 55 checks).

| Check | Result |
|---|---|
| Horizontal overflow | None at any width |
| Console / runtime errors | None |
| Exactly one h1, no skipped heading levels | Pass |
| Duplicate ids, unlabeled controls, images without alt | None |
| Touch targets under 44px | None |
| Broken internal links and anchors | None |
| Reduced motion | Nothing hidden, no infinite animations |

Interactions verified: mobile menu (open, Esc, focus returns), accordion, area/beds/price/availability filters with live count, empty state and clear, Drawings/Schedule toggle, floor-plan room selection by list and by drawing, viewing form (error summary takes focus, then success), under-offer homes show no booking fields, fee calculator maths (£500,000 → £6,000 + £1,200 VAT = £7,200) and comparison, valuation form to success.

Fixed during QA: orange lintel overlapped a window on the mill elevation; fee slider track was invisible.

Not checked: web fonts (the sandbox blocks Google Fonts, so screenshots used fallbacks; the wide/condensed width axis only shows with Archivo loaded), real-device testing, screen-reader pass.
