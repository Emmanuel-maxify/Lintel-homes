import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/x.js');
const { chromium } = require('playwright');
const fs = require('fs');
const B = 'http://localhost:8765';
const widths = [1440, 1280, 768, 390, 360];
const pages = ['index', 'homes', 'homes-the-weaving-shed', 'homes-hollin-house', 'homes-kelvin-terrace', 'homes-the-timber-barn', 'homes-chorlton-works', 'homes-brick-court', 'sell', 'about', 'brand'];
const browser = await chromium.launch();
const report = { layout: [], links: [], interactions: [], a11y: [] };
const mk = async (w, extra = {}) => { const p = await browser.newPage({ viewport: { width: w, height: 860 }, ...extra }); await p.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort()); const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errs.push(m.text()); }); return { p, errs }; };

for (const pg of pages) for (const w of widths) {
  const { p, errs } = await mk(w);
  await p.goto(`${B}/${pg}.html`, { waitUntil: 'load' });
  await p.evaluate(() => document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-in')));
  await p.waitForTimeout(1100);
  const r = await p.evaluate(() => {
    const over = document.documentElement.scrollWidth - innerWidth;
    const small = [...document.querySelectorAll('a[href], button, input, select, [role=tab]')].filter((e) => { const b = e.getBoundingClientRect(); const st = getComputedStyle(e); if (!b.width || st.visibility === 'hidden' || e.closest('[hidden],[inert]') || e.closest('.sr-only') || e.classList.contains('skip-link') || e.type === 'range') return false; if (e.type === 'radio' || e.type === 'checkbox') return false; return b.height < 43.5; }).map((e) => (e.textContent || e.id || e.tagName).trim().slice(0, 40));
    const h = [...document.querySelectorAll('h1,h2,h3,h4')].map((x) => +x.tagName[1]);
    let skip = false; for (let i = 1; i < h.length; i++) if (h[i] - h[i - 1] > 1) skip = true;
    const imgs = [...document.querySelectorAll('img:not([alt]), [role=img]:not([aria-label])')].length;
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    const unlabeled = [...document.querySelectorAll('input,select')].filter((i) => i.type !== 'radio' && !i.getAttribute('aria-label') && !document.querySelector(`label[for="${i.id}"]`) && !i.closest('label')).length;
    return { over, small: [...new Set(small)].slice(0, 6), h1: h.filter((x) => x === 1).length, skip, imgs, dup: [...new Set(dup)], unlabeled };
  });
  report.layout.push({ pg, w, ...r, errs });
  if (w === 1440) {
    const hrefs = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')));
    for (const h of new Set(hrefs)) {
      if (/^(https?|tel|mailto):/.test(h)) continue;
      const [file, hash] = h.split('#');
      const res = await fetch(file ? `${B}/${file}` : `${B}/${pg}.html`); let ok = res.ok;
      if (ok && hash) ok = (await res.text()).includes(`id="${hash}"`);
      if (!ok) report.links.push({ pg, h });
    }
  }
  await p.close();
}

const log = (k, v) => report.interactions.push({ k, v });
{
  const { p, errs } = await mk(390);
  await p.goto(`${B}/index.html`); await p.waitForTimeout(500);
  await p.click('button[aria-controls="menu"]'); log('menu opens', await p.isVisible('#menu'));
  await p.screenshot({ path: 'qa/menu-390.png' });
  await p.keyboard.press('Escape'); log('menu closes on Esc', !(await p.isVisible('#menu')));
  log('focus returns to toggle', await p.evaluate(() => document.activeElement?.getAttribute('aria-controls') === 'menu'));
  const acc = p.locator('.hr-acc__btn').nth(1); await acc.scrollIntoViewIfNeeded(); await acc.click(); log('accordion toggles', await acc.getAttribute('aria-expanded'));

  await p.goto(`${B}/homes.html`); await p.waitForTimeout(400);
  const count = () => p.locator('[role=status]').first().textContent();
  log('initial count', await count());
  await p.selectOption('select >> nth=0', 'Ancoats'); log('filter area=Ancoats', await count());
  await p.selectOption('select >> nth=0', ''); await p.locator('button.seg__btn', { hasText: '4+' }).click(); log('beds 4+', await count());
  await p.locator('button.seg__btn', { hasText: 'Any' }).click(); await p.locator('input[type=checkbox]').check(); log('hide sold', await count());
  await p.locator('input[type=checkbox]').uncheck();
  await p.selectOption('select >> nth=1', '300000'); await p.locator('button.seg__btn', { hasText: '4+' }).click(); log('empty state shown', await p.locator('text=Nothing matches').count());
  await p.locator('button', { hasText: 'Clear filters' }).click(); log('clear restores', await count());
  await p.locator('button.seg__btn', { hasText: 'Schedule' }).click(); log('table view rows', await p.locator('table.schedule tbody tr').count());

  await p.goto(`${B}/homes-the-weaving-shed.html`); await p.waitForTimeout(400);
  const dims = () => p.locator('.plan__dims').textContent();
  const before = await dims();
  await p.locator('.plan__list button').nth(2).click(); log('floor plan room change', { before, after: await dims(), pressed: await p.locator('.plan__list button').nth(2).getAttribute('aria-pressed') });
  await p.locator('.plan__sheet .plan__room').nth(1).click({ force: true }); log('svg room click', await dims());
  await p.locator('#viewing form button[type=submit]').click(); log('viewing form errors', await p.locator('.form-summary').count());
  await p.waitForTimeout(250); log('error summary focused', await p.evaluate(() => document.activeElement?.className.includes('form-summary')));
  await p.fill('#viewing input[type=text]', 'Ada Lovelace'); await p.fill('#viewing input[type=email]', 'ada@example.com'); await p.locator('#viewing .chip').first().click();
  await p.locator('#viewing form button[type=submit]').click();
  await p.waitForSelector('.form-done', { timeout: 4000 }); log('viewing success', (await p.locator('.form-done').textContent()).slice(0, 80));
  await p.goto(`${B}/homes-chorlton-works.html`); log('under-offer: no booking form fields', await p.locator('#viewing .chip').count());

  await p.goto(`${B}/sell.html`); await p.waitForTimeout(400);
  await p.fill('input[type=number] >> nth=0', '500000');
  log('fee @500k', (await p.locator('[aria-live=polite] dl').first().textContent()));
  await p.fill('input[type=number] >> nth=1', '1.5'); log('compare text', (await p.locator('[aria-live=polite] p').last().textContent()).slice(0, 110));
  await p.locator('#valuation form button[type=submit]').click(); log('valuation errors', await p.locator('.form-summary li, .form-summary a').count());
  await p.fill('#valuation input[type=text] >> nth=0', 'Ada Lovelace'); await p.fill('#valuation input[type=email]', 'ada@example.com'); await p.fill('#valuation input[name=postcode], #valuation input[autocomplete=postal-code]', 'M4 6WX');
  await p.selectOption('#valuation select', 'Terraced house'); await p.locator('#valuation .chip').first().click();
  await p.locator('#valuation form button[type=submit]').click(); await p.waitForSelector('.form-done', { timeout: 4000 }); log('valuation success', (await p.locator('.form-done').textContent()).slice(0, 80));
  log('runtime errors', errs);
  await p.close();
}
for (const pg of ['index', 'homes', 'sell']) {
  const { p } = await mk(1280, { reducedMotion: 'reduce' }); await p.goto(`${B}/${pg}.html`); await p.waitForTimeout(500);
  report.a11y.push({ pg, hiddenWithReducedMotion: await p.evaluate(() => [...document.querySelectorAll('.reveal')].filter((e) => getComputedStyle(e).opacity < 0.99).length), anim: await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).length) });
  await p.close();
}
await browser.close();
fs.writeFileSync('qa/report.json', JSON.stringify(report, null, 1));
const bad = report.layout.filter((r) => r.over > 0 || r.errs.length || r.h1 !== 1 || r.skip || r.imgs || r.dup.length || r.unlabeled || r.small.length);
console.log('pages x widths checked:', report.layout.length);
console.log('layout issues:', JSON.stringify(bad.map((r) => ({ pg: r.pg, w: r.w, over: r.over, small: r.small, h1: r.h1, skip: r.skip, dup: r.dup, errs: r.errs, imgs: r.imgs, unl: r.unlabeled }))));
console.log('broken links:', JSON.stringify(report.links));
report.interactions.forEach((i) => console.log(' -', i.k, JSON.stringify(i.v)));
console.log('a11y:', JSON.stringify(report.a11y));
