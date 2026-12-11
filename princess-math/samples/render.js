// 샘플 HTML을 PNG로 렌더링: node samples/render.js [이름...]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const names = process.argv.slice(2).length ? process.argv.slice(2) : ['sheet10', 'sheet11'];
  const scale = Number(process.env.SCALE || 2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: scale });
  page.on('console', m => m.type() === 'error' && console.log('console error:', m.text()));
  page.on('pageerror', e => console.log('page error:', e.message));
  for (const n of names) {
    await page.goto('file://' + path.join(__dirname, n + '.html'));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(__dirname, n + (scale === 1 ? '-preview' : '') + '.png'), fullPage: true });
    console.log('rendered', n);
  }
  await browser.close();
})();
