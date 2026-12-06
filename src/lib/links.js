// Link helper. Preview builds use relative "about.html" links so the site works
// from any folder; production builds (CLEAN_URLS=1) use clean URLs like "/about/".
/* global __CLEAN_URLS__ */
const clean = typeof __CLEAN_URLS__ !== 'undefined' && __CLEAN_URLS__;

export function to(target = '') {
  const [slug, hash] = target.split('#');
  const h = hash ? `#${hash}` : '';
  if (clean) return slug ? `/${slug}/${h}` : `/${h}`;
  // Preview builds keep every page in one folder, so nested slugs become flat names.
  return `${slug ? `${slug.replace(/\//g, '-')}.html` : 'index.html'}${h}`;
}

export const cx = (...c) => c.filter(Boolean).join(' ');


// Path to a file in the concept's assets folder.
export const asset = (p) => (clean ? `/assets/${p}` : `assets/${p}`);
