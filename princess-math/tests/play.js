// 동작 점검: 앱을 실제로 눌러 가며 코인·별·잠금·구매·저장을 확인한다.  node tests/play.js
const { chromium } = require('playwright');
const path = require('path');
let fails = 0;
const ok = (c, name, extra = '') => { console.log((c ? '  ok   ' : '  FAIL ') + name + (c ? '' : '  ' + extra)); if (!c) fails++; };
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', m => m.type() === 'error' && errs.push(m.text()));
  page.on('pageerror', e => errs.push(e.message));
  const url = process.env.APP_URL || 'file://' + path.join(__dirname, '..', 'index.html');
  await page.goto(url); await page.evaluate(() => document.fonts.ready);
  const S = () => page.evaluate(() => JSON.parse(JSON.stringify(State.s)));
  const scr = () => page.evaluate(() => App.cur.name);
  const fast = () => page.evaluate(() => { Quiz.delay = 30; });
  // 지금 문제의 정답(또는 오답)을 누른다
  const answer = (right = true) => page.evaluate(right => {
    const p = __quiz.problem;
    if (p.kind === 'choice') { const j = p.options.findIndex(o => right ? o.value === p.answer : o.value !== p.answer && !document.querySelector(`.opt[data-j="${p.options.indexOf(o)}"]`).disabled); document.querySelector(`.opt[data-j="${j}"]`).click(); }
    else if (p.kind === 'collect') { document.querySelectorAll('#c-dst .citem').forEach(e => e.click()); [...document.querySelectorAll('#c-src .citem')].slice(0, right ? p.answer : p.answer + 1).forEach(e => e.click()); document.querySelector('[data-act="check"]').click(); }
    else { String(right ? p.answer : p.answer + 1).split('').forEach(d => document.querySelector(`[data-act="pad"][data-d="${d}"]`).click()); document.querySelector('[data-act="pad-ok"]').click(); }
  }, right);
  const playRound = async (wrongAt = []) => { for (let i = 0; i < 5; i++) { for (let w = 0; w < (wrongAt[i] || 0); w++) { await answer(false); await page.waitForTimeout(40); } await answer(true); await page.waitForTimeout(90); } };

  console.log('1. 처음 시작');
  ok(await scr() === 'pick', '처음에는 공주 고르기 화면');
  await page.click('[data-k="snowwhite"]');
  let s = await S();
  ok(await scr() === 'home' && s.princess === 'snowwhite' && s.coins === 30, '공주를 고르면 홈, 코인 30');
  ok(s.looks.snowwhite.dress === 'd_snow0', '처음 옷을 입고 있음');

  console.log('2. 지도와 잠금');
  await page.click('[data-to="map"]'); await fast();
  ok(await page.locator('.node').count() === 8 && await page.locator('.node.locked').count() === 7 && await page.locator('.ubtn').count() === 5, '단계 5개, 활동 8개, 처음에는 첫 활동만 열림');
  await page.locator('.node.locked').first().click();
  ok(await scr() === 'map', '잠긴 활동은 시작되지 않음');
  ok(await page.locator('.sem').count() === 4 && (await page.textContent('.sem.on')).includes('1학년 1학기'), '학기 탭 4개, 처음에는 1학년 1학기');
  await page.click('.sem[data-i="2"]');
  ok(await page.locator('.ubtn').count() === 6 && await page.locator('.node').count() === 8 && await page.locator('.node.locked').count() === 7 && await page.locator('[data-id="c1a1"]:not(.locked)').count() === 1, '2학년 1학기: 단계 6개, 첫 활동은 처음부터 열려 있음');
  await page.click('.ubtn[data-i="5"]');
  ok(await page.locator('.node.locked').count() === 8 && (await page.textContent('.ubtn.on')).includes('곱셈'), '뒤 단계는 앞 활동을 끝내야 열림');
  await page.click('.sem[data-i="3"]');
  ok(await page.locator('[data-id="d1a1"]:not(.locked)').count() === 1 && (await page.textContent('.ubtn.on')).includes('네 자리 수'), '2학년 2학기 첫 활동도 열려 있음');
  await page.click('.sem[data-i="0"]');

  console.log('3. 문제 풀기: 한 번 틀리고 맞히기');
  await page.locator('.node').first().click();
  ok(await scr() === 'quiz', '문제 화면으로 이동');
  await answer(false); await page.waitForTimeout(40);
  ok((await page.textContent('#q-msg')).includes('다시'), '틀리면 다시 해 보라는 말');
  ok((await S()).coins === 30, '틀려도 코인은 그대로');
  await answer(false); await page.waitForTimeout(40);
  ok(await page.locator('.opt.glow').count() === 1, '두 번 틀리면 정답 보기가 반짝임');
  await answer(true); await page.waitForTimeout(90);
  ok((await S()).coins === 31, '다시 맞히면 코인 1');
  for (let i = 0; i < 4; i++) { await answer(true); await page.waitForTimeout(90); }
  s = await S();
  ok(await scr() === 'result', '5문제 뒤 결과 화면');
  ok(s.stages.u1a1.stars === 2, '한 번에 4개 맞히면 별 2개', JSON.stringify(s.stages));
  ok(s.coins === 30 + 1 + 12 + 6, '코인 = 1 + 3×4 + 별 보너스 6', 'coins=' + s.coins);
  ok(s.daily.count === 5 && !s.daily.bonus, '오늘 푼 문제 5개');

  console.log('4. 다음 활동(수만큼 담기)과 오늘의 약속');
  await page.click('[data-act="next"]');
  ok((await page.evaluate(() => __quiz.act)) === 'u1a5', '다음 활동으로 이어짐');
  await page.evaluate(() => Quiz.start('u1a2'));
  await answer(false); await page.waitForTimeout(40); await answer(false); await page.waitForTimeout(40);
  ok(await page.locator('#c-count.on').count() === 1, '두 번 틀리면 바구니 개수 표시');
  await answer(true); await page.waitForTimeout(90);
  for (let i = 0; i < 4; i++) { await answer(true); await page.waitForTimeout(90); }
  s = await S();
  ok(s.daily.count === 10 && s.daily.bonus, '10문제를 풀면 오늘의 약속 달성');
  ok(s.coins === 49 + 1 + 12 + 6 + 20, '약속 보너스 20 포함', 'coins=' + s.coins);
  ok((await page.textContent('.res-coins')).includes('오늘의 약속'), '결과 화면에 약속 달성 표시');

  console.log('5. 완벽한 판 = 별 3개, 별은 내려가지 않음');
  await page.click('[data-act="again"]'); await playRound();
  ok((await S()).stages.u1a2.stars === 3, '모두 한 번에 맞히면 별 3개');
  await page.click('[data-act="again"]'); await playRound([1, 1, 1]);
  s = await S();
  ok(s.stages.u1a2.stars === 3 && s.stages.u1a2.plays === 3, '다시 해서 덜 맞혀도 별 3개 유지');

  console.log('6. 수 쓰기(두 자리 수) 문제');
  await page.evaluate(() => { State.s.openAll = true; Quiz.start('u5a2'); });
  const before = (await S()).coins;
  await answer(false); await page.waitForTimeout(40);
  ok((await S()).coins === before, '틀린 수를 쓰면 코인 그대로');
  await playRound();
  ok(await scr() === 'result', '수 쓰기 판 완료');
  await page.evaluate(() => { State.s.openAll = false; State.save(); });

  console.log('7. 옷가게: 입어 보기, 사기, 모자랄 때, 잠긴 물건');
  await page.evaluate(() => { State.s.coins = 100; State.save(); App.show('shop'); });
  ok(await page.evaluate(() => Catalog.ITEMS.every(it => Catalog.KEYS.every(k => Doll4.draw(Catalog.cfgFor(k, Object.assign(Catalog.defaultLook(k), { [it.slot]: it.id }))).length > 3000))) && await page.locator('.item').count() === await page.evaluate(() => Catalog.ITEMS.filter(i => i.slot === 'dress').length), '드레스 30벌을 포함해 모든 물건이 세 공주에게 그려짐');
  await page.click('[data-id="d_sky"]');
  ok(await page.locator('[data-act="buy"]').count() === 1 && !(await S()).owned.d_sky, '누르면 입어 보기만 되고 아직 사지 않음');
  await page.click('[data-act="buy"]');
  s = await S();
  ok(s.owned.d_sky && s.coins === 20 && s.looks.snowwhite.dress === 'd_sky', '사면 코인이 줄고 바로 입음', JSON.stringify([s.coins, s.looks.snowwhite.dress]));
  ok(await page.locator('[data-id="d_cin1"].pricey').count() === 1 && await page.locator('[data-id="d_snow0"].pricey').count() === 0 && await page.locator('.item.pricey').count() === await page.evaluate(() => Catalog.ITEMS.filter(i => i.slot === 'dress' && !i.need && !State.owns(i.id) && i.price > State.s.coins).length), '코인이 모자란 옷만 흐리게 보임');
  await page.click('[data-id="d_cin1"]');
  ok(await page.locator('[data-act="buy"], [data-act="lack"]').count() === 0 && await page.locator('.item.trying').count() === 0 && (await page.textContent('#toast')).includes('모자라요'), '코인이 모자란 옷은 입어 보지도 않고 모자란 코인을 알려 줌');
  ok((await S()).coins === 20 && !(await S()).owned.d_cin1 && (await S()).looks.snowwhite.dress === 'd_sky', '모자랄 때 눌러도 그대로');
  await page.click('[data-act="tab"][data-i="5"]'); await page.click('[data-id="p_wand"]');
  ok(await page.locator('[data-act="buy"]').count() === 0 && await page.locator('.item.locked').count() === 1, '1단계를 끝내기 전에는 요술봉이 잠김');
  await page.click('[data-act="tab"][data-i="0"]'); await page.click('[data-id="d_snow0"]');
  ok((await S()).looks.snowwhite.dress === 'd_snow0', '가진 옷은 누르면 바로 갈아입음');
  await page.click('[data-id="d_snow0"]');
  ok((await S()).looks.snowwhite.dress === 'd_snow0', '옷은 벗을 수 없음(꼭 하나는 입음)');

  console.log('8. 미용실과 옷장');
  await page.evaluate(() => { State.s.coins = 100; State.save(); App.show('salon'); });
  await page.click('[data-id="h_bob"]'); await page.click('[data-act="buy"]');
  await page.click('[data-act="tab"][data-i="1"]'); await page.click('[data-id="b_side"]');
  await page.click('[data-act="tab"][data-i="6"]'); await page.click('[data-id="t_star"]'); await page.click('[data-act="buy"]');
  s = await S();
  ok(s.looks.snowwhite.hair === 'h_bob' && s.looks.snowwhite.bangs === 'b_side' && s.looks.snowwhite.sticker === 't_star' && s.coins === 10, '머리 모양·앞머리·스티커 적용', JSON.stringify(s.looks.snowwhite));
  await page.evaluate(() => App.show('closet'));
  ok(await page.locator('.item').count() === 4, '옷장에는 가진 옷만 보임(처음 옷 3 + 산 옷 1)');
  await page.click('[data-act="tab"][data-i="4"]'); await page.click('[data-id="t_star"]');
  ok(!(await S()).looks.snowwhite.sticker, '장식·화장은 한 번 더 누르면 벗음');

  console.log('9. 공주 바꾸기: 차림은 공주마다 따로');
  await page.evaluate(() => App.show('pick')); await page.click('[data-k="rapunzel"]');
  s = await S();
  ok(s.princess === 'rapunzel' && s.looks.rapunzel.hair === 'h_longbraid' && s.looks.snowwhite.hair === 'h_bob', '라푼젤은 자기 머리, 백설공주 차림은 그대로');
  ok(s.owned.d_sky && s.owned.h_bob, '산 물건은 함께 씀');

  console.log('9-1. 펫 가게');
  await page.evaluate(() => { State.s.coins = 300; State.save(); App.show('home'); });
  ok(await page.locator('.room-pet').count() === 0, '펫이 없으면 홈에 펫이 안 보임');
  await page.click('[data-to="pets"]');
  ok(await scr() === 'pets' && await page.locator('.item').count() === 14, '펫 가게에 펫 14종');
  await page.click('[data-act="tab"][data-i="1"]');
  ok(await page.locator('.item').count() === 0 && (await page.textContent('#grid')).includes('먼저'), '펫이 없으면 소품 칸은 안내만');
  await page.click('[data-act="tab"][data-i="0"]'); await page.click('[data-id="pet_unicorn"]');
  ok(await page.locator('[data-act="buy"]').count() === 0 && (await page.textContent('[data-id="pet_unicorn"]')).includes('1-1 5단계'), '아기 유니콘은 1-1 5단계를 끝내야 열림');
  ok((await page.textContent('[data-id="pet_cloud"]')).includes('2-2 6단계'), '구름 몬스터는 2-2 6단계를 끝내야 열림');
  await page.click('[data-id="pet_slime"]');
  ok(!(await S()).owned.pet_slime && (await page.textContent('#r-doll')).includes('말랑 슬라임'), '누르면 먼저 구경만');
  await page.click('[data-act="buy"]');
  s = await S(); ok(s.pet === 'slime' && s.owned.pet_slime && s.coins === 180, '데려오면 코인이 줄고 함께 지냄', JSON.stringify([s.pet, s.coins]));
  await page.click('[data-act="tab"][data-i="1"]');
  ok(await page.locator('.item').count() === 25 && await page.evaluate(() => Catalog.PET_ACC.every((it, i, l) => !i || l[i - 1].price <= it.price)), '펫 소품 25가지, 싼 것부터');
  await page.click('[data-id="pa_crown"]'); await page.click('[data-act="buy"]');
  await page.click('[data-id="pa_bow"]'); await page.click('[data-act="buy"]');
  s = await S(); ok(s.petLooks.slime.head === 'pa_crown' && s.petLooks.slime.pin === 'pa_bow' && s.coins === 60, '소품을 사면 바로 씌움(자리가 다르면 함께)', JSON.stringify(s.petLooks));
  await page.click('[data-id="pa_crown"]');
  ok(!(await S()).petLooks.slime.head, '가진 소품은 한 번 더 누르면 벗음');
  await page.click('[data-act="tab"][data-i="2"]');
  ok(await page.locator('.item').count() === 4, '색깔은 지금 펫의 4가지');
  await page.click('[data-id="pc_slime_2"]'); await page.click('[data-act="buy"]');
  s = await S(); ok(s.petLooks.slime.c === 2 && s.coins === 40, '색깔은 20코인');
  await page.click('[data-id="pc_slime_0"]'); ok((await S()).petLooks.slime.c === 0, '처음 색은 그냥 고를 수 있음');
  await page.click('[data-id="pc_slime_2"]');
  await page.click('[data-act="tab"][data-i="0"]'); await page.click('[data-id="pet_puppy"]');
  ok(await page.locator('[data-id="pet_puppy"].pricey').count() === 1 && await page.locator('[data-act="buy"], [data-act="lack"]').count() === 0 && !(await page.textContent('#r-doll')).includes('강아지'), '코인이 모자란 펫은 흐리고, 눌러도 데려오기 전 보기가 안 됨');
  await page.evaluate(() => App.show('home'));
  ok(await page.locator('.room-pet').count() === 1 && (await page.innerHTML('.room-pet')).includes(await page.evaluate(() => Pets.KINDS.slime.colors[2])), '산 펫이 고른 색으로 홈에 나옴');
  await page.click('.room-pet'); ok(await page.locator('.room-pet.hop').count() === 1, '펫을 누르면 폴짝 뜀');

  console.log('9-2. 배경 가게');
  await page.evaluate(() => { State.s.coins = 300; State.save(); App.show('home'); });
  ok((await page.textContent('.tag')).includes('들판의 높은 탑'), '처음에는 공주의 원래 배경');
  await page.click('[data-to="bgs"]');
  ok(await scr() === 'bgs' && await page.locator('.item').count() === 11 && await page.locator('[data-id="bg_home"].wearing').count() === 1, '배경 11가지(원래 배경 포함), 지금은 원래 배경');
  await page.click('[data-id="bg_ballroom"]');
  ok(await page.locator('[data-id="bg_ballroom"].pricey').count() === 1 && await page.locator('[data-act="buy"]').count() === 0, '코인이 모자란 배경은 흐리고 미리 보기도 안 됨');
  await page.click('[data-id="bg_bedroom"]');
  ok(await page.locator('[data-act="buy"]').count() === 1 && !(await S()).owned.bg_bedroom && (await S()).bg === null, '누르면 먼저 깔아 보기만');
  await page.click('[data-act="buy"]'); s = await S();
  ok(s.bg === 'bg_bedroom' && s.owned.bg_bedroom && s.coins === 50, '사면 코인이 줄고 바로 홈 배경이 됨', JSON.stringify([s.bg, s.coins]));
  await page.click('[data-id="bg_home"]'); ok((await S()).bg === null, '원래 배경은 언제든 고를 수 있음');
  await page.click('[data-id="bg_bedroom"]'); ok((await S()).bg === 'bg_bedroom', '산 배경은 다시 누르면 바로 깔림');
  await page.evaluate(() => App.show('home'));
  ok((await page.textContent('.tag')).includes('공주의 방') && await page.locator('.room-pet').count() === 1, '홈이 산 배경으로 바뀌고 펫도 그대로');
  await page.evaluate(() => { State.s.princess = 'cinderella'; App.show('home'); });
  ok((await page.textContent('.tag')).includes('공주의 방'), '공주를 바꿔도 배경은 그대로');
  await page.evaluate(() => { State.s.princess = 'rapunzel'; State.save(); App.show('home'); });

  console.log('10. 껐다 켜도 그대로');
  await page.reload(); await page.evaluate(() => document.fonts.ready);
  const s2 = await S();
  ok(await scr() === 'home' && s2.princess === 'rapunzel' && s2.coins === s.coins && s2.stages.u1a2.stars === 3 && s2.owned.h_bob && s2.pet === 'slime' && s2.petLooks.slime.c === 2 && s2.bg === 'bg_bedroom', '코인·별·산 물건·공주·펫·배경이 저장됨');

  console.log('11. 단계 잠금 해제와 부모님 설정');
  await page.evaluate(() => { Quiz.delay = 30; Problems.UNITS[0].acts.forEach(a => State.setStars(a.id, 1)); App.show('shop'); });
  await page.click('[data-act="tab"][data-i="5"]');
  ok(await page.locator('.item.locked').count() === 0, '1단계를 모두 끝내면 요술봉이 열림');
  await page.evaluate(() => App.show('map'));
  ok((await page.textContent('.ubtn.on')).includes('여러 가지 모양'), '지도는 다음에 할 단계를 보여 줌');
  ok(await page.locator('[data-id="u2a1"]:not(.locked)').count() === 1 && await page.locator('.node.locked').count() === 7, '1단계를 끝내면 2단계 첫 활동만 새로 열림');
  await page.click('.ubtn[data-i="0"]');
  ok(await page.locator('.node.locked').count() === 0 && await page.locator('[data-id="u1a5"]').count() === 1, '단계를 누르면 그 단계의 활동이 보임');
  await page.evaluate(() => App.show('home')); await page.click('[data-act="parent"]');
  const q = await page.textContent('.m-text'); const m = q.match(/(\d) × (\d)/); const ans = String(m[1] * m[2]);
  await page.click('.keys [data-d="1"]'); await page.click('.keys [data-d="1"]');
  ok((await page.textContent('#gate-val')) === '11', '누른 두 자리 수가 칸에 그대로 보임');
  await page.click('[data-act="ok"]');
  ok(await page.locator('.set-row').count() === 0 && (await page.textContent('#gate-note')).includes('달라요') && (await page.textContent('#gate-val')) === '', '곱셈 답이 틀리면 설정이 열리지 않고 틀렸다고 알려 줌');
  await page.click(`.keys [data-d="${ans[0]}"]`); await page.click('.keys [data-d="1"]'); await page.click('[data-act="del"]'); await page.click(`.keys [data-d="${ans[1]}"]`);
  ok((await page.textContent('#gate-val')) === ans && await page.locator('.set-row').count() === 0, '지우기로 고칠 수 있고, 확인을 누르기 전에는 열리지 않음');
  await page.click('[data-act="ok"]');
  ok(await page.locator('.set-row').count() === 7, '곱셈 답을 맞히면 부모님 설정이 열림');
  const c0 = (await S()).coins; await page.click('[data-act="gift"]');
  ok((await S()).coins === c0 + 50, '칭찬 코인 +50');
  await page.click('[data-act="open"]'); await page.click('[data-act="x"]'); await page.click('[data-to="map"]');
  ok(await page.locator('.node.locked').count() === 0, '모든 단계 열어 두기');

  console.log('12. 모든 활동을 끝까지');
  const ids = await page.evaluate(() => Problems.ALL.map(x => x.act.id));
  for (const id of ids) { await page.evaluate(i => Quiz.start(i), id); await playRound(); if (await scr() !== 'result') { ok(false, id + ' 판이 끝나지 않음'); break; } }
  ok(Object.keys((await S()).stages).length === ids.length && ids.length % 8 === 0, ids.length + '개 활동 모두 기록됨');
  ok(ids.length === 184 && await page.evaluate(() => Problems.SEMS.map(x => x.units.length).join()) === '5,6,6,6' && await page.evaluate(() => Problems.UNITS.every(u => u.acts.length === 8)), '네 학기 23단계, 단계마다 활동 8개');

  console.log('12-1. 문제 생성기를 활동마다 200판씩 만들어 정답 점검');
  const bad = await page.evaluate(() => {
    const out = [], num = s => (s.match(/\d+/g) || []).map(Number);
    const calc = e => (/^[\d+\-*() ]+$/.test(e) ? Function('return ' + e)() : NaN);
    for (const { act } of Problems.ALL) for (let r = 0; r < 200; r++) Problems.makeRound(act).forEach((p, i) => {
      const where = act.id + '#' + i + ' "' + p.say + '" → ' + p.answer, n = num(p.say), fail = why => out.length < 12 && out.push(where + ' : ' + why);
      if (/undefined|NaN|null/.test(p.say + (p.visual || '') + (p.hint || ''))) fail('글에 빈 값');
      if (p.eq) { const [l, rr] = p.eq.split('='); if (rr != null ? calc(l) !== calc(rr) : calc(l) !== p.answer) fail('식과 답이 다름: ' + p.eq); }
      if (p.say.length > 62) fail('글이 너무 김');
      if (p.kind === 'pad' && String(p.answer).length > (p.digits || 2)) fail('자릿수 모자람');
      if (p.kind === 'choice') {
        const vals = p.options.map(o => o.value);
        if (p.options.some(o => !(o.html || o.label))) fail('빈 보기');
        if (new Set(vals).size !== vals.length) fail('보기가 겹침');
        if (vals.filter(v => v === p.answer).length !== 1) fail('정답 보기가 하나가 아님');
        if (p.options.length < 2) fail('보기 부족');
      } else if (p.kind === 'collect') { if (!(p.answer >= 1 && p.answer < p.total && p.total <= 10)) fail('담기 개수'); }
      else if (!(Number.isInteger(p.answer) && p.answer >= 0 && p.answer <= 9999)) fail('수 쓰기 범위');
      const A = p.answer;
      if (act.id === 'u1a1' && (p.visual.match(/<svg/g) || []).length !== A) fail('그림 개수와 답이 다름');
      if (act.id === 'u1a2' && n[0] !== A) fail('담을 수');
      if (act.id === 'u1a4' && /1 큰 수/.test(p.say) && n[0] + 1 !== A) fail('1 큰 수');
      if (act.id === 'u1a4' && /1 작은 수/.test(p.say) && n[0] - 1 !== A) fail('1 작은 수');
      if (act.id === 'u1a4' && /더 큰 수/.test(p.say) && A !== Math.max(...p.options.map(o => o.value))) fail('더 큰 수');
      if (act.id === 'u1a4' && /더 작은 수/.test(p.say) && A !== Math.min(...p.options.map(o => o.value))) fail('더 작은 수');
      const O = MathArt.OBJECTS, SH = MathArt.SHAPES, clsOf = v => (O[v] ? O[v].cls : v), shapeIn = s => Object.keys(SH).find(k => s.includes(SH[k].name));
      if (act.id === 'u2a1' || (act.id === 'u2a2' && /어떤 모양일까요\?$/.test(p.say) && !/모았어요/.test(p.say))) { const name = p.say.split(/[과와은는] /)[0], key = Object.keys(O).find(k => O[k].name === name); if (!key) fail('물건 이름'); else if (clsOf(A) !== O[key].cls) fail('모양 종류'); }
      if (act.id === 'u2a2' && /인 물건을/.test(p.say) && (clsOf(A) !== shapeIn(p.say) || new Set(p.options.map(o => clsOf(o.value))).size !== 3)) fail('모양인 물건');
      if (act.id === 'u2a2' && /다른 하나/.test(p.say)) { const cs = p.options.map(o => clsOf(o.value)); if (p.options.length !== 4 || cs.filter(c => c === clsOf(A)).length !== 1 || new Set(cs).size !== 2) fail('다른 하나'); }
      if (act.id === 'u2a2' && /모았어요/.test(p.say)) { const names = Object.keys(O).filter(k => O[k].cls === A).length; if ((p.visual.match(/<svg/g) || []).length !== 3 || !names) fail('모은 모양'); }
      if (act.id === 'u2a2' && p.src.g !== clsOf(A)) fail('모양 나누기 유형 표시');
      if (act.id === 'u2a3') {
        const TRUE = { box: ['잘 쌓을 수 있어요', '뾰족한 부분이 있어요'], cyl: ['눕히면 굴러가요', '세우면 쌓을 수 있어요'], ball: ['어느 쪽으로 굴려도 잘 굴러가요', '뾰족한 부분이 없어요'] };
        const WANT = [[/어느 쪽으로 굴려도/, 'ball'], [/올려놓기 어려운|쌓기 어려운|둥근 부분만/, 'ball'], [/굴러가지 않는|뾰족한 부분이 있는|평평한 부분만|둥근 부분이 없는|어느 쪽으로 놓아도/, 'box'], [/세우면 쌓을 수 있고|모두 있는|한쪽 방향으로만/, 'cyl']];
        if (/맞을까요/.test(p.say)) { const c = shapeIn(p.say), t = TRUE[c].some(x => p.say.includes(x)); if (A !== t || p.src.g !== c || p.options.length !== 2) fail('○× 답'); }
        else { const w = WANT.find(x => x[0].test(p.say)); if (!w) fail('모르는 질문'); else if (clsOf(A) !== w[1] || p.src.g !== w[1]) fail('성질과 모양'); if (new Set(p.options.map(o => clsOf(o.value))).size !== 3) fail('보기 모양 3가지'); }
      }
      if (act.id === 'u3a1' && n[0] + n[1] !== A) fail('모으기');
      if (act.id === 'u3a2' && n[0] - n[1] !== A) fail('가르기');
      if (act.id === 'u3a3' && (n[0] + n[1] !== A || A > 9)) fail('덧셈');
      if (act.id === 'u3a4' && (n[0] - n[1] !== A || A < 0)) fail('뺄셈');
      if (act.id === 'u5a1' && /가를/.test(p.say) && 10 - n[1] !== A) fail('10 가르기');
      if (act.id === 'u5a1' && /모두 몇/.test(p.say) && (p.visual.match(/<circle/g) || []).length / 2 !== A) fail('십몇 그림');
      if (act.id === 'u5a2' && /모두 몇/.test(p.say) && ((n[1] || 0) * 10 + (n[2] || 0) !== A || A > 50)) fail('묶음과 낱개');
      if (act.id === 'u5a2' && /묶음 몇 개/.test(p.say) && (A * 10 + n[2] !== n[0])) fail('묶음 수');
      if (act.id === 'u5a3' && /1 큰 수/.test(p.say) && n[0] + 1 !== A) fail('1 큰 수(50)');
      if (act.id === 'u5a3' && /1 작은 수/.test(p.say) && n[0] - 1 !== A) fail('1 작은 수(50)');
      if (act.id === 'u5a3' && /사이/.test(p.say) && (n[0] + 1 !== A || n[1] - 1 !== A)) fail('사이의 수');
      if (act.id === 'u5a3' && A > 50) fail('50 넘음');
      if (/^u4a[12467]$|^u5a4$/.test(act.id)) { const vals = p.options.map(o => o.value), want = /(더|가장) (긴|높은|큰|넓은|많이)/.test(p.say) ? Math.max(...vals) : Math.min(...vals); if (act.id !== 'u4a3' && A !== want) fail('비교 답'); }
    });
    return out;
  });
  ok(bad.length === 0, `문제 ${ids.length * 1000}개: 글·보기·정답이 모두 맞음`, '\n    ' + bad.join('\n    '));

  console.log('12-2. 틀린 문제 다시 풀기');
  const R = async () => (await S()).review;
  await page.evaluate(() => { State.s.review = []; State.save(); App.show('map'); });
  ok(await page.locator('.btn.again.none').count() === 1, '틀린 문제가 없으면 단추가 흐림');
  await page.click('[data-act="review"]');
  ok(await scr() === 'map', '다시 풀 문제가 없으면 시작되지 않음');
  await page.evaluate(() => Quiz.start('u3a4')); await playRound([0, 1, 0, 2, 0]);
  let rv = await R();
  ok(rv.length === 2 && rv.every(e => e.a === 'u3a4' && e.n === 2) && rv[0].i === 1 && rv[1].i === 3, '처음에 틀린 문제 2개가 목록에 담김(여러 번 틀려도 한 번만)', JSON.stringify(rv));
  ok((await page.textContent('.btn.again')).includes('2'), '결과 화면에 다시 풀기 단추와 개수');
  await page.evaluate(() => Quiz.start('u2a2')); await playRound([1]);
  rv = await R();
  ok(rv.length === 3 && ['box', 'cyl', 'ball'].includes(rv[2].g), '모양 문제는 어떤 모양이었는지도 기억', JSON.stringify(rv[2]));
  const cls = rv[2].g, c1 = (await S()).coins;
  await page.evaluate(() => App.show('map')); await page.click('[data-act="review"]');
  let qz = await page.evaluate(() => ({ review: __quiz.review, act: __quiz.act, src: __quiz.problem.src, title: document.querySelector('#q-title').textContent, len: document.querySelectorAll('#q-prog i').length }));
  ok(qz.review && qz.act === 'u3a4' && qz.src.i === 1 && qz.len === 5 && qz.title.includes('다시 풀기') && qz.title.includes('뺄셈'), '오래된 것부터, 유형 3개면 5문제', JSON.stringify(qz));
  const seenSrc = [];
  for (let i = 0; i < 5; i++) { seenSrc.push(await page.evaluate(() => { const p = __quiz.problem; return p.src.a + '#' + p.src.i + (p.src.a === 'u2a2' ? ':' + p.answer : ''); })); await answer(i === 2 ? false : true); await page.waitForTimeout(60); if (i === 2) { await answer(true); await page.waitForTimeout(90); } else await page.waitForTimeout(40); }
  ok(seenSrc.join(' ') === `u3a4#1 u3a4#3 u2a2#0:${cls} u3a4#1 u3a4#3`, '틀렸던 유형과 같은 유형의 새 문제가 나옴', seenSrc.join(' '));
  rv = await R(); s = await S();
  ok(await scr() === 'result' && rv.length === 1 && rv[0].a === 'u2a2' && rv[0].n === 2, '두 번 한 번에 맞힌 유형은 빠지고, 또 틀린 유형은 남음', JSON.stringify(rv));
  ok(s.coins === c1 + 3 * 4 + 1 + 5, '복습도 코인: 3×4 + 1 + 보너스 5', 'coins=' + (s.coins - c1));
  ok((await page.textContent('.res-sub')).includes('잘 아는 문제 2개') && Object.keys(s.stages).length === ids.length, '복습 결과 화면, 별 기록은 그대로');
  await page.click('[data-act="review"]');
  qz = await page.evaluate(() => document.querySelectorAll('#q-prog i').length);
  ok(qz === 3, '유형이 1개면 3문제');
  for (let i = 0; i < 3; i++) { await answer(true); await page.waitForTimeout(90); }
  ok((await R()).length === 0 && (await page.textContent('.res-main h1')).includes('모두 익혔어요') && await page.locator('.btn.again').count() === 0, '모두 익히면 목록이 비고 축하');
  await page.evaluate(() => { State.s.review = [{ a: 'u1a1', i: 0, g: '', n: 2 }, { a: 'zz', i: 0, g: '', n: 2 }]; State.save(); });
  await page.reload(); await page.evaluate(() => document.fonts.ready); await fast();
  ok((await R()).length === 2, '다시 풀 목록도 저장됨');
  ok(await page.evaluate(() => Problems.makeReview(State.s.review).length) === 3, '모르는 활동이 섞여 있어도 문제없음');
  const tagBad = await page.evaluate(() => {
    const out = [], O = MathArt.OBJECTS;
    for (const a of ['u2a1', 'u2a2', 'u2a3']) for (const g of ['box', 'cyl', 'ball']) for (let r = 0; r < 200; r++) Problems.makeReview([{ a, i: r % 5, g, n: 2 }]).forEach(p => {
      const cls = O[p.answer] ? O[p.answer].cls : typeof p.answer === 'string' ? p.answer : g, about = typeof p.answer === 'boolean' ? p.say.includes(MathArt.SHAPES[g].name) : true;
      if (cls !== g || !about || p.src.g !== g || p.options.filter(o => o.value === p.answer).length !== 1) out.push(a + ' ' + g + ' → ' + p.say);
    });
    return out.slice(0, 5);
  });
  ok(tagBad.length === 0, '모양 복습 문제 5,400개: 같은 모양으로 다시 나옴', tagBad.join(' | '));

  console.log('12-3. 모양 문제 가짓수');
  const kinds = await page.evaluate(() => ['u2a2', 'u2a3'].map(id => { const act = Problems.find(id).act, says = new Set(), all = new Set(); for (let r = 0; r < 3000; r++) Problems.makeRound(act).forEach(p => { says.add(p.say); all.add(p.say + '|' + p.options.map(o => o.value).join(',') + '|' + p.answer); }); return [says.size, all.size, new Set(Problems.makeRound(act).map(p => p.say)).size]; }));
  ok(Object.keys(await page.evaluate(() => MathArt.OBJECTS)).length === 24, '물건 24가지');
  ok(kinds[0][0] >= 29 && kinds[0][1] > 500, '모양 나누기: 질문 글 29가지 이상, 보기까지 치면 500가지 넘음', JSON.stringify(kinds[0]));
  ok(kinds[1][0] === 30 && kinds[1][1] > 500, '굴리고 쌓아요: 질문 글 30가지', JSON.stringify(kinds[1]));
  ok(kinds[0][2] === 5 && kinds[1][2] === 5, '한 판 안에서 같은 질문이 되풀이되지 않음');

  console.log('12-4. 부모님 비밀번호');
  const openGate = async () => { await page.evaluate(() => App.show('home')); await page.click('[data-act="parent"]'); };
  const solveMul = async () => { const mm = (await page.textContent('.m-text')).match(/(\d+) × (\d+)/); for (const d of String(mm[1] * mm[2])) await page.click(`.keys [data-d="${d}"]`); await page.click('[data-act="ok"]'); };
  const typePin = async pin => { for (const d of pin) await page.click(`.keys [data-d="${d}"]`); await page.waitForTimeout(260); };
  await openGate(); await solveMul();
  await page.click('[data-act="pin"]'); await typePin('1234'); await typePin('1235');
  ok((await S()).pin === '' && (await page.textContent('#pin-note')).includes('달라요'), '두 번 누른 번호가 다르면 정해지지 않음');
  await typePin('2580'); await typePin('2580');
  ok((await S()).pin === '2580' && await page.locator('.set-row').count() === 7 && (await page.textContent('#set-pin-row')).includes('바꾸기'), '같은 번호를 두 번 누르면 비밀번호가 정해짐');
  await page.click('[data-act="x"]'); await page.click('[data-act="parent"]');
  ok(await page.locator('.pin').count() === 1 && await page.locator('.m-text').count() === 0, '비밀번호를 정하면 곱셈 대신 비밀번호를 물음');
  await typePin('1111');
  ok(await page.locator('.set-row').count() === 0 && (await page.textContent('#pin-note')).includes('달라요'), '틀린 비밀번호로는 열리지 않음');
  await typePin('2580');
  ok(await page.locator('.set-row').count() === 7, '맞는 비밀번호로 열림');
  await page.click('[data-act="x"]'); await page.reload(); await page.evaluate(() => document.fonts.ready); await fast();
  await page.click('[data-act="parent"]'); await page.click('[data-act="forgot"]');
  const hard = (await page.textContent('.m-text')).match(/(\d+) × (\d+)/);
  ok(+hard[1] >= 12 && +hard[2] >= 12, '비밀번호를 잊었을 때는 두 자리 곱셈', hard[0]);
  await solveMul();
  ok(await page.locator('.set-row').count() === 7, '두 자리 곱셈을 맞히면 열림');
  await page.click('[data-act="pin0"]');
  ok((await S()).pin === '' && (await page.textContent('#set-pin-row')).includes('정하기'), '비밀번호 없애기');
  await page.click('[data-act="pin"]'); await typePin('0909'); await typePin('0909'); await page.click('[data-act="x"]');

  console.log('12-5. 하루 사용 시간');
  const openPanel = async () => { await page.click('[data-act="parent"]'); await typePin('0909'); };
  await page.evaluate(() => { State.s.daily.used = 0; State.s.daily.extra = 0; State.save(); App.show('home'); });
  ok(await page.locator('#timeleft').count() === 0 && await page.evaluate(() => State.timeLeft()) === Infinity, '제한이 없으면 남은 시간 표시 없음');
  await page.evaluate(() => Limit.tick(600));
  s = await S(); ok(await scr() === 'home' && s.daily.used >= 600 && s.daily.used < 610, '제한이 없어도 쓴 시간은 셈', 'used=' + s.daily.used);
  await openPanel();
  ok(await page.locator('#set-extra-row').count() === 0 && (await page.textContent('#set-limit')) === '제한 없음', '제한이 없을 때는 더 주기 줄이 없음');
  for (let i = 0; i < 4; i++) await page.click('[data-act="lim+"]');
  ok((await S()).limit === 20 && (await page.textContent('#set-limit')) === '20분' && (await page.textContent('#set-limit-row')).includes('남은 시간 10분'), '+를 네 번 누르면 20분, 남은 시간 10분', JSON.stringify((await S()).limit));
  await page.click('[data-act="x"]');
  ok((await page.textContent('#timeleft')) === '남은 시간 10분', '홈에 남은 시간 표시');
  await page.evaluate(() => Limit.tick(545)); await page.waitForTimeout(50);
  ok(await scr() === 'home' && (await page.textContent('#toast')).includes('1분') && (await page.textContent('#timeleft')) === '남은 시간 1분', '1분 남으면 알려 줌');
  await page.click('[data-to="map"]'); await page.locator('.node').first().click();
  ok(await scr() === 'quiz', '시간이 남아 있으면 문제를 풀 수 있음');
  await page.evaluate(() => Limit.tick(120));
  ok(await scr() === 'quiz', '풀던 판은 시간이 끝나도 쫓겨나지 않음');
  await playRound();
  ok(await scr() === 'result', '풀던 판의 결과까지는 보임');
  await page.click('[data-act="again"]');
  ok(await scr() === 'timeup', '시간이 끝나면 새 판을 시작할 수 없음');
  for (const to of ['home', 'map', 'shop', 'salon', 'closet', 'pick']) { await page.evaluate(t => App.show(t), to); if (await scr() !== 'timeup') ok(false, to + ' 화면이 막히지 않음'); }
  await page.evaluate(() => { Quiz.start('u1a1'); }); ok(await scr() === 'timeup', '홈·지도·옷가게·미용실·옷장·문제 모두 막힘');
  const usedAt = (await S()).daily.used; await page.evaluate(() => Limit.tick(30));
  ok((await S()).daily.used === usedAt, '끝난 화면에서는 시간을 더 세지 않음');
  await page.reload(); await page.evaluate(() => document.fonts.ready); await fast();
  ok(await scr() === 'timeup', '껐다 켜도 막혀 있음');
  await openPanel();
  ok(await page.locator('#set-extra-row').count() === 1, '부모님 설정에 오늘만 시간 더 주기');
  await page.click('[data-act="extra"][data-m="10"]');
  ok((await S()).daily.extra === 10 && (await page.textContent('#set-extra-row')).includes('10분'), '+10분');
  await page.click('[data-act="x"]');
  ok(await scr() === 'home', '시간을 더 받으면 다시 놀 수 있음');
  await page.evaluate(() => App.show('shop')); await page.evaluate(() => Limit.tick(3600)); await page.waitForTimeout(50);
  ok(await scr() === 'timeup', '옷가게에 있다가 시간이 끝나면 끝난 화면으로');
  await page.evaluate(() => { const d = new Date(Date.now() - 864e5); State.s.daily.date = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); Limit.tick(1); });
  s = await S();
  ok(await scr() === 'home' && s.daily.used <= 1 && s.daily.extra === 0 && s.limit === 20, '날이 바뀌면 시간이 새로 시작되고 더 준 시간은 사라짐', JSON.stringify(s.daily));
  await page.evaluate(() => { State.s.daily.used = 300; State.save(); });

  console.log('12-6. 시작 단계');
  await page.evaluate(() => { State.s.openAll = false; State.s.stages = {}; State.save(); App.show('home'); });
  await openPanel();
  ok((await page.textContent('#set-start')).includes('처음부터'), '처음에는 시작 단계가 정해져 있지 않음');
  await page.click('[data-act="start"]');
  ok(await page.locator('.sp-btn').count() === 23, '네 학기 23단계 가운데 고름');
  await page.click('[data-act="pick"][data-g="8"]');
  ok((await S()).start === 8 && (await page.textContent('#set-start')).includes('1-2 4단계'), '1-2 4단계를 고르면 저장됨');
  await page.click('[data-act="x"]'); await page.click('[data-to="map"]');
  ok((await page.textContent('.sem.on')).includes('1학년 2학기') && (await page.textContent('.ubtn.on')).includes('덧셈과 뺄셈 (2)') && await page.locator('.node.locked').count() === 0, '지도는 시작 단계를 보여 주고, 그 단계의 활동 8개가 모두 열림');
  const lockedIn = async (si, ui) => { await page.click(`.sem[data-i="${si}"]`); await page.click(`.ubtn[data-i="${ui}"]`); return page.locator('.node.locked').count(); };
  ok(await lockedIn(0, 4) === 0 && await lockedIn(1, 0) === 0, '그 앞의 단계(1-1 전부, 1-2 1~3단계)도 모두 열림');
  ok(await lockedIn(1, 4) === 8, '다음 단계는 시작 단계를 끝내야 열림');
  ok(await lockedIn(2, 0) === 7, '뒤 학기는 첫 활동만 열림');
  await page.evaluate(() => Quiz.start('b4a8')); await playRound();
  await page.evaluate(() => App.show('map'));
  ok(await lockedIn(1, 4) === 7, '시작 단계의 마지막 활동을 하면 다음 단계 첫 활동이 열림');
  await page.evaluate(() => App.show('pets'));
  ok(await page.locator('[data-id="pet_unicorn"].locked').count() === 0 && await page.locator('[data-id="pet_dragon"].locked').count() === 1, '시작 단계 앞의 상(아기 유니콘)은 열리고, 뒤의 상(아기 용)은 잠김');

  console.log('13. 처음부터 다시');
  await page.evaluate(() => App.show('home')); await page.click('[data-act="parent"]');
  await typePin('0909');
  await page.click('[data-act="reset"]'); await page.click('[data-act="m-yes"]');
  s = await S();
  ok(await scr() === 'pick' && s.coins === 30 && !s.princess && !Object.keys(s.owned).length && s.review.length === 0 && !s.pet && !Object.keys(s.petLooks).length && !s.bg, '모두 지우면 처음 상태(펫·배경도)');
  ok(s.pin === '0909' && s.limit === 20 && s.start === 8 && s.daily.used >= 300, '비밀번호·사용 시간·시작 단계와 오늘 쓴 시간은 남음', JSON.stringify([s.pin, s.limit, s.start, s.daily]));

  ok(errs.length === 0, '콘솔 오류 없음', errs.join(' | '));
  console.log(fails ? `\n실패 ${fails}건` : '\n모두 통과');
  await browser.close(); process.exit(fails ? 1 : 0);
})();
