const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const pages = process.argv[2].split(',');
const widths = process.argv[3].split(',').map(Number);
(async () => {
  const b = await chromium.launch();
  for (const w of widths) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('console', (m) => m.type() === 'error' && !/fonts\.g|ERR_/.test(m.text()) && errs.push(m.text()));
    pg.on('pageerror', (e) => errs.push(String(e)));
    for (const p of pages) {
      await pg.goto(`http://localhost:8765/${p}.html`);
      await pg.evaluate(() => document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-in')));
      await pg.waitForTimeout(1500);
      const ov = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      console.log(p, w, 'overflow', ov, 'height', await pg.evaluate(() => document.body.scrollHeight));
      await pg.screenshot({ path: `qa/${p}-${w}.png`, fullPage: true });
    }
    if (errs.length) console.log('ERRS', w, errs.slice(0, 5));
    await ctx.close();
  }
  await b.close();
})();
