/* 저장 데이터: 코인, 산 물건, 공주별 차림, 단계 기록 — 이 기기 안(localStorage)에만 저장 */
(function (root) {
  const KEY = 'princessMath.v1';
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const fresh = () => ({ v: 1, coins: 30, princess: null, owned: {}, looks: {}, stages: {}, daily: { date: today(), count: 0, bonus: false }, sound: true, openAll: false, solved: 0 });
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
    if (!s.daily || s.daily.date !== today()) s.daily = { date: today(), count: 0, bonus: false };
    return s;
  }
  function load() {
    let d = null;
    try { d = JSON.parse(backend.read()); } catch (e) { d = null; }
    S = normalize(d);
    return S;
  }
  function save() { S.t = Date.now(); backend.write(JSON.stringify(S)); if (hooks.onSave) hooks.onSave(); }
  function reset() { S = fresh(); save(); }
  // 다른 곳(계정)에 보관된 데이터로 바꾼다
  function adopt(d) { S = normalize(d); backend.write(JSON.stringify(S)); }
  const DAILY_GOAL = 10, DAILY_BONUS = 20;
  const api = {
    get s() { return S; }, load, save, reset, adopt, hooks, backend, DAILY_GOAL, DAILY_BONUS,
    addCoins(n) { S.coins = Math.max(0, S.coins + n); save(); },
    owns(id) { return !!S.owned[id]; },
    // 문제 하나를 풀 때마다 부른다. 오늘의 약속을 방금 채웠으면 true
    countSolved() {
      if (S.daily.date !== today()) S.daily = { date: today(), count: 0, bonus: false };
      S.daily.count++; S.solved++;
      let hit = false;
      if (S.daily.count >= DAILY_GOAL && !S.daily.bonus) { S.daily.bonus = true; S.coins += DAILY_BONUS; hit = true; }
      save(); return hit;
    },
    stars(id) { return (S.stages[id] || {}).stars || 0; },
    setStars(id, n) { const o = S.stages[id] || (S.stages[id] = { stars: 0, plays: 0 }); o.plays++; if (n > o.stars) o.stars = n; save(); },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.State = api;
})(typeof window !== 'undefined' ? window : globalThis);
