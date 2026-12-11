/* 종이인형(페이퍼돌) 그림 엔진 — 모든 그림은 코드로 그린 오리지널 SVG.
   좌표계: viewBox 0 0 300 440. 레이어를 겹쳐서 옷/머리/액세서리를 갈아입힌다. */
(function (root) {
  let uid = 0;
  const INK = '#6b4a57';

  function shade(hex, p) {
    if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = p < 0 ? 0 : 255, a = Math.abs(p);
    r = Math.round(r + (t - r) * a); g = Math.round(g + (t - g) * a); b = Math.round(b + (t - b) * a);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const st = (c, w = 2.2) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const mirror = s => `<g transform="translate(300,0) scale(-1,1)">${s}</g>`;

  function star(cx, cy, R, fill, stroke) {
    const r = R * 0.45; let d = '';
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * Math.PI / 180, rad = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + (cx + rad * Math.cos(a)).toFixed(1) + ',' + (cy + rad * Math.sin(a)).toFixed(1);
    }
    return `<path d="${d}Z" fill="${fill}" ${stroke ? st(stroke, 1.6) : ''}/>`;
  }
  function sparkle(cx, cy, s, fill = '#fff', op = 1) {
    return `<path d="M${cx},${cy - s}Q${cx},${cy} ${cx + s},${cy}Q${cx},${cy} ${cx},${cy + s}Q${cx},${cy} ${cx - s},${cy}Q${cx},${cy} ${cx},${cy - s}Z" fill="${fill}" opacity="${op}"/>`;
  }
  function heart(cx, cy, s, fill, stroke) {
    return `<path d="M${cx},${cy + s * 0.9}C${cx - s * 1.7},${cy - s * 0.2} ${cx - s * 0.7},${cy - s * 1.3} ${cx},${cy - s * 0.35}C${cx + s * 0.7},${cy - s * 1.3} ${cx + s * 1.7},${cy - s * 0.2} ${cx},${cy + s * 0.9}Z" fill="${fill}" ${stroke ? st(stroke, 1.5) : ''}/>`;
  }
  function bow(cx, cy, s, fill, rot = 0, tails = false) {
    const dk = shade(fill, -0.3);
    const loop = `<path d="M0,0C${-s * 0.4},${-s} ${-s * 1.6},${-s} ${-s * 1.5},0C${-s * 1.6},${s} ${-s * 0.4},${s} 0,0Z" fill="${fill}" ${st(dk, 1.8)}/>`;
    const tail = tails ? `<path d="M0,0L${-s * 0.9},${s * 1.7}L${-s * 0.3},${s * 1.4}L${-s * 0.1},${s * 1.9}Z" fill="${fill}" ${st(dk, 1.8)}/>` : '';
    return `<g transform="translate(${cx},${cy}) rotate(${rot})">${tail}<g transform="scale(-1,1)">${tail}</g>${loop}<g transform="scale(-1,1)">${loop}</g><circle r="${s * 0.33}" fill="${shade(fill, 0.15)}" ${st(dk, 1.8)}/></g>`;
  }
  function flower(cx, cy, r, petal, center = '#ffd84d') {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = (i * 72 - 90) * Math.PI / 180;
      s += `<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="${r * 0.72}" fill="${petal}" ${st(shade(petal, -0.25), 1)}/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="${center}"/>`;
  }
  // 2차 곡선을 따라 물결(스캘럽) 장식
  function scallops(p0, c, p1, n, r, fill, stroke) {
    let s = '';
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0],
        y = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1];
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" ${st(stroke, 1.6)}/>`;
    }
    return s;
  }
  function grad(c1, c2, vertical = true) {
    const id = 'g' + (uid++);
    return { id: `url(#${id})`, def: `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>` };
  }

  /* ---------- 머리 ---------- */
  function hairBack(h) {
    const c = h.color, dk = shade(c, -0.35), S = st(dk);
    const g = grad(shade(c, 0.12), shade(c, -0.12));
    const cap = `<ellipse cx="150" cy="112" rx="74" ry="70" fill="${g.id}" ${S}/>`;
    let s = g.def;
    switch (h.style) {
      case 'long':
        s += `<path d="M78,112C54,190 58,290 82,338Q150,358 218,338C242,290 246,190 222,112Z" fill="${g.id}" ${S}/>` + cap; break;
      case 'wavy':
        s += `<path d="M78,112C50,160 72,200 56,240C44,280 70,300 62,334Q82,354 100,338Q117,356 134,340Q150,358 166,340Q183,356 200,338Q218,354 238,334C230,300 256,280 244,240C228,200 250,160 222,112Z" fill="${g.id}" ${S}/>` + cap; break;
      case 'bob':
        s += `<path d="M78,112C62,150 64,184 78,200Q98,212 114,196L186,196Q202,212 222,200C236,184 238,150 222,112Z" fill="${g.id}" ${S}/>` + cap; break;
      case 'twin': {
        const tail = `<path d="M94,92C48,98 32,160 46,222C52,250 42,270 36,284C66,280 88,252 90,214C92,178 86,150 102,126Z" fill="${g.id}" ${S}/><path d="M60,140Q52,190 62,236" fill="none" stroke="${shade(c, 0.3)}" stroke-width="3" opacity=".5" stroke-linecap="round"/>`;
        s += tail + mirror(tail) + cap; break;
      }
      case 'buns': {
        const b = `<circle cx="92" cy="58" r="26" fill="${g.id}" ${S}/><path d="M78,50Q92,40 106,52" fill="none" stroke="${shade(c, 0.3)}" stroke-width="3" opacity=".5" stroke-linecap="round"/>`;
        s += `<path d="M80,112C70,150 74,176 88,190L212,190C226,176 230,150 220,112Z" fill="${g.id}" ${S}/>` + b + mirror(b) + cap; break;
      }
      case 'pony':
        s += `<path d="M196,66C252,52 274,118 260,180C252,222 266,250 276,264C242,266 222,238 222,196C222,150 216,122 192,104Z" fill="${g.id}" ${S}/>` + cap; break;
      default: // braid, short
        s += cap;
    }
    return s;
  }
  function hairMid(h) { // 몸 앞, 얼굴 뒤 (땋은 머리)
    if (h.style !== 'braid') return '';
    const c = h.color, dk = shade(c, -0.35); let s = '';
    for (let i = 7; i >= 0; i--) {
      const x = 207 + i * 1.5, y = 152 + i * 22;
      s += `<ellipse cx="${x}" cy="${y}" rx="14" ry="15" transform="rotate(${i % 2 ? 24 : -24} ${x} ${y})" fill="${i % 2 ? c : shade(c, 0.1)}" ${st(dk, 2)}/>`;
    }
    s += `<path d="M206,330Q210,362 220,376Q230,360 230,330Z" fill="${c}" ${st(dk, 2)}/>`;
    return s + bow(218, 330, 9, h.tie || '#ff7fa8', 0);
  }
  function hairFront(h) {
    const c = h.color, dk = shade(c, -0.35), S = st(dk);
    const g = grad(shade(c, 0.18), c);
    let d;
    switch (h.bangs) {
      case 'side': d = 'M82,134C72,70 110,46 150,46C192,46 228,72 218,134C215,112 206,98 192,88C162,114 118,118 92,106C86,114 84,124 82,134Z'; break;
      case 'center': d = 'M82,134C72,70 110,46 150,46C192,46 228,72 218,134C212,106 190,86 150,70C110,86 88,106 82,134Z'; break;
      default: d = 'M82,134C72,70 110,46 150,46C192,46 228,72 218,134C214,114 206,102 197,96C188,110 170,112 160,99C150,112 129,113 117,99C104,106 90,114 82,134Z';
    }
    const lock = `<path d="M84,118C76,150 80,174 90,188C95,172 93,150 97,126Z" fill="${c}" ${S}/>`;
    let s = g.def + lock + mirror(lock) + `<path d="${d}" fill="${g.id}" ${S}/>`;
    s += `<path d="M110,72Q150,56 190,72" fill="none" stroke="#fff" stroke-width="6" opacity=".32" stroke-linecap="round"/>`;
    if (h.style === 'twin') s += bow(92, 100, 9, h.tie || '#ff7fa8', -20) + bow(208, 100, 9, h.tie || '#ff7fa8', 20);
    if (h.style === 'pony') s += bow(204, 78, 10, h.tie || '#ff7fa8', 35);
    return s;
  }

  /* ---------- 얼굴 ---------- */
  function eye(cx, cy, color, dir) {
    const g = grad(shade(color, -0.5), shade(color, 0.3));
    return g.def +
      `<ellipse cx="${cx}" cy="${cy}" rx="11" ry="14" fill="${g.id}" stroke="#3b2a35" stroke-width="1.4"/>` +
      `<ellipse cx="${cx}" cy="${cy + 1}" rx="5" ry="7" fill="#2a1c26" opacity=".7"/>` +
      `<circle cx="${cx - 4}" cy="${cy - 6}" r="4.3" fill="#fff"/><circle cx="${cx + 4}" cy="${cy + 7}" r="2.2" fill="#fff" opacity=".9"/>` +
      `<path d="M${cx - 13},${cy - 8}Q${cx},${cy - 20} ${cx + 13},${cy - 8}" fill="none" stroke="#3b2a35" stroke-width="3.2" stroke-linecap="round"/>` +
      `<path d="M${cx + dir * 12},${cy - 10}l${dir * 6},-4M${cx + dir * 13},${cy - 6}l${dir * 6},-1" fill="none" stroke="#3b2a35" stroke-width="2" stroke-linecap="round"/>`;
  }
  function face(cfg) {
    const mk = cfg.makeup || {}, skin = cfg.skin;
    const lips = mk.lips || shade(skin, -0.28), blush = mk.blush || '#ff9db0';
    let s = '';
    if (mk.shadow) s += `<ellipse cx="124" cy="113" rx="15" ry="8" fill="${mk.shadow}" opacity=".55"/><ellipse cx="176" cy="113" rx="15" ry="8" fill="${mk.shadow}" opacity=".55"/>`;
    s += eye(124, 128, cfg.eyes, -1) + eye(176, 128, cfg.eyes, 1);
    s += `<path d="M112,105Q124,99 135,104M165,104Q176,99 188,105" fill="none" stroke="${shade(cfg.hair.color, -0.3)}" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`;
    s += `<ellipse cx="106" cy="150" rx="12" ry="7" fill="${blush}" opacity="${mk.blush ? 0.7 : 0.45}"/><ellipse cx="194" cy="150" rx="12" ry="7" fill="${blush}" opacity="${mk.blush ? 0.7 : 0.45}"/>`;
    s += `<path d="M142,154Q150,164 158,154Q150,157 142,154Z" fill="${lips}" stroke="${shade(lips, -0.3)}" stroke-width="1.6" stroke-linejoin="round"/>`;
    if (mk.sticker) s += star(196, 140, 5, '#ffd84d') + sparkle(103, 138, 5, '#fff');
    return s;
  }

  /* ---------- 몸 ---------- */
  function body(cfg) {
    const k = cfg.skin, dk = shade(k, -0.3);
    const leg = (x1, x2) => `<path d="M${x1},250L${x2},386" stroke="${dk}" stroke-width="20" stroke-linecap="round"/><path d="M${x1},250L${x2},386" stroke="${k}" stroke-width="16" stroke-linecap="round"/>`;
    let legs = leg(139, 136) + leg(161, 164);
    if (cfg.tights) legs += `<path d="M139,262L136,386M161,262L164,386" stroke="${cfg.tights}" stroke-width="16" stroke-linecap="round" opacity=".92"/>`;
    const torso = `<rect x="141" y="168" width="18" height="30" rx="6" fill="${k}" ${st(dk, 2)}/>` +
      `<path d="M122,194Q150,186 178,194L172,250Q150,256 128,250Z" fill="${k}" ${st(dk, 2)}/>`;
    const inner = `<path d="M127,200Q150,210 173,200L171,250Q150,256 129,250Z" fill="#fff" ${st('#d9c3cf', 1.6)}/>` +
      `<path d="M126,244L174,244L179,280Q164,288 152,280L150,266L148,280Q136,288 121,280Z" fill="#fff" ${st('#d9c3cf', 1.6)}/>`;
    const arm = `<path d="M125,201Q106,226 101,262" fill="none" stroke="${dk}" stroke-width="19" stroke-linecap="round"/><path d="M125,201Q106,226 101,262" fill="none" stroke="${k}" stroke-width="15" stroke-linecap="round"/><circle cx="100" cy="266" r="9.5" fill="${k}" ${st(dk, 2)}/>`;
    return { legs, torso: torso + inner, arms: arm + mirror(arm) };
  }
  function head(cfg) {
    const k = cfg.skin, dk = shade(k, -0.3);
    return `<circle cx="85" cy="130" r="9" fill="${k}" ${st(dk, 2)}/><circle cx="215" cy="130" r="9" fill="${k}" ${st(dk, 2)}/>` +
      `<ellipse cx="150" cy="118" rx="66" ry="61" fill="${k}" ${st(dk, 2.2)}/>`;
  }

  /* ---------- 신발 ---------- */
  function shoes(sh) {
    if (!sh) return '';
    const c = sh.color, dk = shade(c, -0.35);
    const one = x => {
      switch (sh.type) {
        case 'boots': return `<path d="M${x - 11},352L${x + 11},352L${x + 12},384Q${x + 16},398 ${x},399Q${x - 18},399 ${x - 16},388Z" fill="${c}" ${st(dk)}/><path d="M${x - 11},356L${x + 11},356" stroke="${shade(c, 0.4)}" stroke-width="5"/>`;
        case 'glass': return `<path d="M${x - 16},392Q${x - 14},378 ${x},380Q${x + 16},380 ${x + 14},394Q${x},402 ${x - 16},392Z" fill="${c}" opacity=".75" ${st(dk, 1.8)}/>` + sparkle(x - 4, 386, 5, '#fff');
        case 'ballet': return `<ellipse cx="${x - 2}" cy="392" rx="15" ry="8.5" fill="${c}" ${st(dk)}/><path d="M${x - 9},380L${x + 7},366M${x + 7},380L${x - 9},366" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
        default: return `<ellipse cx="${x - 2}" cy="392" rx="15" ry="8.5" fill="${c}" ${st(dk)}/><path d="M${x - 10},383Q${x},377 ${x + 9},383" fill="none" ${st(dk, 3)}/><circle cx="${x - 1}" cy="380" r="2.2" fill="#ffe27a"/>`;
      }
    };
    return one(136) + `<g transform="translate(300,0) scale(-1,1)">${one(136)}</g>`;
  }

  /* ---------- 드레스 ---------- */
  const BODICE = 'M125,197Q138,208 150,201Q162,208 175,197L172,248Q150,255 128,248Z';
  function puff(c, dk) { const p = `<ellipse cx="119" cy="205" rx="16" ry="14" fill="${c}" ${st(dk)}/><path d="M108,214Q119,220 131,213" fill="none" ${st(dk, 1.6)}/>`; return p + mirror(p); }
  function dress(d) {
    if (!d) return { under: '', over: '' };
    const m = d.main, sub = d.sub || shade(m, 0.55), ac = d.accent || '#ffd84d', dk = shade(m, -0.35), S = st(dk);
    let under = '', over = '';
    switch (d.type) {
      case 'ballgown': {
        const g = grad(sub, shade(sub, 0.5)), g2 = grad(m, shade(m, 0.22));
        under = g.def + g2.def + scallops([48, 384], [150, 414], [252, 384], 12, 10, '#fff', shade(sub, -0.2)) +
          `<path d="M130,244C84,262 54,330 44,382Q150,410 256,382C246,330 216,262 170,244Z" fill="${g.id}" ${st(shade(sub, -0.3))}/>`;
        const panel = `<path d="M130,244C84,262 54,330 44,382Q78,394 108,398C110,340 128,292 150,256Z" fill="${g2.id}" ${S}/><path d="M92,300Q84,340 82,384M112,286Q100,340 98,392" fill="none" stroke="${dk}" stroke-width="1.4" opacity=".35"/>`;
        under += panel + mirror(panel);
        under += sparkle(150, 320, 7, ac) + sparkle(138, 358, 5, ac) + sparkle(163, 372, 6, ac) + sparkle(150, 392, 4, ac);
        under += `<path d="${BODICE}" fill="${m}" ${S}/><path d="M128,240Q150,248 172,240L172,250Q150,257 128,250Z" fill="${ac}" ${st(shade(ac, -0.3), 1.6)}/>`;
        under += heart(150, 216, 5, ac, shade(ac, -0.3));
        over = puff(shade(m, 0.2), dk);
        break;
      }
      case 'aline': {
        under = `<path d="M129,244C108,270 94,306 86,334Q150,354 214,334C206,306 192,270 171,244Z" fill="${m}" ${S}/>` +
          `<path d="M90,320Q150,340 210,320L214,334Q150,354 86,334Z" fill="${sub}" ${S}/>` +
          `<path d="M124,196Q150,206 176,196L172,248Q150,255 128,248Z" fill="${m}" ${S}/>` +
          `<path d="M150,202Q138,194 127,197Q128,212 146,211Z" fill="#fff" ${st('#d9c3cf', 1.6)}/><path d="M150,202Q162,194 173,197Q172,212 154,211Z" fill="#fff" ${st('#d9c3cf', 1.6)}/>` +
          `<circle cx="150" cy="222" r="3" fill="${ac}"/><circle cx="150" cy="234" r="3" fill="${ac}"/>` +
          `<path d="M129,242Q150,250 171,242L172,250Q150,258 128,250Z" fill="${sub}" ${S}/>` + flower(112, 300, 5, '#fff', ac) + flower(186, 306, 5, '#fff', ac) + flower(150, 296, 4, '#fff', ac);
        const cap = `<path d="M112,196Q124,190 134,198Q128,214 110,212Z" fill="${shade(m, 0.2)}" ${S}/>`;
        over = cap + mirror(cap);
        break;
      }
      case 'frill': {
        const tier = (y0, w0, y1, w1, col) => scallops([150 - w1, y1], [150, y1 + 14], [150 + w1, y1], Math.round(w1 / 9), 7, shade(col, 0.35), shade(col, -0.3)) +
          `<path d="M${150 - w0},${y0}Q150,${y0 - 6} ${150 + w0},${y0}L${150 + w1},${y1}Q150,${y1 + 14} ${150 - w1},${y1}Z" fill="${col}" ${st(shade(col, -0.3))}/>`;
        under = tier(318, 54, 362, 72, m) + tier(280, 38, 322, 56, sub) + tier(244, 22, 284, 40, m) +
          `<path d="${BODICE}" fill="${m}" ${S}/>` + bow(150, 206, 8, ac, 0, true);
        const fr = `<path d="M110,198Q120,188 134,196Q132,210 122,212Q112,214 108,208Z" fill="${sub}" ${st(shade(sub, -0.3))}/>`;
        over = fr + mirror(fr);
        break;
      }
      case 'tutu': {
        under = `<path d="M124,246Q80,262 66,304Q88,318 108,306Q128,322 150,308Q172,322 192,306Q212,318 234,304Q220,262 176,246Z" fill="${sub}" opacity=".9" ${st(shade(sub, -0.25), 1.8)}/>` +
          `<path d="M126,244Q92,256 82,288Q100,298 116,288Q134,300 150,290Q166,300 184,288Q200,298 218,288Q208,256 174,244Z" fill="${shade(m, 0.35)}" opacity=".92" ${st(shade(m, -0.1), 1.8)}/>` +
          `<path d="${BODICE}" fill="${m}" ${S}/>` + star(150, 222, 8, ac, shade(ac, -0.3)) +
          star(104, 282, 5, ac) + star(196, 282, 5, ac) + star(128, 296, 4, ac) + star(172, 296, 4, ac) + sparkle(150, 276, 5, '#fff') +
          `<path d="M128,242Q150,250 172,242L172,249Q150,257 128,249Z" fill="${ac}" ${st(shade(ac, -0.3), 1.4)}/>`;
        const strap = `<path d="M130,198L134,188" stroke="${m}" stroke-width="5" stroke-linecap="round"/>`;
        over = strap + mirror(strap);
        break;
      }
      case 'hanbok': {
        const g = grad(m, shade(m, 0.25));
        under = g.def + `<path d="M124,214C96,250 68,330 58,386Q150,410 242,386C232,330 204,250 176,214Z" fill="${g.id}" ${S}/>` +
          `<path d="M66,364Q150,388 234,364" fill="none" stroke="${ac}" stroke-width="5" stroke-dasharray="2 7" stroke-linecap="round"/>` +
          `<path d="M110,280Q100,330 96,392M190,280Q200,330 204,392M150,262L150,400" fill="none" stroke="${dk}" stroke-width="1.4" opacity=".3"/>` +
          `<path d="M121,192L150,200L179,192L183,226Q150,236 117,226Z" fill="${sub}" ${st(shade(sub, -0.3))}/>` +
          `<path d="M132,188L154,222" stroke="${shade(sub, -0.3)}" stroke-width="10" stroke-linecap="round"/><path d="M132,188L154,222" stroke="${ac2(d)}" stroke-width="7" stroke-linecap="round"/><path d="M134,187L154,218" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` +
          `<path d="M168,188L151,214" stroke="${shade(sub, -0.3)}" stroke-width="10" stroke-linecap="round"/><path d="M168,188L151,214" stroke="${ac2(d)}" stroke-width="7" stroke-linecap="round"/><path d="M166,187L151,210" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` +
          `<path d="M156,222Q150,262 140,296" fill="none" stroke="${ac2(d)}" stroke-width="8" stroke-linecap="round"/><path d="M156,222Q162,250 164,272" fill="none" stroke="${ac2(d)}" stroke-width="8" stroke-linecap="round"/><circle cx="156" cy="222" r="6" fill="${ac2(d)}" ${st(shade(ac2(d), -0.3), 1.4)}/>`;
        const sl = `<path d="M119,191C96,204 84,240 88,266L113,270C113,246 123,226 136,210Z" fill="${sub}" ${st(shade(sub, -0.3))}/><path d="M88,254L88,266L113,270L113,258Z" fill="${ac2(d)}" ${st(shade(ac2(d), -0.3), 1.4)}/>`;
        over = sl + mirror(sl);
        break;
      }
    }
    return { under, over };
  }
  const ac2 = d => d.ribbon || '#e8456b';

  /* ---------- 액세서리 ---------- */
  function accBack(list) {
    let s = '';
    if (list.includes('wings')) {
      const w = `<ellipse cx="88" cy="222" rx="52" ry="30" transform="rotate(-28 88 222)" fill="#d9f4ff" opacity=".8" ${st('#8fd0ea', 2)}/><ellipse cx="98" cy="270" rx="34" ry="20" transform="rotate(24 98 270)" fill="#f0e2ff" opacity=".8" ${st('#b99be0', 2)}/>`;
      s += w + mirror(w);
    }
    return s;
  }
  function accNeck(list) {
    let s = '';
    if (list.includes('necklace')) s += `<path d="M135,190Q150,207 165,190" fill="none" stroke="#f2b632" stroke-width="2.6" stroke-linecap="round"/>` + heart(150, 203, 5, '#ff6f91', '#c94368');
    if (list.includes('pearls')) { for (let i = 0; i <= 6; i++) { const t = i / 6, x = 135 + 30 * t, y = 190 + 4 * 15 * t * (1 - t); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="#fff" ${st('#c9b8c6', 1)}/>`; } }
    return s;
  }
  function accHead(list, cfg) {
    let s = '';
    if (list.includes('hairband')) s += `<path d="M86,104C92,36 208,36 214,104" fill="none" stroke="${shade(cfg.accColor || '#ff7fa8', -0.3)}" stroke-width="11" stroke-linecap="round"/><path d="M86,104C92,36 208,36 214,104" fill="none" stroke="${cfg.accColor || '#ff7fa8'}" stroke-width="7.5" stroke-linecap="round"/>` + bow(196, 60, 12, cfg.accColor || '#ff7fa8', 35);
    if (list.includes('flowercrown')) { const pts = [[98, 76, '#ffb3c7'], [120, 58, '#fff'], [150, 50, '#ffc86b'], [180, 58, '#fff'], [202, 76, '#ffb3c7']]; s += `<path d="M90,92C100,40 200,40 210,92" fill="none" stroke="#6dbf73" stroke-width="5" stroke-linecap="round"/>`; pts.forEach(p => s += flower(p[0], p[1], 8, p[2])); }
    if (list.includes('tiara')) s += `<path d="M122,74Q150,62 178,74L183,50L167,62L150,32L133,62L117,50Z" fill="#ffd84d" ${st('#c8921d', 2)}/><circle cx="150" cy="50" r="5" fill="#ff6f91" ${st('#c94368', 1.2)}/><circle cx="131" cy="66" r="3" fill="#7fd6ff"/><circle cx="169" cy="66" r="3" fill="#7fd6ff"/>` + sparkle(150, 26, 5, '#fff');
    if (list.includes('bigbow')) s += bow(150, 52, 17, cfg.accColor || '#ff7fa8', 0);
    if (list.includes('starpin')) s += star(200, 86, 10, '#ffd84d', '#c8921d') + star(186, 70, 5, '#fff3b0', '#c8921d');
    return s;
  }
  function accHand(list) {
    let s = '';
    if (list.includes('wand')) s += `<path d="M198,276L226,200" stroke="#b9805a" stroke-width="5" stroke-linecap="round"/>` + star(229, 190, 17, '#ffd84d', '#c8921d') + sparkle(250, 172, 6, '#fff') + sparkle(212, 170, 4, '#ffe9a8') + `<circle cx="199" cy="266" r="9.5" fill="${'SKIN'}" ${st('SKIND', 2)}/>`;
    return s;
  }

  /* ---------- 조립 ---------- */
  function inner(cfg) {
    const acc = cfg.acc || [], b = body(cfg), d = dress(cfg.dress);
    return hairBack(cfg.hair) + accBack(acc) + b.legs + shoes(cfg.shoes) + b.torso + d.under + b.arms + d.over +
      accNeck(acc) + hairMid(cfg.hair) + head(cfg) + face(cfg) + hairFront(cfg.hair) + accHead(acc, cfg) +
      accHand(acc).replace('SKIND', shade(cfg.skin, -0.3)).replace('SKIN', cfg.skin);
  }
  function draw(cfg, opt = {}) {
    const vb = opt.viewBox || '0 0 300 440';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${opt.attrs || ''}>${opt.shadow === false ? '' : '<ellipse cx="150" cy="402" rx="78" ry="10" fill="#000" opacity=".08"/>'}${inner(cfg)}</svg>`;
  }

  const api = { draw, inner, shade, star, sparkle, heart, bow, flower };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Doll = api;
})(typeof window !== 'undefined' ? window : globalThis);
