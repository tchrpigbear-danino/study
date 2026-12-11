// 화면 점검용: 주요 화면을 캡처한다.  node tests/shots.js [출력 폴더]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const out = process.argv[2] || path.join(__dirname, 'out');
  require('fs').mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const errs = [];
  page.on('console', m => m.type() === 'error' && errs.push('console: ' + m.text()));
  page.on('pageerror', e => errs.push('page: ' + e.message));
  await page.goto('file://' + path.join(__dirname, '..', 'index.html'));
  await page.evaluate(() => document.fonts.ready);
  const shot = async n => { await page.waitForTimeout(n.startsWith('q-') ? 60 : 900); await page.screenshot({ path: path.join(out, n + '.png') }); };
  await shot('01-pick');
  const who = process.env.WHO || 'cinderella';
  await page.click(`[data-k="${who}"]`); await shot('02-home');
  await page.click('[data-to="map"]'); await shot('03-map');
  // 활동마다 첫 문제 화면
  const ids = await page.evaluate(() => Problems.ALL.map(x => x.act.id));
  await page.evaluate(() => { State.s.openAll = true; State.s.coins = 500; Quiz.delay = 30; });
  for (const id of ids) {
    await page.evaluate(i => Quiz.start(i), id);
    const want = (process.env.PROB || '0').split(',').map(Number);
    for (let k = 0; k < 5; k++) {
      if (want.includes(k)) await shot('q-' + id + '-' + k);
      await page.evaluate(() => { // 정답을 눌러 다음 문제로
        const p = __quiz.problem;
        if (p.kind === 'choice') document.querySelector(`.opt[data-j="${p.options.findIndex(o => o.value === p.answer)}"]`).click();
        else if (p.kind === 'collect') { [...document.querySelectorAll('#c-src .citem')].slice(0, p.answer).forEach(e => e.click()); document.querySelector('[data-act="check"]').click(); }
        else { String(p.answer).split('').forEach(d => document.querySelector(`[data-act="pad"][data-d="${d}"]`).click()); document.querySelector('[data-act="pad-ok"]').click(); }
      });
      await page.waitForTimeout(90);
    }
    if (id === ids[0]) await shot('04-result');
  }
  for (const r of ['shop', 'salon', 'closet']) {
    await page.evaluate(n => App.show(n), r);
    const tabs = await page.locator('.tab').count();
    for (let t = 0; t < tabs; t++) { await page.click(`.tab[data-i="${t}"]`); if (r === 'shop' && t === 0) await page.click('[data-id="d_cin1"]'); await shot(`05-${r}-${t}`); }
  }
  for (const k of ['snowwhite', 'rapunzel']) { await page.evaluate(k => { State.s.princess = k; App.look(k); App.show('home'); }, k); await shot('07-home-' + k); }
  await page.evaluate(() => App.show('map')); await shot('06-map-done');
  console.log(errs.length ? errs.join('\n') : 'no errors'); console.log('coins', await page.evaluate(() => State.s.coins));
  await browser.close();
})();
