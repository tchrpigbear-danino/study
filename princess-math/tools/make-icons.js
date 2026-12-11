// 앱 아이콘 만들기: node tools/make-icons.js
const { chromium } = require('playwright'); const path = require('path');
const D = require('../art/doll4.js'); globalThis.Presets4 = require('../art/presets4.js');
const P = globalThis.Presets4.PRINCESSES.cinderella;
const cfg = { ...P, dress: P.outfits[1].dress, shoes: P.outfits[1].shoes, acc: ['tiara', 'necklace'] };
(async () => {
  const b = await chromium.launch();
  for (const n of [512, 192, 180]) {
    const page = await b.newPage({ viewport: { width: n, height: n } });
    await page.setContent(`<body style="margin:0;width:${n}px;height:${n}px;background:linear-gradient(160deg,#ffd0e2,#c9b6ff);overflow:hidden"><div style="width:100%;height:100%">${D.draw(cfg, { viewBox: '36 0 228 228', shadow: false, attrs: 'width="100%" height="100%"' })}</div></body>`);
    await page.screenshot({ path: path.join(__dirname, '..', 'assets', `icon-${n}.png`) }); await page.close();
  }
  await b.close(); console.log('icons ok');
})();
