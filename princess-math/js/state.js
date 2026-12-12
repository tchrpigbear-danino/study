/* 저장 데이터: 코인, 산 물건, 공주별 차림, 함께 지내는 펫과 펫 차림, 단계 기록 — 이 기기 안(localStorage)에만 저장 */
(function (root) {
  const KEY = 'princessMath.v1';
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  // 하루 기록: 푼 문제 수, 약속 보너스, 쓴 시간(초), 부모님이 오늘만 더 준 시간(분)
  const newDay = () => ({ date: today(), count: 0, bonus: false, used: 0, extra: 0 });
  // pin: 부모님 비밀번호(없으면 ''), limit: 하루 사용 시간(분, 0이면 제한 없음)
  // start: 부모님이 정한 시작 단계(전체에서 몇째 단계, 0부터). 그 단계까지는 모두 열려 있다. -1이면 처음부터
  const fresh = () => ({ v: 1, coins: 30, princess: null, owned: {}, looks: {}, stages: {}, daily: newDay(), sound: true, openAll: false, solved: 0, review: [], pin: '', limit: 0, pet: null, petLooks: {}, start: -1, bg: null });
  // 저장소는 갈아 끼울 수 있다 (기본: localStorage, 안 되면 메모리)
  let mem = null;
  const backend = {
    read() { try { return localStorage.getItem(KEY); } catch (e) { return mem; } },
    write(s) { mem = s; try { localStorage.setItem(KEY, s); } catch (e) { /* 저장소를 못 쓰는 환경 */ } },
  };
  let S = fresh();
  const hooks = { onSave: null }; // 저장할 때마다 불리는 함수 (계정 보관용, cloud.js)
  // 저장된 데이터를 지금 쓸 수 있는 모양으로 다듬는다 (빠진 칸 채우기, 날짜가 바뀌면 오늘의 약속 새로)
  function normalize(d) {
    const s = Object.assign(fresh(), d && d.v === 1 ? d : {});
    if (!s.daily || s.daily.date !== today()) s.daily = newDay();
    s.daily.used = Math.max(0, +s.daily.used || 0); s.daily.extra = Math.max(0, +s.daily.extra || 0);
    if (!Array.isArray(s.review)) s.review = [];
    if (!s.petLooks || typeof s.petLooks !== 'object') s.petLooks = {};
    if (typeof s.bg !== 'string') s.bg = null;
    s.start = Number.isInteger(s.start) && s.start >= 0 ? s.start : -1;
    if (typeof s.pin !== 'string') s.pin = ''; s.limit = Math.max(0, +s.limit || 0);
    return s;
  }
  function load() {
    let d = null;
    try { d = JSON.parse(backend.read()); } catch (e) { d = null; }
    S = normalize(d);
    return S;
  }
  function save() { S.t = Date.now(); backend.write(JSON.stringify(S)); if (hooks.onSave) hooks.onSave(); }
  // 처음부터 다시: 놀이 기록만 지운다. 부모님이 정한 것(비밀번호, 사용 시간, 시작 단계)과 오늘 쓴 시간은 그대로
  function reset() { const o = S; S = fresh(); S.pin = o.pin; S.limit = o.limit; S.start = o.start; S.sound = o.sound; if (o.daily.date === S.daily.date) { S.daily.used = o.daily.used; S.daily.extra = o.daily.extra; } save(); }
  // 다른 곳(계정)에 보관된 데이터로 바꾼다
  function adopt(d) { S = normalize(d); backend.write(JSON.stringify(S)); }
  const DAILY_GOAL = 10, DAILY_BONUS = 20;
  // 다시 풀 문제: 처음에 틀린 문제의 유형 { a: 활동, i: 문제 자리, g: 세부 유형, n: 앞으로 한 번에 맞혀야 할 횟수 }
  const REVIEW_NEED = 2, REVIEW_MAX = 40;
  const sameKind = k => e => e.a === k.a && e.i === k.i && (e.g || '') === (k.g || '');
  const api = {
    get s() { return S; }, load, save, reset, adopt, hooks, backend, DAILY_GOAL, DAILY_BONUS, REVIEW_NEED,
    addCoins(n) { S.coins = Math.max(0, S.coins + n); save(); },
    owns(id) { return !!S.owned[id]; },
    // 문제 하나를 풀 때마다 부른다. 오늘의 약속을 방금 채웠으면 true
    countSolved() {
      api.rollDay();
      S.daily.count++; S.solved++;
      let hit = false;
      if (S.daily.count >= DAILY_GOAL && !S.daily.bonus) { S.daily.bonus = true; S.coins += DAILY_BONUS; hit = true; }
      save(); return hit;
    },
    // 처음에 틀린 문제를 다시 풀 목록에 담는다 (이미 있으면 맞혀야 할 횟수를 처음으로)
    missed(k) {
      const e = S.review.find(sameKind(k));
      if (e) e.n = REVIEW_NEED; else { S.review.push({ a: k.a, i: k.i, g: k.g || '', n: REVIEW_NEED }); if (S.review.length > REVIEW_MAX) S.review.shift(); }
      save();
    },
    // 복습에서 한 번에 맞혔을 때. 목록에서 빠졌으면 true
    mastered(k) {
      const j = S.review.findIndex(sameKind(k)); if (j < 0) return false;
      const out = --S.review[j].n <= 0; if (out) S.review.splice(j, 1);
      save(); return out;
    },
    // 날짜가 바뀌었으면 하루 기록을 새로 시작한다
    rollDay() { if (S.daily.date === today()) return false; S.daily = newDay(); return true; },
    // 오늘 남은 사용 시간(초). 제한이 없으면 Infinity
    timeLeft() { return S.limit > 0 ? (S.limit + S.daily.extra) * 60 - S.daily.used : Infinity; },
    stars(id) { return (S.stages[id] || {}).stars || 0; },
    setStars(id, n) { const o = S.stages[id] || (S.stages[id] = { stars: 0, plays: 0 }); o.plays++; if (n > o.stars) o.stars = n; save(); },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.State = api;
})(typeof window !== 'undefined' ? window : globalThis);
