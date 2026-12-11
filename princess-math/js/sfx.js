/* 효과음(직접 합성한 짧은 소리)과 문제 읽어 주기 */
(function (root) {
  let ctx = null;
  const on = () => root.State.s.sound;
  function ac() {
    if (!ctx) { const C = root.AudioContext || root.webkitAudioContext; if (!C) return null; try { ctx = new C(); } catch (e) { return null; } }
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });
    return ctx;
  }
  function tone(freq, t0, dur, type = 'sine', vol = .16) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .05);
  }
  const SOUNDS = {
    tap: () => tone(660, 0, .07, 'triangle', .08),
    good: () => { tone(784, 0, .14); tone(988, .1, .14); tone(1319, .2, .3); },
    bad: () => { tone(300, 0, .16, 'triangle', .12); tone(240, .13, .24, 'triangle', .12); },
    coin: () => { tone(1319, 0, .08, 'square', .06); tone(1760, .07, .22, 'square', .06); },
    pop: () => tone(520, 0, .09, 'sine', .12),
    fanfare: () => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .13, i === 5 ? .5 : .16, 'triangle', .14)); },
  };
  function play(name) { if (!on()) return; try { SOUNDS[name] && SOUNDS[name](); } catch (e) { /* 소리 없이 계속 */ } }
  let reader = null; // 다른 읽어 주기 기능(cloud.js)이 있으면 그것을 먼저 쓴다
  function speak(text) {
    if (reader) { try { reader(text); return true; } catch (e) { /* 아래 기본 기능으로 */ } }
    try {
      const sy = root.speechSynthesis; if (!sy || !root.SpeechSynthesisUtterance) return false;
      sy.cancel();
      const u = new root.SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; u.rate = .9; u.pitch = 1.15;
      sy.speak(u); return true;
    } catch (e) { return false; }
  }
  root.Sfx = { play, speak, canSpeak: () => !!reader || !!(root.speechSynthesis && root.SpeechSynthesisUtterance), setReader(fn) { reader = fn; } };
})(typeof window !== 'undefined' ? window : globalThis);
