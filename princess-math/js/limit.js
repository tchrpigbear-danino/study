/* 하루 사용 시간. 화면이 켜져 있는 동안만 세고, 부모님이 정한 시간을 다 쓰면 '오늘은 여기까지' 화면만 보인다.
   풀던 판은 끝까지 풀 수 있고(결과 화면까지), 그다음부터 막힌다. */
(function (root) {
  const St = root.State, A = root.App;
  const FREE = ['timeup', 'result'];        // 시간이 끝나도 볼 수 있는 화면
  const STAY = ['timeup', 'quiz', 'result']; // 시간이 끝나는 순간 쫓아내지 않는 화면
  let last = Date.now(), unsaved = 0, warned = false;
  const over = () => St.timeLeft() <= 0;
  const allow = name => !over() || FREE.includes(name);
  const mins = sec => Math.max(0, Math.ceil(sec / 60));
  const badge = () => { const l = St.timeLeft(); return l === Infinity ? '' : `남은 시간 ${mins(l)}분`; };
  const flush = () => { if (unsaved) { unsaved = 0; St.save(); } };

  // 1초마다 불린다. sec를 주면 그만큼 지난 것으로 친다(점검용)
  function tick(sec) {
    const now = Date.now(), dt = typeof sec === 'number' ? sec : Math.min(5, Math.max(0, Math.round((now - last) / 1000))); last = now;
    const name = A.cur && A.cur.name; if (!name) return;
    if (St.rollDay()) { warned = false; unsaved = 0; St.save(); if (name === 'timeup') { A.show('home'); return; } }
    if (dt && name !== 'timeup' && document.visibilityState !== 'hidden') { St.s.daily.used += dt; unsaved += dt; if (unsaved >= 20) flush(); }
    const l = St.timeLeft();
    if (l <= 0) { if (!STAY.includes(name) && !A.modalOpen) { flush(); root.Sfx.play('pop'); A.show('timeup'); } }
    else if (l <= 60 && !warned) { warned = true; A.toast('놀이 시간이 1분 남았어요.'); }
    else if (l > 60) warned = false;
    const el = A.$('#timeleft'); if (el) el.textContent = badge();
  }
  function start() {
    last = Date.now(); setInterval(tick, 1000);
    document.addEventListener('visibilitychange', () => { last = Date.now(); if (document.visibilityState === 'hidden') flush(); });
    root.addEventListener('pagehide', flush);
  }
  root.Limit = { over, allow, badge, mins, tick, start, flush };
})(typeof window !== 'undefined' ? window : globalThis);
