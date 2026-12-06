# Lintel: demo website (fictional Manchester estate agency)

Concept: **"Drawn, not staged."** Chalk paper, carbon ink, one signal orange (the lintel over every front door), extra-wide and extra-condensed Archivo, JetBrains Mono for measurements, a visible drafting grid, line drawings that draw themselves.

Pages: Home · Homes for sale (filters, Drawings/Schedule views) · six property pages (elevation, floor-plan explorer, paperwork, "what we'd tell a friend", viewing form) · Sell with us (fee calculator, valuation form) · Studio · Brand book (noindex).

All people, homes, prices and the phone number are invented. Area names are real.

## Build
    node build.mjs              # preview: relative .html links, open dist/index.html
    CLEAN_URLS=1 node build.mjs # production: /sell/, /homes/<home>/ URLs
Needs react, react-dom, lucide-react, esbuild, tailwindcss (see package.json).

## Edit
- All copy, firm details and listings: `src/content/site.js` (add a listing there and a page is generated for it).
- Colours and type: `src/theme.css`. SEO and JSON-LD: `src/lib/seo.js`.
- Forms: set `config.formEndpoint` (e.g. a Formspree URL). Empty = demo mode, nothing is sent.
- Before launch: replace drawings with real surveys/photography, add `og-image.png`, set `siteUrl`, and swap the invented firm details.

## Built in
SEO (titles, descriptions, canonical, OG, sitemap, robots, JSON-LD: RealEstateAgent, RealEstateListing/Offer, FAQPage, BreadcrumbList), WCAG 2.2 AA practices, 44px targets, reduced-motion support, responsive 360–1440.
