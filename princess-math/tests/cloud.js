// 계정 보관(cloud.js) 점검: 가짜 claude 런타임을 끼워 넣고 이어받기·올리기 규칙을 확인한다.  node tests/cloud.js
const { chromium } = require('playwright');
let fails = 0; const ok = (c, n, x = '') => { console.log((c ? '  ok   ' : '  FAIL ') + n + (c ? '' : ' ' + x)); if (!c) fails++; };
const fake = (stored, opt = {}) => `
  window.__sets = []; window.__spoken = [];
  window.__stored = ${JSON.stringify(stored)};
  window.claude = { use: async name => {
    await new Promise(r => setTimeout(r, 150));
    if (name === 'user') return { id: async () => 'u_test' };
    if (name === 'tts') return { speak: async t => { window.__spoken.push(t); } };
    if (name === 'db') return { doc: path => ({ path,
      onSnapshot(next) { const mk = fromCache => ({ exists: !!window.__stored, data: () => window.__stored, metadata: { fromCache } });
        ${opt.cacheFirst ? "setTimeout(() => next({ exists: false, data: () => undefined, metadata: { fromCache: true } }), 10);" : ''}
        setTimeout(() => next(mk(false)), 120); return () => {}; },
      set: async d => { await new Promise(r => setTimeout(r, 50)); window.__sets.push(d); window.__stored = d; } }) };
    return null; } };`;
(async () => {
  const b = await chromium.launch();
  const open = async (init, pre) => { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message)); await page.addInitScript(init); if (pre) await page.addInitScript(pre); await page.goto('file://' + require('path').join(__dirname, '..', 'index.html')); page.errs = errs; return page; };

  console.log('A. 새 기기 + 계정에 보관된 데이터 있음');
  const saved = { v: 1, coins: 321, princess: 'rapunzel', owned: { d_sky: true }, looks: {}, stages: { u1a1: { stars: 3, plays: 1 } }, daily: { date: 'x', count: 3, bonus: false }, sound: true, openAll: false, solved: 9, t: 5000 };
  let p = await open(fake({ json: JSON.stringify(saved), t: 5000 }, { cacheFirst: true }));
  ok(await p.evaluate(() => App.cur.name) === 'pick', '처음에는 고르기 화면(기다리지 않고 바로 뜸)');
  await p.waitForTimeout(600);
  let s = await p.evaluate(() => JSON.parse(JSON.stringify(State.s)));
  ok(s.coins === 321 && s.princess === 'rapunzel' && s.owned.d_sky && s.stages.u1a1.stars === 3, '보관된 코인·공주·물건·별을 이어받음', JSON.stringify(s));
  ok(await p.evaluate(() => App.cur.name) === 'home', '홈 화면으로 넘어감');
  ok(s.daily.count === 0, '날짜가 다르면 오늘의 약속은 새로 시작');
  await p.waitForTimeout(1800);
  await p.evaluate(() => State.addCoins(5)); await p.waitForTimeout(2000);
  const sets = await p.evaluate(() => window.__sets.map(d => JSON.parse(d.json).coins));
  ok(sets.length >= 1 && sets[sets.length - 1] === 326, '바뀐 뒤에 계정에 올림', JSON.stringify(sets));
  await p.evaluate(() => { State.s.openAll = true; Quiz.start('u1a1'); document.querySelector('[data-act="speak"]').click(); });
  ok((await p.evaluate(() => window.__spoken)).length === 1, '읽어 주기 버튼이 Claude 목소리를 씀');
  ok(p.errs.length === 0, '오류 없음', p.errs.join('|'));

  console.log('B. 계정이 비어 있음: 시작 데이터는 올리지 않음');
  p = await open(fake(null)); await p.waitForTimeout(2200);
  ok((await p.evaluate(() => window.__sets.length)) === 0, '아무것도 하지 않았으면 올리지 않음');
  await p.click('[data-k="cinderella"]'); await p.waitForTimeout(2000);
  ok((await p.evaluate(() => window.__sets.length)) === 1, '공주를 고른 뒤 한 번 올림');

  console.log('C. 이 기기 것이 더 최근이면 이 기기 것을 유지하고 올림');
  const newer = { ...saved, coins: 999, t: Date.now() + 100000 };
  p = await open(fake({ json: JSON.stringify(saved), t: 5000 }), `try { localStorage.setItem('princessMath.v1', ${JSON.stringify(JSON.stringify(newer))}); } catch (e) {}`);
  await p.waitForTimeout(2300);
  ok((await p.evaluate(() => State.s.coins)) === 999, '이 기기의 최근 데이터 유지');
  ok((await p.evaluate(() => window.__sets.map(d => JSON.parse(d.json).coins))).includes(999), '최근 데이터를 계정에 올림');

  console.log('D. 계정 기능을 못 쓰는 곳');
  p = await open('window.claude = { use: async () => null };'); await p.waitForTimeout(500);
  await p.click('[data-k="snowwhite"]');
  ok(await p.evaluate(() => App.cur.name) === 'home' && p.errs.length === 0, '그냥 이 기기 저장으로 동작');
  console.log(fails ? `실패 ${fails}건` : '모두 통과'); await b.close(); process.exit(fails ? 1 : 0);
})();
