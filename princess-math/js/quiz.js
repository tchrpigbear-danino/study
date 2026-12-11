/* 문제 풀기 화면과 결과 화면 */
(function (root) {
  const A = root.App, St = root.State, Pr = root.Problems, M = root.MathArt, Sfx = root.Sfx, $ = A.$;
  const PRAISE = ['딩동댕! 정답이에요', '우아, 잘했어요!', '맞았어요! 멋져요', '척척 잘하네요!', '바로 그거예요!'];
  let Q = null, DELAY = 1150; // 지금 하는 판, 정답 뒤 다음 문제까지 쉬는 시간

  const REVIEW_BONUS = 5;
  const begin = (list, more) => { Q = Object.assign({ list, i: 0, first: [], earned: 0, daily: false, tries: 0, lock: false, basket: [], pad: '' }, more); A.show('quiz'); };
  function start(actId) { const info = Pr.find(actId); begin(Pr.makeRound(info.act), { id: actId }); }
  // 틀렸던 유형과 비슷한 문제로 한 판
  function startReview() {
    const list = Pr.makeReview(St.s.review);
    if (!list.length) { Sfx.play('tap'); A.toast('다시 풀 문제가 없어요. 참 잘하고 있어요!'); return; }
    Sfx.play('tap'); begin(list, { review: true, cleared: 0 });
  }
  const prog = () => `<div class="q-prog">${Q.list.map((_, j) => `<i class="${j < Q.i ? (Q.first[j] ? 'done' : 'half') : j === Q.i ? 'now' : ''}">${A.ICON.star(40, j < Q.i)}</i>`).join('')}</div>`;

  function body(p) {
    const msg = `<div class="q-msg" id="q-msg"></div>`;
    if (p.kind === 'collect') {
      const items = Array.from({ length: p.total }, (_, j) => `<button class="citem" data-act="citem" data-j="${j}">${M.icon(p.icon, 84)}</button>`).join('');
      return `<div class="collect"><div class="shelf" id="c-src">${items}</div><div class="c-arrow">${A.ICON.back(60)}</div>` +
        `<div class="basketwrap"><div class="basket" id="c-dst"></div><div class="c-count" id="c-count"></div><span class="c-label">바구니</span></div></div>${msg}` +
        `<div class="opts"><button class="btn big pink" data-act="check">다 담았어요!</button></div>`;
    }
    if (p.kind === 'pad') {
      return `<div class="q-visual">${p.visual || ''}</div>${msg}<div class="padrow"><div class="padbox${(p.digits || 2) > 2 ? ' wide' : ''}" id="pad-val"></div><button class="btn ghost" data-act="pad-del">지우기</button><button class="btn pink" data-act="pad-ok">확인</button></div>` +
        `<div class="opts pad10">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<button class="opt" data-act="pad" data-d="${d}">${d}</button>`).join('')}</div>`;
    }
    const lay = p.layout || 'nums';
    const ends = lay === 'line' ? ['<span class="end">왼쪽</span>', '<span class="end">오른쪽</span>'] : ['', ''];
    return (p.visual ? `<div class="q-visual">${p.visual}</div>` : '') + msg +
      `<div class="opts ${lay}">${ends[0]}${p.options.map((o, j) => `<button class="opt" data-act="opt" data-j="${j}">${o.html || o.label}</button>`).join('')}${ends[1]}</div>`;
  }
  function renderProblem() {
    const p = Q.list[Q.i]; Q.tries = 0; Q.lock = false; Q.basket = []; Q.pad = '';
    const info = Pr.find(p.src.a);
    $('#q-title').innerHTML = (Q.review ? `<b style="background:#e8456b">다시 풀기</b>` : `<b style="background:${info.unit.color}">${info.ui + 1}단계</b>`) + info.act.name;
    $('#q-say').textContent = p.say; $('#q-say').parentNode.classList.toggle('long', p.say.length > 31); $('#q-prog').innerHTML = prog();
    const b = $('#q-body'); b.className = 'q-body kind-' + p.kind + ' lay-' + (p.layout || 'nums'); b.innerHTML = body(p);
    root.__quiz = { problem: p, index: Q.i, act: p.src.a, review: !!Q.review }; // 점검용
  }
  const say = (t, cls) => { const m = $('#q-msg'); m.textContent = t; m.className = 'q-msg ' + cls; };

  function right(el) {
    Q.lock = true; const first = Q.tries === 0, gain = first ? 3 : 1;
    Q.first[Q.i] = first; Q.earned += gain; St.addCoins(gain); if (St.countSolved()) Q.daily = true;
    if (Q.review && first && St.mastered(Q.list[Q.i].src)) Q.cleared++;
    A.setCoins(); Sfx.play('good'); say(`${PRAISE[Math.floor(Math.random() * PRAISE.length)]}  +${gain}`, 'good');
    if (el) el.classList.add('right');
    setTimeout(() => { Q.i++; if (Q.i >= Q.list.length) finish(); else renderProblem(); }, DELAY);
  }
  function wrong(el) {
    const p = Q.list[Q.i]; Q.tries++; Sfx.play('bad');
    if (el) { el.classList.add('wrong'); if (p.kind === 'choice') el.disabled = true; setTimeout(() => el.classList.remove('wrong'), 500); }
    if (Q.tries === 1) { St.missed(p.src); say('괜찮아요, 다시 한번 해 볼까요?', 'bad'); return; }
    say(p.hint || '천천히 다시 생각해 봐요.', 'hint');
    if (p.kind === 'choice') { const j = p.options.findIndex(o => o.value === p.answer); const t = document.querySelector(`.opt[data-j="${j}"]`); if (t) t.classList.add('glow'); }
    if (p.kind === 'collect') showCount();
    if (p.kind === 'pad' && Q.tries >= 3) say(`정답은 ${p.answer}예요. ${p.answer}${p.answer % 10 === 0 || [1, 3, 6, 7, 8].includes(p.answer % 10) ? '을' : '를'} 눌러 봐요.`, 'hint');
  }
  function showCount() { const c = $('#c-count'); if (c && Q.tries >= 2) { c.textContent = Q.basket.length; c.classList.add('on'); } }
  function finish() {
    const n = Q.first.filter(Boolean).length;
    if (Q.review) { St.addCoins(REVIEW_BONUS); A.show('result', { review: true, total: Q.list.length, cleared: Q.cleared, earned: Q.earned, bonus: REVIEW_BONUS, daily: Q.daily, n }); return; }
    const stars = n >= Q.list.length ? 3 : n >= 3 ? 2 : 1, bonus = stars * 3;
    St.setStars(Q.id, stars); St.addCoins(bonus);
    A.show('result', { id: Q.id, stars, earned: Q.earned, bonus, daily: Q.daily, n });
  }

  A.screens.quiz = {
    render() {
      const key = St.s.princess;
      return `<div class="q-top"><button class="rbtn" data-act="quit" aria-label="그만하기">${A.ICON.close(40)}</button>` +
        `<div class="q-title" id="q-title"></div><div id="q-prog"></div>${A.coinBox()}</div>` +
        `<div class="q-prompt"><div class="avatar">${A.doll(key, null, { viewBox: '62 34 176 176', shadow: false })}</div><div class="bubble"><span id="q-say"></span></div>` +
        (Sfx.canSpeak() ? `<button class="rbtn" data-act="speak" aria-label="읽어 주기">${A.ICON.speaker(40)}</button>` : '') + `</div><div id="q-body"></div>`;
    },
    after: renderProblem,
    on: {
      quit: () => A.confirmBox('그만하고 지도로 돌아갈까요?', '네, 그만할래요', () => A.show('map')),
      speak: () => Sfx.speak(Q.list[Q.i].say),
      opt(el) { if (Q.lock) return; const p = Q.list[Q.i]; (p.options[+el.dataset.j].value === p.answer ? right : wrong)(el); },
      citem(el) {
        if (Q.lock) return; const j = +el.dataset.j, k = Q.basket.indexOf(j);
        if (k >= 0) { Q.basket.splice(k, 1); $('#c-src').appendChild(el); } else { Q.basket.push(j); $('#c-dst').appendChild(el); }
        Sfx.play('pop'); showCount();
      },
      check(el) { if (Q.lock) return; (Q.basket.length === Q.list[Q.i].answer ? right : wrong)(el); },
      pad(el) { if (Q.lock || Q.pad.length >= (Q.list[Q.i].digits || 2)) return; Q.pad = (Q.pad === '0' ? '' : Q.pad) + el.dataset.d; $('#pad-val').textContent = Q.pad; Sfx.play('tap'); },
      'pad-del': () => { if (Q.lock) return; Q.pad = Q.pad.slice(0, -1); $('#pad-val').textContent = Q.pad; },
      'pad-ok'() { if (Q.lock) return; if (!Q.pad) { say('수를 눌러서 답을 써요.', 'hint'); return; } const box = $('#pad-val'); if (+Q.pad === Q.list[Q.i].answer) right(box); else { wrong(box); Q.pad = ''; setTimeout(() => { if (!Q.lock) box.textContent = ''; }, 500); } },
    },
  };

  A.screens.result = {
    render(r) {
      const key = St.s.princess, left = St.s.review.length;
      const again = left ? `<button class="btn big again" data-act="review">틀린 문제 다시 풀기<i>${left}</i></button>` : '';
      if (r.review) {
        return `<div class="res-card"><div class="res-doll">${A.doll(key, null, { base: true })}</div><div class="res-main">` +
          `<h1>${left ? '다시 풀기 끝!' : '틀린 문제를 모두 익혔어요!'}</h1><div class="res-badge">${A.ICON.check(120)}</div>` +
          `<div class="res-sub">${r.total}문제 가운데 한 번에 맞힌 문제 ${r.n}개${r.cleared ? ` · 이제 잘 아는 문제 ${r.cleared}개` : ''}</div>` +
          `<div class="res-coins"><span>문제 풀기 ${A.coin(30)} +${r.earned}</span><span>다시 풀기 보너스 ${A.coin(30)} +${r.bonus}</span>${r.daily ? `<span class="hot">오늘의 약속 달성! ${A.coin(30)} +${St.DAILY_BONUS}</span>` : ''}</div>` +
          `<div class="res-total">지금 내 코인 ${A.coin(40)} <b>${St.s.coins}</b></div>` +
          `<div class="m-row">${again}<button class="btn big${left ? ' ghost' : ' pink'}" data-act="go" data-to="map">지도</button><button class="btn big ghost" data-act="go" data-to="shop">옷가게</button></div></div></div>`;
      }
      const info = Pr.find(r.id), next = Pr.ALL[info.index + 1];
      const title = r.stars === 3 ? '완벽해요! 참 잘했어요' : r.stars === 2 ? '참 잘했어요!' : '끝까지 해냈어요!';
      return `<div class="res-card"><div class="res-doll">${A.doll(key, null, { base: true })}</div><div class="res-main">` +
        `<h1>${title}</h1><div class="res-stars">${[1, 2, 3].map(i => `<i class="${i <= r.stars ? 'on' : ''}" style="animation-delay:${i * .25}s">${A.ICON.star(120, i <= r.stars)}</i>`).join('')}</div>` +
        `<div class="res-sub">${info.act.name} · 한 번에 맞힌 문제 ${r.n}개</div>` +
        `<div class="res-coins"><span>문제 풀기 ${A.coin(30)} +${r.earned}</span><span>별 보너스 ${A.coin(30)} +${r.bonus}</span>${r.daily ? `<span class="hot">오늘의 약속 달성! ${A.coin(30)} +${St.DAILY_BONUS}</span>` : ''}</div>` +
        `<div class="res-total">지금 내 코인 ${A.coin(40)} <b>${St.s.coins}</b></div>` +
        `<div class="m-row">${next ? `<button class="btn big pink" data-act="next" data-id="${next.act.id}">다음 활동</button>` : ''}<button class="btn big" data-act="again" data-id="${r.id}">한 번 더</button>${again}<button class="btn big ghost" data-act="go" data-to="map">지도</button><button class="btn big ghost" data-act="go" data-to="shop">옷가게</button></div>` +
        `</div></div>`;
    },
    after: () => Sfx.play('fanfare'),
    on: { next: el => start(el.dataset.id), again: el => start(el.dataset.id), review: startReview },
  };
  root.Quiz = { start, startReview, set delay(v) { DELAY = v; } };
})(typeof window !== 'undefined' ? window : globalThis);
