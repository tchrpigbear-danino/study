/* 공주 고르기 · 홈(공주의 방) · 수학 지도 · 옷가게/미용실/옷장 · 펫 가게 · 부모님 설정 */
(function (root) {
  const A = root.App, St = root.State, C = root.Catalog, Pr = root.Problems, D = root.Doll4, Sfx = root.Sfx, $ = A.$;
  const top = (title, back = 'home', extra = '') => `<div class="topbar"><button class="rbtn" data-act="go" data-to="${back}" aria-label="뒤로">${A.ICON.back(40)}</button><h1>${title}</h1><span class="grow"></span>${extra}${A.coinBox()}</div>`;
  const unitDone = ui => Pr.UNITS[ui].acts.every(a => St.stars(a.id) > 0);
  const owns = it => it.price === 0 || St.owns(it.id);
  // 시작 단계까지는 끝낸 것으로 친다 (그 앞 단계의 상으로 잠긴 물건도 열린다)
  const startAt = () => Math.min(St.s.start, Pr.UNITS.length - 1);
  const locked = it => it.need && !St.s.openAll && startAt() < it.need - 1 && !unitDone(it.need - 1);
  // 전체에서 몇째 단계인지 → '1-2 6단계'
  const needLabel = n => { let r = n - 1; for (const s of Pr.SEMS) { if (r < s.units.length) return `${s.short} ${r + 1}단계`; r -= s.units.length; } return `${n}단계`; };
  // 지금 가진 코인으로는 아직 살 수 없는 것: 흐리게 보여 주고, 눌러도 입어 보지 않고 모자란 코인만 알려 준다
  const pricey = (it, mine, lock) => !mine && !lock && it.price > St.s.coins;
  const poorToast = it => { Sfx.play('bad'); A.toast(`코인이 ${it.price - St.s.coins}개 모자라요. 수학 모험에서 더 모아 봐요!`); };
  const lockChip = it => `<span class="chip lock">${needLabel(it.need)}를<br>끝내면 열려요</span>`;
  const lockToast = it => A.toast(`수학 모험 ${needLabel(it.need)}를 모두 끝내면 열려요.`);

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
  // 홈 방: 배경(산 배경이 있으면 그것) + 공주 + 펫. live면 펫을 누를 수 있다
  const bgOf = (k, id = St.s.bg) => { const b = id && C.BGBY[id]; return b && b.scene ? b : null; };
  const roomHtml = (k, scene, live) => `${root.Scenes.draw(scene, 'class="bg"')}<div class="room-doll" style="left:${Math.round(C.HOME[k].x * 870 - 187)}px">${A.doll(k, null, { shadow: false })}</div>` +
    (St.s.pet ? `<${live ? 'button' : 'div'} class="room-pet"${live ? ' data-act="pet"' : ''} style="left:${C.HOME[k].pet}px" aria-label="${C.PBY['pet_' + St.s.pet].name}">${A.pet(St.s.pet)}</${live ? 'button' : 'div'}>` : '');
  A.screens.home = {
    render() {
      const k = St.s.princess, h = C.HOME[k], bg = bgOf(k), d = St.s.daily, goal = St.DAILY_GOAL, n = Math.min(d.count, goal);
      const menu = (to, cls, ic, name, sub) => `<button class="menu ${cls}" data-act="go" data-to="${to}">${ic}<span><b>${name}</b><em>${sub}</em></span></button>`;
      return `<div class="topbar"><h1 class="logo">공주님 수학 놀이터</h1><span class="grow"></span>` +
        `${St.s.limit ? `<span class="timeleft" id="timeleft">${root.Limit.badge()}</span>` : ''}<button class="rbtn sm" data-act="sound" aria-label="소리">${St.s.sound ? A.ICON.speaker(34) : A.ICON.mute(34)}</button><button class="rbtn sm" data-act="parent" aria-label="부모님 설정">${A.ICON.gear(34)}</button>${A.coinBox()}</div>` +
        `<div class="room">${roomHtml(k, bg ? bg.scene : h.scene, true)}` +
        `<div class="tag"><b>${C.PRINCESSES[k].name}</b><small>${bg ? bg.name : h.place}</small></div><button class="btn swap" data-act="go" data-to="pick">${A.ICON.swap(30)}공주 바꾸기</button><button class="btn swap bgbtn" data-act="go" data-to="bgs">${A.ICON.pic(30)}배경 바꾸기</button>` +
        `<div class="hello${h.say.startsWith('left') ? ' l' : ''}" style="${h.say}">${HELLO[Math.floor(Math.random() * HELLO.length)]}</div></div>` +
        `<div class="daily"><b>오늘의 약속</b><div class="d-stars">${Array.from({ length: goal }, (_, i) => A.ICON.star(34, i < n)).join('')}</div><span>${d.bonus ? `다 채웠어요! 코인 ${St.DAILY_BONUS}개를 받았어요` : `문제 ${goal}개 풀기 · ${n} / ${goal}`}</span></div>` +
        `<div class="menus">${menu('map', 'main', A.ICON.math(84), '수학 모험', '문제 풀고 코인 모으기')}${menu('shop', 'm2', A.ICON.dress(64), '옷가게', '드레스 · 신발 · 장식')}${menu('salon', 'm3', A.ICON.comb(64), '미용실', '머리 모양 · 염색 · 화장')}${menu('closet', 'm4', A.ICON.closet(64), '옷장', '가진 것으로 꾸미기')}${menu('pets', 'm5', A.ICON.paw(64), '펫 가게', '펫 · 소품 · 색깔')}</div>`;
    },
    on: {
      parent: () => parentGate(),
      pet(el) { Sfx.play('pop'); el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); },
    },
  };

  /* ---------- 수학 지도: 왼쪽에서 학기와 단계를 고르고, 오른쪽에서 활동 8개를 고른다 ---------- */
  // 열림: 학기마다 맨 처음 활동, 부모님이 정한 시작 단계와 그 앞 단계, 이미 별을 받은 활동, 바로 앞 활동에서 별을 받은 활동
  const isOpen = idx => (Pr.ALL[idx].ui === 0 && Pr.ALL[idx].ai === 0) || St.s.openAll || Pr.ALL[idx].gi <= startAt() || St.stars(Pr.ALL[idx].act.id) > 0 || St.stars(Pr.ALL[idx - 1].act.id) > 0;
  const MAP = { si: -1, ui: 0 }; // 지금 보고 있는 학기와 단계
  A.screens.map = {
    render() {
      // 다음에 할 활동: 시작 단계부터 찾고, 없으면 처음부터
      const todo = (x, i) => isOpen(i) && St.stars(x.act.id) === 0, from = Math.max(0, startAt());
      let nextIdx = Pr.ALL.findIndex((x, i) => x.gi >= from && todo(x, i)); if (nextIdx < 0) nextIdx = Pr.ALL.findIndex(todo);
      const nx = Pr.ALL[Math.max(0, nextIdx)];
      if (MAP.si < 0 || !Pr.SEMS[MAP.si] || !Pr.SEMS[MAP.si].units[MAP.ui]) { MAP.si = nx.si; MAP.ui = nx.ui; }
      const sem = Pr.SEMS[MAP.si], unit = sem.units[MAP.ui], left = St.s.review.length, got = u => u.acts.reduce((s, a) => s + St.stars(a.id), 0);
      const base = Pr.ALL.findIndex(x => x.unit === unit);
      const tabs = Pr.SEMS.length > 1 ? `<span class="sems">${Pr.SEMS.map((s, i) => `<button class="sem${i === MAP.si ? ' on' : ''}" data-act="sem" data-i="${i}">${s.name}</button>`).join('')}</span>` : `<small>${sem.name}</small>`;
      return top(`수학 모험${tabs}`, 'home', `<button class="btn again${left ? '' : ' none'}" data-act="review">${Pr.SEMS.length > 2 ? '다시 풀기' : '틀린 문제 다시 풀기'}<i>${left}</i></button>`) +
        `<div class="map"><div class="side">` +
        sem.units.map((u, ui) => `<button class="ubtn${ui === MAP.ui ? ' on' : ''}" data-act="unit" data-i="${ui}" style="--c:${u.color}"><i>${ui + 1}</i><span><b>${u.name}</b><em>${A.ICON.star(20)} ${got(u)} / ${u.acts.length * 3}</em></span></button>`).join('') +
        `</div><div class="acts" style="--c:${unit.color}">` +
        unit.acts.map((a, ai) => {
          const idx = base + ai, open = isOpen(idx), st = St.stars(a.id);
          return `<button class="node${open ? '' : ' locked'}${idx === nextIdx ? ' next' : ''}" data-act="play" data-id="${a.id}" data-open="${open ? 1 : 0}"><i>${open ? ai + 1 : A.ICON.lock(40)}</i><b>${a.name}</b><em>${open ? A.stars(st, 34) : '앞 활동을 먼저 해요'}</em></button>`;
        }).join('') + `</div></div>`;
    },
    on: {
      review: () => root.Quiz.startReview(),
      sem(el) { Sfx.play('tap'); MAP.si = +el.dataset.i; MAP.ui = 0; A.show('map'); },
      unit(el) { Sfx.play('tap'); MAP.ui = +el.dataset.i; A.show('map'); },
      play(el) { if (el.dataset.open === '1') { Sfx.play('tap'); root.Quiz.start(el.dataset.id); } else { Sfx.play('bad'); A.toast('앞의 활동에서 별을 받으면 열려요.'); } },
    },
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
    const th = D.draw(C.cfgFor(k, Object.assign({}, lk, { [it.slot]: it.id })), { viewBox: it.thumb || THUMB[it.slot], shadow: false });
    const foot = wearing ? `<span class="chip on">${A.ICON.check(24)}하고 있어요</span>` : mine ? `<span class="chip mine">있어요</span>` : lock ? lockChip(it) : `<span class="chip price">${A.coin(24)}${it.price}</span>`;
    return `<button class="item${wearing ? ' wearing' : ''}${R.tryId === it.id ? ' trying' : ''}${lock ? ' locked' : ''}${pricey(it, mine, lock) ? ' pricey' : ''}" data-act="item" data-id="${it.id}"><div class="th">${th}${lock ? `<div class="lk">${A.ICON.lock(54)}</div>` : ''}</div><b>${it.name}</b>${foot}</button>`;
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
        } else if (locked(it)) { Sfx.play('bad'); lockToast(it); return; }
        else if (it.price > St.s.coins) { poorToast(it); return; }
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

  /* ---------- 펫 가게: 펫 데려오기 · 소품 · 색깔 (산 것은 눌러서 바로 바꾸고, 안 산 것은 먼저 입어 본다) ---------- */
  const PTABS = [['펫', 'pet'], ['소품', 'acc'], ['색깔', 'color']];
  let PS = null; // { tab, tryId }
  const pOwns = it => it.price === 0 || St.owns(it.id);
  // it을 입혀 본 차림
  const withItem = (lk, it) => { const o = Object.assign({}, lk); if (it && it.type === 'acc') o[it.slot] = it.id; if (it && it.type === 'color') o.c = it.i; return o; };
  const isOn = it => it.type === 'pet' ? St.s.pet === it.kind : !!St.s.pet && (it.type === 'acc' ? A.peekPet(St.s.pet)[it.slot] === it.id : it.kind === St.s.pet && (A.peekPet(St.s.pet).c || 0) === it.i);
  function petItems() {
    const t = PTABS[PS.tab][1];
    if (t === 'pet') return C.PETS;
    if (!St.s.pet) return null;
    return t === 'acc' ? C.PET_ACC : C.PET_COLORS.filter(x => x.kind === St.s.pet);
  }
  function petCard(it) {
    const kind = it.type === 'pet' ? it.kind : St.s.pet, mine = pOwns(it), lock = !mine && locked(it), on = isOn(it);
    const th = A.pet(kind, it.type === 'pet' ? A.peekPet(kind) : withItem(A.peekPet(kind), it), 150);
    const foot = on ? `<span class="chip on">${A.ICON.check(24)}${it.type === 'pet' ? '함께 있어요' : '하고 있어요'}</span>` : mine ? `<span class="chip mine">있어요</span>` : lock ? lockChip(it) : `<span class="chip price">${A.coin(24)}${it.price}</span>`;
    return `<button class="item${on ? ' wearing' : ''}${PS.tryId === it.id ? ' trying' : ''}${lock ? ' locked' : ''}${pricey(it, mine, lock) ? ' pricey' : ''}" data-act="item" data-id="${it.id}"><div class="th pth">${th}${lock ? `<div class="lk">${A.ICON.lock(42)}</div>` : ''}</div><b>${it.name}</b>${foot}</button>`;
  }
  function petView() {
    const t = PS.tryId && C.PBY[PS.tryId], kind = t && t.type === 'pet' ? t.kind : St.s.pet;
    if (!kind) return `<div class="p-none">${A.ICON.paw(120)}<span>아직 함께 지내는 펫이 없어요.<br>마음에 드는 펫을 데려와요!</span></div>`;
    return A.pet(kind, t && t.type === 'pet' ? A.peekPet(kind) : withItem(A.peekPet(kind), t), 360) + `<em class="p-name">${C.PBY['pet_' + kind].name}</em>`;
  }
  function petAction() {
    if (!PS.tryId) return `<div class="act-hint">${['데려오고 싶은 펫을 눌러 봐요.', '펫에게 씌울 소품을 눌러 봐요. 한 번 더 누르면 벗어요.', '펫의 색깔을 골라 봐요.'][PS.tab]}</div>`;
    const it = C.PBY[PS.tryId], lack = it.price - St.s.coins;
    return `<div class="act-buy"><div><b>${it.name}</b><span>${A.coin(28)}${it.price}</span></div>` +
      (lack > 0 ? `<button class="btn big off" data-act="lack">코인이 ${lack}개 모자라요</button>` : `<button class="btn big pink" data-act="buy">${it.type === 'pet' ? '데려올래요!' : '살래요!'}</button>`) + `</div>`;
  }
  function paintPets(keepScroll) {
    const g = $('#grid'), y = g ? g.scrollTop : 0, list = petItems();
    $('#r-doll').innerHTML = petView(); $('#r-act').innerHTML = petAction();
    $('#grid').innerHTML = list ? list.map(petCard).join('') : `<div class="empty">먼저 ‘펫’에서 함께 지낼 펫을 데려와요.</div>`;
    $('#tabs').innerHTML = PTABS.map((t, i) => `<button class="tab${i === PS.tab ? ' on' : ''}" data-act="tab" data-i="${i}">${t[0]}</button>`).join('');
    if (keepScroll) $('#grid').scrollTop = y;
  }
  // 산 것을 지금 펫에게 쓴다 (소품은 같은 것을 다시 누르면 벗는다)
  function useItem(it, toggle) {
    if (it.type === 'pet') { St.s.pet = it.kind; A.petLook(it.kind); return; }
    const lk = A.petLook(St.s.pet);
    if (it.type === 'color') lk.c = it.i;
    else if (toggle && lk[it.slot] === it.id) delete lk[it.slot]; else lk[it.slot] = it.id;
  }
  A.screens.pets = {
    render() { PS = { tab: 0, tryId: null }; return top('펫 가게') + `<div class="room2 pets"><div class="r-left"><div class="r-doll p-view" id="r-doll"></div><div class="r-act" id="r-act"></div></div><div class="r-right"><div class="tabs" id="tabs"></div><div class="grid" id="grid"></div></div></div>`; },
    after: () => paintPets(false),
    on: {
      tab(el) { PS.tab = +el.dataset.i; PS.tryId = null; Sfx.play('tap'); paintPets(false); },
      item(el) {
        const it = C.PBY[el.dataset.id];
        if (pOwns(it)) { PS.tryId = null; useItem(it, true); St.save(); Sfx.play('pop'); }
        else if (locked(it)) { Sfx.play('bad'); lockToast(it); return; }
        else if (it.price > St.s.coins) { poorToast(it); return; }
        else { PS.tryId = PS.tryId === it.id ? null : it.id; Sfx.play('tap'); }
        paintPets(true);
      },
      buy() {
        const it = C.PBY[PS.tryId]; if (!it || St.s.coins < it.price || locked(it)) return;
        St.s.owned[it.id] = true; useItem(it, false); St.addCoins(-it.price);
        PS.tryId = null; Sfx.play('coin'); A.setCoins(); paintPets(true); A.toast(it.type === 'pet' ? `${it.name}${hasB(it.name) ? '이' : '가'} 함께 지내게 됐어요!` : `${it.name} — 이제 내 거예요!`);
      },
      lack() { Sfx.play('bad'); A.toast('수학 모험에서 코인을 더 모아 봐요!'); },
    },
  };
  /* ---------- 배경 가게: 어느 공주든 홈 배경을 바꾼다 (원래 배경은 언제든 무료) ---------- */
  let BS = null; // { tryId }
  const bgOwns = it => it.price === 0 || St.owns(it.id), bgNow = () => St.s.bg || 'bg_home';
  const sceneOf = it => it.scene || C.HOME[St.s.princess].scene;
  function bgCard(it) {
    const mine = bgOwns(it), on = bgNow() === it.id;
    const foot = on ? `<span class="chip on">${A.ICON.check(24)}쓰고 있어요</span>` : mine ? `<span class="chip mine">있어요</span>` : `<span class="chip price">${A.coin(24)}${it.price}</span>`;
    return `<button class="item${on ? ' wearing' : ''}${BS.tryId === it.id ? ' trying' : ''}${pricey(it, mine, false) ? ' pricey' : ''}" data-act="item" data-id="${it.id}"><div class="th bth">${root.Scenes.draw(sceneOf(it))}</div><b>${it.name}</b>${foot}</button>`;
  }
  function paintBgs(keepScroll) {
    const g = $('#grid'), y = g ? g.scrollTop : 0, it = C.BGBY[BS.tryId || bgNow()];
    $('#bg-view').innerHTML = `<div class="room mini">${roomHtml(St.s.princess, sceneOf(it), false)}</div>`;
    $('#r-act').innerHTML = BS.tryId ? `<div class="act-buy"><div><b>${it.name}</b><span>${A.coin(28)}${it.price}</span></div><button class="btn big pink" data-act="buy">살래요!</button></div>` : `<div class="act-hint">마음에 드는 배경을 눌러서 먼저 깔아 봐요.<br>산 배경은 어느 공주와도 함께 써요.</div>`;
    $('#grid').innerHTML = C.BGS.map(bgCard).join('');
    if (keepScroll) $('#grid').scrollTop = y;
  }
  A.screens.bgs = {
    render() { BS = { tryId: null }; return top('배경 가게') + `<div class="bgshop"><div class="bg-left"><div class="bg-view" id="bg-view"></div><div class="r-act" id="r-act"></div></div><div class="grid" id="grid"></div></div>`; },
    after: () => paintBgs(false),
    on: {
      item(el) {
        const it = C.BGBY[el.dataset.id];
        if (bgOwns(it)) { BS.tryId = null; St.s.bg = it.scene ? it.id : null; St.save(); Sfx.play('pop'); }
        else if (it.price > St.s.coins) { poorToast(it); return; }
        else { BS.tryId = BS.tryId === it.id ? null : it.id; Sfx.play('tap'); }
        paintBgs(true);
      },
      buy() {
        const it = C.BGBY[BS.tryId]; if (!it || St.s.coins < it.price) return;
        St.s.owned[it.id] = true; St.s.bg = it.id; St.addCoins(-it.price);
        BS.tryId = null; Sfx.play('coin'); A.setCoins(); paintBgs(true); A.toast(`${it.name} — 이제 내 배경이에요!`);
      },
    },
  };
  const hasB = w => { const c = w.charCodeAt(w.length - 1) - 0xac00; return c >= 0 && c <= 11171 && c % 28 !== 0; };

  /* ---------- 오늘 사용 시간을 다 썼을 때 ---------- */
  A.screens.timeup = {
    render() {
      const k = St.s.princess || C.KEYS[0], d = St.s.daily;
      return `<div class="res-card"><div class="res-doll">${A.doll(k, null, { base: true })}</div><div class="res-main">` +
        `<h1>오늘은 여기까지!</h1><p class="tu-sub">오늘 놀이 시간을 다 썼어요.<br>푹 쉬고 내일 또 만나요.</p>` +
        `<div class="res-coins"><span>오늘 푼 문제 ${d.count}개</span><span>내 코인 ${A.coin(30)} ${St.s.coins}</span></div>` +
        `<div class="m-row"><button class="btn big ghost" data-act="parent">${A.ICON.gear(34)}부모님께 시간 더 받기</button></div></div></div>`;
    },
    on: { parent: () => parentGate() },
  };

  /* ---------- 부모님 설정 (비밀번호를 정했으면 비밀번호로, 아니면 곱셈 문제로 연다) ---------- */
  const KEYS = `<div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<button class="opt" data-act="k" data-d="${d}">${d}</button>`).join('')}</div>`;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const parentGate = () => (St.s.pin ? pinGate() : mulGate(false));
  // 곱셈 문제. hard는 비밀번호를 잊었을 때 쓰는 두 자리 × 두 자리
  function mulGate(hard) {
    const a = hard ? rnd(12, 49) : rnd(6, 9), b = hard ? rnd(12, 49) : rnd(6, 9), ans = String(a * b), note = hard ? '답을 맞히면 설정이 열려요. 거기서 비밀번호를 새로 정할 수 있어요.' : '답을 누르고 확인을 눌러요.'; let v = '';
    // 누른 수는 칸에 그대로 보이고, 확인을 눌렀을 때만 맞는지 본다 (창을 다시 그리지 않는다)
    const put = () => { const box = $('#gate-val'); if (box) box.textContent = v; };
    const tell = (t, bad) => { const n = $('#gate-note'); if (n) { n.textContent = t; n.classList.toggle('bad', !!bad); } };
    A.modal(`<h2>${hard ? '비밀번호를 잊었을 때' : '부모님 확인'}</h2><p class="m-note" id="gate-note">${note}</p>` +
      `<p class="m-text">${a} × ${b} = <span class="padbox sm" id="gate-val"></span></p>${KEYS}` +
      `<div class="m-row"><button class="btn big ghost" data-act="x">닫기</button><button class="btn big ghost" data-act="del">지우기</button><button class="btn big pink" data-act="ok">확인</button></div>`,
      {
        x: A.closeModal,
        k(el) { if (v.length >= 4) return; v += el.dataset.d; put(); tell(note); Sfx.play('tap'); },
        del() { v = v.slice(0, -1); put(); tell(note); },
        ok() { if (!v) return tell('수를 눌러서 답을 써요.', true); if (v === ans) return parentPanel(); v = ''; put(); Sfx.play('bad'); tell('답이 달라요. 다시 눌러요.', true); },
      });
  }
  // 네 자리 비밀번호 누르는 창. done(네 자리)이 글을 돌려주면 그 글을 보여 주고 다시 받는다
  function pinPad(title, note, done, more = '', on = {}) {
    let v = '';
    const dots = () => document.querySelectorAll('.pin i').forEach((el, i) => el.classList.toggle('on', i < v.length));
    const draw = msg => A.modal(`<h2>${title}</h2><p class="m-note${msg ? ' bad' : ''}" id="pin-note">${msg || note}</p><div class="pin"><i></i><i></i><i></i><i></i></div>${KEYS}<div class="m-row">${more}<button class="btn big ghost" data-act="x">닫기</button></div>`,
      Object.assign({
        x: A.closeModal,
        k(el) {
          if (v.length >= 4) return; v += el.dataset.d; dots(); Sfx.play('tap'); if (v.length < 4) return;
          const got = v; setTimeout(() => { v = ''; const r = done(got); if (typeof r === 'string') { if (r) Sfx.play('bad'); const n = $('#pin-note'); if (n) { n.textContent = r || note; n.classList.toggle('bad', !!r); } dots(); } }, 160);
        },
      }, on));
    draw();
  }
  const pinGate = () => pinPad('부모님 확인', '비밀번호 네 자리를 눌러요.', v => (v === St.s.pin ? parentPanel() : '비밀번호가 달라요. 다시 눌러요.'),
    `<button class="btn big ghost" data-act="forgot">비밀번호를 잊었어요</button>`, { forgot: () => mulGate(true) });
  function pinSet() {
    let first = '';
    pinPad('비밀번호 정하기', '새 비밀번호 네 자리를 눌러요.', v => {
      if (!first) { first = v; $('#pin-note').textContent = '확인을 위해 한 번 더 눌러요.'; $('#pin-note').classList.remove('bad'); document.querySelectorAll('.pin i').forEach(el => el.classList.remove('on')); return; }
      if (v !== first) { first = ''; return '두 번 누른 번호가 서로 달라요. 처음부터 다시 눌러요.'; }
      St.s.pin = v; St.save(); parentPanel(); A.toast('비밀번호를 정했어요.');
    }, '', { x: parentPanel });
  }
  // 어느 활동에서 많이 틀렸는지 (많은 것부터 네 개)
  function reviewSummary() {
    const cnt = {}; St.s.review.forEach(e => { cnt[e.a] = (cnt[e.a] || 0) + 1; });
    const ids = Object.keys(cnt).filter(id => Pr.find(id)).sort((a, b) => cnt[b] - cnt[a]);
    return ids.slice(0, 4).map(id => `${Pr.find(id).act.name} ${cnt[id]}`).join(' · ') + (ids.length > 4 ? ' …' : '');
  }
  // 시작 단계 고르기: 학기별로 단계를 늘어놓는다
  function startPicker() {
    const cur = St.s.start < 0 ? -1 : startAt(); let g = 0;
    const cols = Pr.SEMS.map(sem => `<div class="sp-col"><b>${sem.name}</b>${sem.units.map((u, ui) => { const gi = g++; return `<button class="sp-btn${gi === cur ? ' on' : ''}" data-act="pick" data-g="${gi}" style="--c:${u.color}"><i>${ui + 1}</i>${u.name}</button>`; }).join('')}</div>`).join('');
    A.modal(`<h2>시작 단계 고르기</h2><p class="m-note">고른 단계와 그 앞의 단계는 모두 열려요. 그다음 단계부터는 앞 활동을 해야 차례로 열려요.</p>` +
      `<div class="sp">${cols}</div><div class="m-row"><button class="btn big${cur < 0 ? ' pink' : ' ghost'}" data-act="pick" data-g="-1">처음부터 (정하지 않기)</button><button class="btn big ghost" data-act="back">돌아가기</button></div>`,
      {
        pick(el) { St.s.start = +el.dataset.g; St.save(); Sfx.play('pop'); parentPanel(); A.toast(St.s.start < 0 ? '처음부터 차례로 열려요.' : `${needLabel(startAt() + 1)}까지 모두 열었어요.`); },
        back: parentPanel,
      });
  }
  const LIMITS = [0, 5, 10, 15, 20, 30, 40, 50, 60, 90, 120]; // 하루 사용 시간으로 고를 수 있는 값(분)
  function parentPanel() {
    const s = St.s, d = s.daily, row = (label, btn, id = '') => `<div class="set-row"${id ? ` id="${id}"` : ''}><span>${label}</span><div class="set-btns">${btn}</div></div>`;
    const used = Math.floor(d.used / 60), li = LIMITS.indexOf(s.limit) < 0 ? LIMITS.findIndex(x => x >= s.limit) : LIMITS.indexOf(s.limit);
    const step = dir => { s.limit = LIMITS[Math.max(0, Math.min(LIMITS.length - 1, li + dir))]; St.save(); parentPanel(); };
    A.modal(`<h2>부모님 설정</h2>` +
      row(`지금까지 푼 문제 <b>${s.solved}</b>개 · 오늘 <b>${d.count}</b>개 · 코인 <b>${s.coins}</b>` +
        `<small>다시 풀 문제 유형 ${s.review.length}개${s.review.length ? ' : ' + reviewSummary() : ''}</small>`, '', 'set-stat') +
      row(`하루 사용 시간<small>오늘 쓴 시간 ${used}분${s.limit ? ` · 남은 시간 ${root.Limit.mins(St.timeLeft())}분` : ''}</small>`,
        `<button class="btn sq" data-act="lim-" aria-label="줄이기"${li <= 0 ? ' disabled' : ''}>−</button><b class="set-val" id="set-limit">${s.limit ? s.limit + '분' : '제한 없음'}</b><button class="btn sq" data-act="lim+" aria-label="늘리기"${li >= LIMITS.length - 1 ? ' disabled' : ''}>+</button>`, 'set-limit-row') +
      (s.limit ? row(`오늘만 시간 더 주기<small>${d.extra ? `오늘 더 준 시간 ${d.extra}분` : '내일이 되면 다시 정한 시간으로 돌아가요'}</small>`,
        [5, 10, 30].map(m => `<button class="btn" data-act="extra" data-m="${m}">+${m}분</button>`).join('') + (d.extra ? `<button class="btn ghost" data-act="extra0">되돌리기</button>` : ''), 'set-extra-row') : '') +
      row(`비밀번호<small>${s.pin ? '정해 둔 비밀번호로 열려요' : '지금은 곱셈 문제로 열려요'}</small>`,
        s.pin ? `<button class="btn" data-act="pin">바꾸기</button><button class="btn ghost" data-act="pin0">없애기</button>` : `<button class="btn" data-act="pin">정하기</button>`, 'set-pin-row') +
      row(`시작 단계<small>${s.start < 0 ? '1-1 1단계부터 차례로 열려요' : `${needLabel(startAt() + 1)}까지는 모두 열려 있어요`}</small>`,
        `<b class="set-val" id="set-start">${s.start < 0 ? '처음부터' : needLabel(startAt() + 1)}</b><button class="btn" data-act="start">바꾸기</button>`, 'set-start-row') +
      row('모든 단계 열어 두기', `<button class="btn ${s.openAll ? 'pink' : 'ghost'}" data-act="open">${s.openAll ? '켜짐' : '꺼짐'}</button>`) +
      row('칭찬 코인 선물하기', `<button class="btn" data-act="gift">${A.coin(26)}+50</button>`) +
      row('처음부터 다시 시작<small>비밀번호·사용 시간·시작 단계는 그대로 둬요</small>', `<button class="btn ghost" data-act="reset">모두 지우기</button>`) +
      `<div class="m-row"><button class="btn big pink" data-act="x">닫기</button></div>`,
      {
        x: () => A.show('home'),
        'lim-': () => step(-1), 'lim+': () => step(1),
        extra: el => { d.extra += +el.dataset.m; St.save(); parentPanel(); },
        extra0: () => { d.extra = 0; St.save(); parentPanel(); },
        pin: pinSet, pin0: () => { s.pin = ''; St.save(); parentPanel(); },
        open: () => { s.openAll = !s.openAll; St.save(); parentPanel(); },
        start: startPicker,
        gift: () => { St.addCoins(50); Sfx.play('coin'); parentPanel(); },
        reset: () => A.confirmBox('코인, 산 물건, 별 기록이 모두 지워져요. 정말 지울까요?', '네, 지울게요', () => { St.reset(); A.show('pick', { first: true }); }),
      });
  }
})(typeof window !== 'undefined' ? window : globalThis);
