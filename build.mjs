// Lintel: static site generator (no Vite needed).
// Pre-renders every page to HTML with React, bundles the same components for the browser
// (hydration), compiles Tailwind v4, and writes sitemap.xml and robots.txt.
//   node build.mjs             → dist/ with relative .html links (works from any folder)
//   CLEAN_URLS=1 node build.mjs → /sell/ and /homes/<home>/ URLs for production hosting
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const NODE_PATHS = [path.join(ROOT, 'node_modules'), '/opt/npm-tools/node_modules'].filter((p) => fs.existsSync(p));
const require = createRequire(path.join(NODE_PATHS[0], 'x.js'));
const esbuild = require('esbuild');
const tailwind = require('tailwindcss');

const CLEAN = process.env.CLEAN_URLS === '1';
const DIST = path.join(ROOT, 'dist');
const TMP = path.join(ROOT, '.build');
const SRC = path.join(ROOT, 'src');
const THEME = '#161616';
const FONTS = [
  'https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=swap',
  'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400..700&display=swap',
];

const common = {
  bundle: true, jsx: 'automatic', nodePaths: NODE_PATHS,
  define: { __CLEAN_URLS__: JSON.stringify(CLEAN), 'process.env.NODE_ENV': '"production"' },
  loader: { '.js': 'jsx' }, logLevel: 'warning',
};

const ssrEntry = path.join(TMP, 'ssr-entry.jsx');
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });

const ssrFile = path.join(TMP, 'ssr.cjs');
await esbuild.build({
  ...common,
  stdin: {
    contents: `import { renderToString } from 'react-dom/server'; import { createElement } from 'react';
      import { pages } from ${JSON.stringify(path.join(SRC, 'pages/index.jsx'))};
      import { meta, jsonLd } from ${JSON.stringify(path.join(SRC, 'lib/seo.js'))};
      import { config, listings } from ${JSON.stringify(path.join(SRC, 'content/site.js'))};
      export const render = (id) => renderToString(createElement(pages[id])); export { meta, jsonLd, config, listings };`,
    resolveDir: ROOT, loader: 'jsx',
  },
  platform: 'node', format: 'cjs', outfile: ssrFile,
});
delete require.cache[ssrFile];
const ssr = require(ssrFile);

const PAGES = [
  { id: 'home', slug: '', label: 'Home', file: CLEAN ? 'index.html' : 'index.html' },
  { id: 'homes', slug: 'homes', label: 'Homes for sale' },
  ...ssr.listings.map((l) => ({ id: `property:${l.id}`, slug: `homes/${l.id}`, label: l.name })),
  { id: 'sell', slug: 'sell', label: 'Sell with us' },
  { id: 'about', slug: 'about', label: 'Studio' },
  { id: 'brand', slug: 'brand', label: 'Brand book' },
].map((p) => ({ ...p, file: p.slug ? (CLEAN ? `${p.slug}/index.html` : `${p.slug.replace(/\//g, '-')}.html`) : 'index.html' }));

await esbuild.build({
  ...common,
  stdin: { contents: `import { pages } from ${JSON.stringify(path.join(SRC, 'pages/index.jsx'))}; import { boot } from ${JSON.stringify(path.join(SRC, 'client.jsx'))}; boot(pages);`, resolveDir: ROOT, loader: 'jsx' },
  platform: 'browser', format: 'iife', minify: true, target: ['es2020'], outfile: path.join(DIST, 'assets/app.js'),
});

function scanCandidates() {
  const set = new Set();
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(jsx?|tsx?)$/.test(e.name)) fs.readFileSync(p, 'utf8').split(/[\s"'`{}]+/).forEach((t) => t && set.add(t));
  });
  walk(SRC);
  return [...set];
}
const twBase = path.dirname(require.resolve('tailwindcss/package.json'));
const compiler = await tailwind.compile(fs.readFileSync(path.join(SRC, 'theme.css'), 'utf8'), {
  base: SRC,
  loadStylesheet: async (id) => {
    const file = id === 'tailwindcss' ? path.join(twBase, 'index.css') : path.join(twBase, id.replace(/^tailwindcss\//, ''));
    return { content: fs.readFileSync(file, 'utf8'), base: twBase, path: file };
  },
});
const { code: css } = await esbuild.transform(compiler.build(scanCandidates()), { loader: 'css', minify: true });
fs.writeFileSync(path.join(DIST, 'assets/style.css'), css);

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#161616"/><rect x="3" y="6" width="26" height="6" fill="#FF4F1F"/><rect x="6" y="12" width="5" height="16" fill="#EFECE4"/><rect x="21" y="12" width="5" height="16" fill="#EFECE4"/></svg>`;
fs.writeFileSync(path.join(DIST, 'assets/favicon.svg'), favicon);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const siteUrl = ssr.config.siteUrl;
for (const page of PAGES) {
  const meta = ssr.meta[page.id];
  const depth = page.file.split('/').length - 1;
  const up = '../'.repeat(depth);
  const canonical = `${siteUrl}/${page.slug ? `${page.slug}/` : ''}`;
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
<meta name="robots" content="${meta.noindex ? 'noindex' : 'index, follow'}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="theme-color" content="${THEME}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lintel">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(siteUrl)}/og-image.png">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${FONTS.map((f) => `<link rel="stylesheet" href="${f}">`).join('\n')}
<link rel="stylesheet" href="${up}assets/style.css">
<script>document.documentElement.classList.add('js');setTimeout(function(){if(!window.__hydrated)document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('is-in')})},2500)</script>
<script type="application/ld+json">${JSON.stringify(ssr.jsonLd(page.id, page.label)).replace(/</g, '\\u003c')}</script>
</head>
<body>
<div id="root">${ssr.render(page.id)}</div>
<script>window.__PAGE__=${JSON.stringify(page.id)}</script>
<script src="${up}assets/app.js" defer></script>
</body>
</html>
`;
  fs.mkdirSync(path.dirname(path.join(DIST, page.file)), { recursive: true });
  fs.writeFileSync(path.join(DIST, page.file), html);
}

const urls = PAGES.filter((p) => !ssr.meta[p.id].noindex)
  .map((p) => `  <url><loc>${siteUrl}/${p.slug ? `${p.slug}/` : ''}</loc><changefreq>${p.id.startsWith('property') ? 'weekly' : 'monthly'}</changefreq><priority>${!p.slug ? '1.0' : p.id.startsWith('property') ? '0.7' : '0.8'}</priority></url>`).join('\n');
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /brand/\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`Built ${PAGES.length} pages → ${DIST}${CLEAN ? ' (clean URLs)' : ''}`);
