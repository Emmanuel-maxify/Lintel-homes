const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.route(/fonts\./, (r) => r.abort());
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
  await p.screenshot({ path: 'qa/s-hero.png' });
  await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(1500);
  await p.screenshot({ path: 'qa/s-mid.png' });
  console.log('progress', await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--progress')), 'scrolled', await p.evaluate(() => document.querySelector('[data-header]').hasAttribute('data-scrolled')));
  const y = await p.evaluate(() => document.querySelector('.mf').getBoundingClientRect().top + scrollY - 300);
  await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(1500);
  await p.screenshot({ path: 'qa/s-mf.png' });
  await p.goto('http://localhost:8765/homes-hollin-house.html'); await p.waitForTimeout(500);
  await p.evaluate(() => scrollTo(0, 1200)); await p.waitForTimeout(900);
  await p.screenshot({ path: 'qa/s-prop.png' });
  await b.close();
})();
