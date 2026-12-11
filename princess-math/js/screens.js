/* 공주 고르기 · 홈(공주의 방) · 수학 지도 · 옷가게/미용실/옷장 · 부모님 설정 */
(function (root) {
  const A = root.App, St = root.State, C = root.Catalog, Pr = root.Problems, D = root.Doll4, Sfx = root.Sfx, $ = A.$;
  const top = (title, back = 'home', extra = '') => `<div class="topbar"><button class="rbtn" data-act="go" data-to="${back}" aria-label="뒤로">${A.ICON.back(40)}</button><h1>${title}</h1><span class="grow"></span>${extra}${A.coinBox()}</div>`;
  const unitDone = ui => Pr.UNITS[ui].acts.every(a => St.stars(a.id) > 0);
  const owns = it => it.price === 0 || St.owns(it.id);
  const locked = it => it.need && !St.s.openAll && !unitDone(it.need - 1);

  /* ---------- 공주 고르기 ---------- */
  A.screens.pick = {
    render(p) {
      return `<div class="pick-head"><h1>${p.first ? '공주님 수학 놀이터' : '어느 공주님과 놀까요?'}</h1><p>${p.first ? '함께 수학 모험을 떠날 공주님을 골라요. 나중에 언제든지 바꿀 수 있어요.' : '공주님마다 옷과 머리 모양을 따로 기억해요.'}</p></div>` +
        `<div class="pick-row">${C.KEYS.map(k => {
          const h = C.HOME[k]; return `<button class="pick-card" data-act="choose" data-k="${k}" style="--c:${h.color};--soft:${h.soft}">${A.doll(k, null, { base: true })}<b>${C.PRINCESSES[k].name}</b><span>${h.place}</span></button>`;
        }).join('')}</div>` + (p.first ? '' : `<button class="btn ghost pick-back" data-act="home">돌아가기</button>`);
    },
    on: { choose(el) { St.s.princess = el.dataset.k; A.look(el.dataset.k); St.save(); Sfx.play('good'); A.show('home'); } },
  };

  /* ---------- 홈: 공주의 방 ---------- */
  const HELLO = ['오늘도 수학 모험을 떠나 볼까요?', '코인을 모아서 예쁜 옷을 사요!', '문제를 풀면 별을 받을 수 있어요.', '오늘의 약속, 같이 채워 봐요!', '새 머리 모양도 해 보고 싶어요.'];
  A.screens.home = {
    render() {
      const k = St.s.princess, h = C.HOME[k], d = St.s.daily, goal = St.DAILY_GOAL, n = Math.min(d.count, goal);
      const menu = (to, cls, ic, name, sub) => `<button class="menu ${cls}" data-act="go" data-to="${to}">${ic}<span><b>${name}</b><em>${sub}</em></span></button>`;
      return `<div class="topbar"><h1 class="logo">공주님 수학 놀이터</h1><span class="grow"></span>` +
        `<button class="rbtn sm" data-act="sound" aria-label="소리">${St.s.sound ? A.ICON.speaker(34) : A.ICON.mute(34)}</button><button class="rbtn sm" data-act="parent" aria-label="부모님 설정">${A.ICON.gear(34)}</button>${A.coinBox()}</div>` +
        `<div class="room">${root.Scenes.draw(h.scene, 'class="bg"')}<div class="room-doll" style="left:${Math.round(h.x * 870 - 187)}px">${A.doll(k, null, { shadow: false })}</div>` +
        `<div class="tag"><b>${C.PRINCESSES[k].name}</b><small>${h.place}</small></div><button class="btn swap" data-act="go" data-to="pick">${A.ICON.swap(30)}공주 바꾸기</button>` +
        `<div class="hello${h.say.startsWith('left') ? ' l' : ''}" style="${h.say}">${HELLO[Math.floor(Math.random() * HELLO.length)]}</div></div>` +
        `<div class="daily"><b>오늘의 약속</b><div class="d-stars">${Array.from({ length: goal }, (_, i) => A.ICON.star(34, i < n)).join('')}</div><span>${d.bonus ? `다 채웠어요! 코인 ${St.DAILY_BONUS}개를 받았어요` : `문제 ${goal}개 풀기 · ${n} / ${goal}`}</span></div>` +
        `<div class="menus">${menu('map', 'main', A.ICON.math(84), '수학 모험', '문제 풀고 코인 모으기')}${menu('shop', 'm2', A.ICON.dress(64), '옷가게', '드레스 · 신발 · 장식')}${menu('salon', 'm3', A.ICON.comb(64), '미용실', '머리 모양 · 염색 · 화장')}${menu('closet', 'm4', A.ICON.closet(64), '옷장', '가진 것으로 꾸미기')}</div>`;
    },
    on: { parent: () => parentGate() },
  };

  /* ---------- 수학 지도 ---------- */
  const isOpen = idx => idx === 0 || St.s.openAll || St.stars(Pr.ALL[idx - 1].act.id) > 0;
  A.screens.map = {
    render() {
      const nextIdx = Pr.ALL.findIndex((x, i) => isOpen(i) && St.stars(x.act.id) === 0);
      const left = St.s.review.length;
      return top('수학 모험 <small>1학년 1학기</small>', 'home', `<button class="btn again${left ? '' : ' none'}" data-act="review">틀린 문제 다시 풀기<i>${left}</i></button>`) + `<div class="map">${Pr.UNITS.map((u, ui) => {
        const got = u.acts.reduce((s, a) => s + St.stars(a.id), 0);
        return `<div class="unit" style="--c:${u.color}"><div class="u-head"><i>${ui + 1}단계</i><b>${u.name}</b><span>${A.ICON.star(26)} ${got} / 12</span></div>` +
          u.acts.map((a, ai) => {
            const idx = ui * 4 + ai, open = isOpen(idx), st = St.stars(a.id);
            return `<button class="node${open ? '' : ' locked'}${idx === nextIdx ? ' next' : ''}" data-act="play" data-id="${a.id}" data-open="${open ? 1 : 0}"><i>${open ? ai + 1 : A.ICON.lock(34)}</i><span><b>${a.name}</b><em>${open ? A.stars(st, 26) : '앞 활동을 먼저 해요'}</em></span></button>`;
          }).join('') + `</div>`;
      }).join('')}</div>`;
    },
    on: { review: () => root.Quiz.startReview(), play(el) { if (el.dataset.open === '1') { Sfx.play('tap'); root.Quiz.start(el.dataset.id); } else { Sfx.play('bad'); A.toast('앞의 활동에서 별을 받으면 열려요.'); } } },
  };

  /* ---------- 옷가게 · 미용실 · 옷장 (같은 틀) ---------- */
  const ROOMS = {
    shop: { title: '옷가게', tabs: [['드레스', ['dress']], ['신발', ['shoes']], ['머리 장식', ['head', 'pin']], ['목걸이·귀걸이', ['neck', 'ear']], ['날개·망토', ['back']], ['손에 들기', ['hand']]] },
    salon: { title: '미용실', tabs: [['머리 모양', ['hair']], ['앞머리', ['bangs']], ['염색', ['color']], ['입술', ['lips']], ['볼터치', ['blush']], ['눈화장', ['shadow']], ['스티커', ['sticker']]] },
    closet: { title: '옷장', owned: true, tabs: [['옷', ['dress']], ['신발', ['shoes']], ['장식', ['head', 'pin', 'neck', 'ear', 'back', 'hand']], ['머리', ['hair', 'bangs', 'color']], ['화장', ['lips', 'blush', 'shadow', 'sticker']]] },
  };
  const THUMB = { dress: '24 176 252 246', back: '20 150 260 270', shoes: '92 342 116 66', head: '55 8 190 184', pin: '55 8 190 184', neck: '80 120 140 110', ear: '50 70 200 110', hand: '146 158 116 120', hair: '6 10 288 300', bangs: '55 22 190 170', color: '40 14 220 226', lips: '95 118 110 62', blush: '80 96 140 80', shadow: '80 84 140 80', sticker: '80 96 140 80' };
  let R = null; // { name, tab, tryId }
  const roomLook = () => { const lk = Object.assign({}, A.look(St.s.princess)); if (R.tryId) lk[C.BY[R.tryId].slot] = R.tryId; return lk; };
  function itemsOf() { const slots = ROOMS[R.name].tabs[R.tab][1]; return C.ITEMS.filter(it => slots.includes(it.slot) && (!ROOMS[R.name].owned || owns(it))); }
  function cardHtml(it) {
    const k = St.s.princess, lk = A.look(k), wearing = lk[it.slot] === it.id, mine = owns(it), lock = !mine && locked(it);
    const th = D.draw(C.cfgFor(k, Object.assign({}, lk, { [it.slot]: it.id })), { viewBox: THUMB[it.slot], shadow: false });
    const foot = wearing ? `<span class="chip on">${A.ICON.check(24)}하고 있어요</span>` : mine ? `<span class="chip mine">있어요</span>` : lock ? `<span class="chip lock">${it.need}단계를 끝내면 열려요</span>` : `<span class="chip price">${A.coin(24)}${it.price}</span>`;
    return `<button class="item${wearing ? ' wearing' : ''}${R.tryId === it.id ? ' trying' : ''}${lock ? ' locked' : ''}" data-act="item" data-id="${it.id}"><div class="th">${th}${lock ? `<div class="lk">${A.ICON.lock(54)}</div>` : ''}</div><b>${it.name}</b>${foot}</button>`;
  }
  function actionHtml() {
    if (!R.tryId) return `<div class="act-hint">${ROOMS[R.name].owned ? '입고 싶은 것을 눌러요. 한 번 더 누르면 벗어요.' : '마음에 드는 것을 눌러서 먼저 입어 봐요.'}</div>`;
    const it = C.BY[R.tryId], lack = it.price - St.s.coins;
    return `<div class="act-buy"><div><b>${it.name}</b><span>${A.coin(28)}${it.price}</span></div>` +
      (lack > 0 ? `<button class="btn big off" data-act="lack">코인이 ${lack}개 모자라요</button>` : `<button class="btn big pink" data-act="buy">살래요!</button>`) + `</div>`;
  }
  function paint(keepScroll) {
    const g = $('#grid'), y = g ? g.scrollTop : 0;
    $('#r-doll').innerHTML = A.doll(St.s.princess, roomLook(), { base: true });
    $('#r-act').innerHTML = actionHtml();
    const list = itemsOf();
    $('#grid').innerHTML = list.length ? list.map(cardHtml).join('') : `<div class="empty">아직 가진 것이 없어요.<br>옷가게와 미용실에서 구경해 봐요!</div>`;
    $('#tabs').innerHTML = ROOMS[R.name].tabs.map((t, i) => `<button class="tab${i === R.tab ? ' on' : ''}" data-act="tab" data-i="${i}">${t[0]}</button>`).join('');
    if (keepScroll) $('#grid').scrollTop = y;
  }
  const roomScreen = name => ({
    render() { R = { name, tab: 0, tryId: null }; return top(ROOMS[name].title) + `<div class="room2"><div class="r-left"><div class="r-doll" id="r-doll"></div><div class="r-act" id="r-act"></div></div><div class="r-right"><div class="tabs" id="tabs"></div><div class="grid" id="grid"></div></div></div>`; },
    after: () => paint(false),
    on: {
      tab(el) { R.tab = +el.dataset.i; R.tryId = null; Sfx.play('tap'); paint(false); },
      item(el) {
        const it = C.BY[el.dataset.id], lk = A.look(St.s.princess);
        if (owns(it)) {
          R.tryId = null;
          if (lk[it.slot] === it.id) { if (!C.REQUIRED[it.slot]) delete lk[it.slot]; } else lk[it.slot] = it.id;
          St.save(); Sfx.play('pop');
        } else if (locked(it)) { Sfx.play('bad'); A.toast(`수학 모험 ${it.need}단계를 모두 끝내면 열려요.`); return; }
        else { R.tryId = R.tryId === it.id ? null : it.id; Sfx.play('tap'); }
        paint(true);
      },
      buy() {
        const it = C.BY[R.tryId]; if (!it || St.s.coins < it.price) return;
        St.s.owned[it.id] = true; A.look(St.s.princess)[it.slot] = it.id; St.addCoins(-it.price);
        R.tryId = null; Sfx.play('coin'); A.setCoins(); paint(true); A.toast(`${it.name} — 이제 내 거예요!`);
      },
      lack() { Sfx.play('bad'); A.toast('수학 모험에서 코인을 더 모아 봐요!'); },
    },
  });
  A.screens.shop = roomScreen('shop'); A.screens.salon = roomScreen('salon'); A.screens.closet = roomScreen('closet');

  /* ---------- 부모님 설정 (곱셈 문제로 잠금) ---------- */
  function parentGate() {
    const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4); let v = '';
    const draw = () => A.modal(`<h2>부모님 확인</h2><p class="m-text">${a} × ${b} = <span class="padbox sm">${v}</span></p><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<button class="opt" data-act="k" data-d="${d}">${d}</button>`).join('')}</div><div class="m-row"><button class="btn big ghost" data-act="x">닫기</button></div>`,
      { x: A.closeModal, k(el) { v += el.dataset.d; if (+v === a * b) return parentPanel(); if (v.length >= 2) v = ''; draw(); } });
    draw();
  }
  // 어느 활동에서 많이 틀렸는지 (많은 것부터 네 개)
  function reviewSummary() {
    const cnt = {}; St.s.review.forEach(e => { cnt[e.a] = (cnt[e.a] || 0) + 1; });
    const ids = Object.keys(cnt).filter(id => Pr.find(id)).sort((a, b) => cnt[b] - cnt[a]);
    return ids.slice(0, 4).map(id => `${Pr.find(id).act.name} ${cnt[id]}`).join(' · ') + (ids.length > 4 ? ' …' : '');
  }
  function parentPanel() {
    const s = St.s, row = (label, btn) => `<div class="set-row"><span>${label}</span>${btn}</div>`;
    A.modal(`<h2>부모님 설정</h2>` +
      row(`지금까지 푼 문제 <b>${s.solved}</b>개 · 오늘 <b>${s.daily.count}</b>개 · 코인 <b>${s.coins}</b>`, '') +
      row(`다시 풀 문제 유형 <b>${s.review.length}</b>개` + (s.review.length ? `<small>${reviewSummary()}</small>` : ''), '') +
      row('모든 단계 열어 두기', `<button class="btn ${s.openAll ? 'pink' : 'ghost'}" data-act="open">${s.openAll ? '켜짐' : '꺼짐'}</button>`) +
      row('칭찬 코인 선물하기', `<button class="btn" data-act="gift">${A.coin(26)}+50</button>`) +
      row('처음부터 다시 시작', `<button class="btn ghost" data-act="reset">모두 지우기</button>`) +
      `<div class="m-row"><button class="btn big pink" data-act="x">닫기</button></div>`,
      {
        x: () => A.show('home'),
        open: () => { s.openAll = !s.openAll; St.save(); parentPanel(); },
        gift: () => { St.addCoins(50); Sfx.play('coin'); parentPanel(); },
        reset: () => A.confirmBox('코인, 산 물건, 별 기록이 모두 지워져요. 정말 지울까요?', '네, 지울게요', () => { St.reset(); A.show('pick', { first: true }); }),
      });
  }
})(typeof window !== 'undefined' ? window : globalThis);
