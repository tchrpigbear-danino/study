/* 앱 뼈대: 화면 전환, 화면 크기 맞추기, 공통 부품(코인, 버튼 아이콘, 알림창) */
(function (root) {
  const $ = s => document.querySelector(s);
  const D = root.Doll4, C = root.Catalog, St = root.State;
  const screens = {}; let cur = null, modalOn = null, toastTimer = null, reloadWanted = false;

  /* ---------- 공통 부품 ---------- */
  const I = (body, size = 40, vb = '0 0 48 48') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${size}" height="${size}">${body}</svg>`;
  const P = (d, c = '#5a3d4a', w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ICON = {
    back: s => I(P('M28,10L14,24L28,38M14,24H38'), s),
    close: s => I(P('M12,12L36,36M36,12L12,36'), s),
    home: s => I(`<path d="M8,24L24,9L40,24V40H29V29H19V40H8Z" fill="#ff8fb0" stroke="#5a3d4a" stroke-width="4" stroke-linejoin="round"/>`, s),
    speaker: s => I(`<path d="M8,19H16L26,10V38L16,29H8Z" fill="#5a3d4a"/>` + P('M32,18q5,6 0,12M37,12q10,12 0,24', '#5a3d4a', 4), s),
    mute: s => I(`<path d="M8,19H16L26,10V38L16,29H8Z" fill="#b9a4c4"/>` + P('M32,18L42,30M42,18L32,30', '#b9a4c4', 4), s),
    gear: s => I(`<circle cx="24" cy="24" r="8" fill="none" stroke="#9a7b8a" stroke-width="5"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="21" y="5" width="6" height="9" rx="2" fill="#9a7b8a" transform="rotate(${a} 24 24)"/>`).join(''), s),
    lock: s => I(`<path d="M15,22V16a9,9 0 0 1 18,0V22" fill="none" stroke="#8a7a86" stroke-width="5"/><rect x="10" y="21" width="28" height="21" rx="6" fill="#b9a4c4" stroke="#8a7a86" stroke-width="3"/><circle cx="24" cy="31" r="3.5" fill="#fff"/>`, s),
    check: s => I(`<circle cx="24" cy="24" r="20" fill="#6dbf73"/>` + P('M14,25L21,32L34,17', '#fff', 6), s),
    swap: s => I(P('M10,18H36L29,11M38,30H12L19,37', '#5a3d4a', 4.5), s),
    star: (s, on = true) => I(D.star(24, 25, 21, on ? '#ffd84d' : '#e9dfe8', on ? '#c8921d' : '#cbbccb'), s),
    math: s => I(`<rect x="5" y="5" width="38" height="38" rx="10" fill="#fff" stroke="#e8456b" stroke-width="3"/>` + P('M13,16h10M18,11v10', '#e8456b', 4) + P('M27,16h9', '#4b86cc', 4) + P('M13,29l8,8M21,29l-8,8', '#3f8a4f', 4) + P('M27,30h9M27,36h9', '#b0457a', 4), s),
    dress: s => I(`<path d="M18,6L24,12L30,6L33,18L29,22L42,42H6L19,22L15,18Z" fill="#ff8fb0" stroke="#c23b60" stroke-width="3" stroke-linejoin="round"/><path d="M19,22H29" stroke="#ffd84d" stroke-width="4" stroke-linecap="round"/>`, s),
    comb: s => I(`<path d="M8,10H40V20H8Z" fill="#b79cff" stroke="#7a5fd0" stroke-width="3" stroke-linejoin="round"/>` + [12, 18, 24, 30, 36].map(x => P(`M${x},20V40`, '#7a5fd0', 4)).join(''), s),
    paw: s => I(`<ellipse cx="24" cy="31" rx="11" ry="9" fill="#ffb35c" stroke="#c97a26" stroke-width="3"/>` + [[11, 20], [19, 12], [29, 12], [37, 20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="6" fill="#ffb35c" stroke="#c97a26" stroke-width="3"/>`).join(''), s),
    pic: s => I(`<rect x="6" y="9" width="36" height="30" rx="5" fill="#bfe6ff" stroke="#5a3d4a" stroke-width="3.5"/><path d="M8,36L20,22L29,31L34,26L41,34" fill="#7ccf8a" stroke="#5a3d4a" stroke-width="3" stroke-linejoin="round"/><circle cx="33" cy="17" r="4" fill="#ffd84d"/>`, s),
    closet: s => I(`<rect x="7" y="6" width="34" height="34" rx="6" fill="#f7c873" stroke="#b8843a" stroke-width="3"/>` + P('M24,6V40', '#b8843a', 3) + `<circle cx="20" cy="24" r="2.4" fill="#b8843a"/><circle cx="28" cy="24" r="2.4" fill="#b8843a"/>` + P('M12,40v4M36,40v4', '#b8843a', 4), s),
  };
  const coin = (size = 34) => `<svg class="coin" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}"><circle cx="12" cy="12" r="11" fill="#ffd84d" stroke="#c8921d" stroke-width="2"/>${D.star(12, 12.5, 6, '#fff6c4')}</svg>`;
  const coinBox = () => `<div class="coinbox" id="coinbox">${coin(38)}<b>${St.s.coins}</b></div>`;
  function setCoins() { const el = $('#coinbox'); if (!el) return; el.querySelector('b').textContent = St.s.coins; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const look = key => St.s.looks[key] || (St.s.looks[key] = C.defaultLook(key));
  const doll = (key, lk, opt) => D.draw(C.cfgFor(key, lk || look(key)), opt);
  // 펫 차림: peek은 읽기만, petLook은 없으면 만들어 저장한다
  const peekPet = kind => St.s.petLooks[kind] || { c: 0 };
  const petLook = kind => St.s.petLooks[kind] || (St.s.petLooks[kind] = { c: 0 });
  const pet = (kind, lk, size = 190, attrs = '') => root.Pets.draw(kind, C.petCfg(kind, lk || peekPet(kind)), size, attrs);
  const stars = (n, size = 30) => [1, 2, 3].map(i => ICON.star(size, i <= n)).join('');

  /* ---------- 화면 전환 ---------- */
  function show(name, params = {}) {
    if (reloadWanted && name !== 'quiz' && name !== 'result') { location.reload(); return; } // 새 버전으로 바꿔 열기
    if (root.Limit && !root.Limit.allow(name)) { name = 'timeup'; params = {}; } // 오늘 시간을 다 썼으면 어디로도 못 간다
    closeModal();
    cur = { name, params, def: screens[name] };
    const el = $('#screen'); el.className = 'scr scr-' + name; el.innerHTML = cur.def.render(params);
    if (cur.def.after) cur.def.after(params);
  }
  function modal(html, on = {}) { modalOn = on; const o = $('#overlay'); o.innerHTML = `<div class="modal">${html}</div>`; o.classList.add('on'); }
  function closeModal() { modalOn = null; const o = $('#overlay'); if (o) { o.classList.remove('on'); o.innerHTML = ''; } }
  function toast(text) { const t = $('#toast'); t.textContent = text; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2200); }
  function confirmBox(text, yes, onYes) {
    modal(`<p class="m-text">${text}</p><div class="m-row"><button class="btn big ghost" data-act="m-no">아니요</button><button class="btn big pink" data-act="m-yes">${yes}</button></div>`,
      { 'm-no': closeModal, 'm-yes': () => { closeModal(); onYes(); } });
  }
  let lastTap = { t: 0, key: '' };
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    const act = el.dataset.act;
    // 한 번 눌렀는데 기기가 두 번으로 알려 주는 경우를 거른다 (사람 손으로는 0.03초 안에 두 번 못 누른다)
    const key = act + '|' + JSON.stringify(el.dataset);
    if (e.isTrusted && key === lastTap.key && e.timeStamp - lastTap.t < 30) return;
    if (e.isTrusted) lastTap = { t: e.timeStamp, key };
    const h = modalOn ? modalOn[act] : (cur && cur.def.on && cur.def.on[act]) || COMMON[act];
    if (h) h(el, e);
  });
  const COMMON = {
    home: () => { root.Sfx.play('tap'); show('home'); },
    go: el => { root.Sfx.play('tap'); show(el.dataset.to); },
    sound: () => { St.s.sound = !St.s.sound; St.save(); root.Sfx.play('tap'); show(cur.name, cur.params); },
  };

  /* ---------- 화면 크기 맞추기 (기준 1280×800, 가로 태블릿) ---------- */
  function fit() {
    const w = root.innerWidth, h = root.innerHeight, s = Math.min(w / 1280, h / 800);
    $('#stage').style.transform = `translate(${Math.max(0, (w - 1280 * s) / 2)}px,${Math.max(0, (h - 800 * s) / 2)}px) scale(${s})`;
    $('#rotate').classList.toggle('on', h > w * 1.15 && !!(root.matchMedia && root.matchMedia('(pointer:coarse)').matches)); // 세워 든 태블릿에서만 안내
  }
  function boot() {
    St.load(); fit(); if (root.Limit) root.Limit.start();
    root.addEventListener('resize', fit); root.addEventListener('orientationchange', () => setTimeout(fit, 200));
    show(St.s.princess ? 'home' : 'pick', { first: true });
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && root.top === root) {
      // 새 버전이 설치되면 한 번 다시 연다. 문제를 푸는 중이면 그 판이 끝나고 다른 화면으로 갈 때 다시 연다
      const had = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had || reloadWanted) return; reloadWanted = true; if (!cur || (cur.name !== 'quiz' && cur.name !== 'result')) location.reload(); });
      navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => { });
    }
  }
  root.App = { screens, show, modal, closeModal, toast, confirmBox, ICON, coin, coinBox, setCoins, esc, look, doll, stars, peekPet, petLook, pet, boot, $, get cur() { return cur; }, get modalOpen() { return !!modalOn; } };
})(typeof window !== 'undefined' ? window : globalThis);
