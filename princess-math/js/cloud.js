/* Claude 아티팩트로 열었을 때만 켜지는 기능 (그 밖의 곳에서는 아무 일도 하지 않는다)
   1) 저장 데이터를 내 계정에 보관 — 브라우저 저장소가 지워지거나 기기를 바꿔도 이어서 할 수 있다
   2) 문제를 Claude 목소리로 읽어 주기 */
(function (root) {
  const St = root.State, A = root.App, Sfx = root.Sfx;
  if (!root.claude || typeof root.claude.use !== 'function') return;
  let ref = null, ready = false, writing = false, timer = null, sent = '';

  // 계정에 올리기: 한 번에 하나씩, 바뀌었을 때만, 연달아 바뀌면 모아서 한 번
  async function push() {
    if (!ref || !ready || writing) return;
    const json = JSON.stringify(St.s); if (json === sent) return;
    writing = true;
    try { await ref.set({ json, t: St.s.t || Date.now() }); sent = json; }
    catch (e) { if (e && e.code !== 'unavailable') ref = null; } // 쓸 수 없는 곳이면 이 기기 저장만 쓴다
    writing = false;
    if (ref && JSON.stringify(St.s) !== sent) schedule();
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(push, 1500); }
  St.hooks.onSave = schedule;

  // 계정에 보관된 것을 읽어, 더 최근 것을 쓴다. 확인된 답이 오기 전에는 절대 올리지 않는다
  function settle(snap) {
    const d = snap.exists ? snap.data() : null; let cloud = null;
    try { cloud = d && d.json ? JSON.parse(d.json) : null; } catch (e) { cloud = null; }
    const local = St.s, started = !!local.princess;
    if (cloud && cloud.v === 1 && (!started || (cloud.t || 0) > (local.t || 0))) {
      St.adopt(cloud); sent = JSON.stringify(St.s);
      const cur = A.cur && A.cur.name;
      if (cur === 'pick' || cur === 'home' || cur === 'map') A.show(St.s.princess ? (cur === 'pick' ? 'home' : cur) : 'pick', { first: !St.s.princess });
      else A.setCoins();
    }
    ready = true;
    if (St.s.princess) schedule(); // 이 기기 것이 더 최근이면 올려 둔다
  }
  (async () => {
    try {
      const [db, user] = await Promise.all([root.claude.use('db'), root.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      ref = db.doc('data/users/' + id + '/save');
      let done = false, stop = null;
      stop = ref.onSnapshot(snap => {
        if (done || snap.metadata.fromCache) return; // 확인되지 않은 사본은 기다린다
        done = true; setTimeout(() => stop && stop(), 0); settle(snap);
      }, () => { done = true; ref = null; });
    } catch (e) { ref = null; }
  })();
  (async () => {
    try {
      const tts = await root.claude.use('tts'); if (!tts) return;
      Sfx.setReader(text => { tts.speak(text, { language: 'ko' }).catch(() => { }); });
    } catch (e) { /* 읽어 주기 없이 계속 */ }
  })();
})(typeof window !== 'undefined' ? window : globalThis);
