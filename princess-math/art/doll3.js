/* 종이인형 그림 엔진 v3 — 피규어풍 비율(약 2.7등신: 큰 머리·큰 눈·작은 몸) + 화려한 의상.
   모든 그림은 코드로 그린 오리지널 SVG. 좌표계: viewBox 0 0 320 430.
   머리 부품은 HEAD(), 몸·옷 부품은 BODY() 변환 안에서 예전 좌표(0 0 320 580)로 그린다. */
(function (root) {
  let uid = 0;
  function shade(hex, p) {
    if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = p < 0 ? 0 : 255, a = Math.abs(p);
    r = Math.round(r + (t - r) * a); g = Math.round(g + (t - g) * a); b = Math.round(b + (t - b) * a);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const st = (c, w = 2) => `stroke="${c}" stroke-width="${(w * .62).toFixed(2)}" stroke-opacity=".8" stroke-linejoin="round" stroke-linecap="round"`;
  const mirror = s => `<g transform="translate(320,0) scale(-1,1)">${s}</g>`;
  const f1 = n => n.toFixed(1);

  function star(cx, cy, R, fill, stroke) {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = (-90 + i * 36) * Math.PI / 180, rad = i % 2 ? R * 0.45 : R; d += (i ? 'L' : 'M') + f1(cx + rad * Math.cos(a)) + ',' + f1(cy + rad * Math.sin(a)); }
    return `<path d="${d}Z" fill="${fill}" ${stroke ? st(stroke, 1.3) : ''}/>`;
  }
  function sparkle(cx, cy, s, fill = '#fff', op = 1) {
    return `<path d="M${cx},${cy - s}Q${cx},${cy} ${cx + s},${cy}Q${cx},${cy} ${cx},${cy + s}Q${cx},${cy} ${cx - s},${cy}Q${cx},${cy} ${cx},${cy - s}Z" fill="${fill}" opacity="${op}"/>`;
  }
  function heart(cx, cy, s, fill, stroke) {
    return `<path d="M${cx},${cy + s * 0.9}C${cx - s * 1.7},${cy - s * 0.2} ${cx - s * 0.7},${cy - s * 1.3} ${cx},${cy - s * 0.35}C${cx + s * 0.7},${cy - s * 1.3} ${cx + s * 1.7},${cy - s * 0.2} ${cx},${cy + s * 0.9}Z" fill="${fill}" ${stroke ? st(stroke, 1.3) : ''}/>`;
  }
  function bow(cx, cy, s, fill, rot = 0, tails = false) {
    const dk = shade(fill, -0.3);
    const loop = `<path d="M0,0C${-s * 0.4},${-s} ${-s * 1.6},${-s} ${-s * 1.5},0C${-s * 1.6},${s} ${-s * 0.4},${s} 0,0Z" fill="${fill}" ${st(dk, 1.5)}/>`;
    const tail = tails ? `<path d="M0,0L${-s * 0.9},${s * 1.9}L${-s * 0.3},${s * 1.5}L${-s * 0.1},${s * 2.1}Z" fill="${fill}" ${st(dk, 1.5)}/>` : '';
    return `<g transform="translate(${cx},${cy}) rotate(${rot})">${tail}<g transform="scale(-1,1)">${tail}</g>${loop}<g transform="scale(-1,1)">${loop}</g><circle r="${s * 0.33}" fill="${shade(fill, 0.2)}" ${st(dk, 1.5)}/></g>`;
  }
  function flower(cx, cy, r, petal, center = '#ffd84d') {
    let s = '';
    for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; s += `<circle cx="${f1(cx + r * Math.cos(a))}" cy="${f1(cy + r * Math.sin(a))}" r="${f1(r * 0.72)}" fill="${petal}" ${st(shade(petal, -0.25), 0.8)}/>`; }
    return s + `<circle cx="${cx}" cy="${cy}" r="${f1(r * 0.55)}" fill="${center}"/>`;
  }
  function snowflake(cx, cy, r, c = '#fff', w = 1.6) {
    let d = '';
    for (let i = 0; i < 6; i++) { const a = i * 60 * Math.PI / 180, x = Math.cos(a), y = Math.sin(a), px = -y, py = x; d += `M${f1(cx)},${f1(cy)}L${f1(cx + r * x)},${f1(cy + r * y)}M${f1(cx + r * .6 * x + r * .25 * px)},${f1(cy + r * .6 * y + r * .25 * py)}L${f1(cx + r * .42 * x)},${f1(cy + r * .42 * y)}L${f1(cx + r * .6 * x - r * .25 * px)},${f1(cy + r * .6 * y - r * .25 * py)}`; }
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  function apple(cx, cy, r, c = '#e23b4e') {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" ${st(shade(c, -0.35), 1)}/><path d="M${cx},${cy - r}q${r * .2},${-r * .9} ${r * .9},${-r * .8}q${-r * .1},${r * .7} ${-r * .9},${r * .8}Z" fill="#6dbf73"/><circle cx="${cx - r * .35}" cy="${cy - r * .3}" r="${r * .22}" fill="#fff" opacity=".7"/>`;
  }
  function leaf(cx, cy, s, rot, c = '#6dbf73') {
    return `<path transform="translate(${cx},${cy}) rotate(${rot})" d="M0,0C${s * .6},${-s * .6} ${s * 1.5},${-s * .5} ${s * 2},0C${s * 1.5},${s * .5} ${s * .6},${s * .6} 0,0Z" fill="${c}" ${st(shade(c, -0.3), 1)}/>`;
  }
  function bell(cx, cy, r, c = '#7a8cf0') { // 라푼젤(들상추) 꽃
    return star(cx, cy, r, c, shade(c, -0.3)) + `<circle cx="${cx}" cy="${cy}" r="${r * .28}" fill="#fff6c4"/>`;
  }
  function motif(type, x, y, s, c) {
    switch (type) {
      case 'snow': return snowflake(x, y, s, c || '#fff');
      case 'apple': return apple(x, y, s * .7, c || '#e23b4e');
      case 'bell': return bell(x, y, s, c || '#7a8cf0');
      case 'flower': return flower(x, y, s * .6, c || '#fff');
      case 'heart': return heart(x, y, s * .6, c || '#ff6f91');
      case 'leaf': return leaf(x - s, y, s, -20, c || '#6dbf73');
      default: return star(x, y, s, c || '#ffd84d', shade(c || '#ffd84d', -0.3));
    }
  }
  function qpt(p0, c, p1, t) { return [(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]]; }
  function scallops(p0, c, p1, n, r, fill, stroke) {
    let s = '';
    for (let i = 0; i <= n; i++) { const p = qpt(p0, c, p1, i / n); s += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${fill}" ${st(stroke, 1.3)}/>`; }
    return s;
  }
  function dots(p0, c, p1, n, r, fill) { let s = ''; for (let i = 0; i <= n; i++) { const p = qpt(p0, c, p1, i / n); s += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${fill}"/>`; } return s; }
  function grad(c1, c2, vertical = true, c3) {
    const id = 'd' + (uid++);
    return { id: `url(#${id})`, def: `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}"><stop offset="0" stop-color="${c1}"/>${c3 ? `<stop offset=".5" stop-color="${c3}"/>` : ''}<stop offset="1" stop-color="${c2}"/></linearGradient></defs>` };
  }
  function cubic(P, t) { const u = 1 - t; return [u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0], u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]]; }
  // 곡선을 따라 땋은 머리 그리기
  function braidAlong(segs, counts, r0, r1, c, tie) {
    const pts = [];
    segs.forEach((P, k) => { for (let i = 0; i < counts[k]; i++) pts.push(cubic(P, i / counts[k])); });
    pts.push(cubic(segs[segs.length - 1], 1));
    const dk = shade(c, -0.32), lt = shade(c, 0.18), n = pts.length; let s = '';
    const tan = i => { const q = pts[Math.min(i + 1, n - 1)], o = pts[Math.max(i - 1, 0)], l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1; return [(q[0] - o[0]) / l, (q[1] - o[1]) / l]; };
    const last = pts[n - 1], tl = tan(n - 1), ang = Math.atan2(tl[1], tl[0]) * 180 / Math.PI;
    s += `<g transform="translate(${f1(last[0])},${f1(last[1])}) rotate(${f1(ang)})"><path d="M-2,-${r1 * .8}Q24,-${r1 + 5} 38,0Q24,${r1 + 5} -2,${r1 * .8}Z" fill="${c}" ${st(dk, 1.5)}/><path d="M4,0Q18,-3 30,0" fill="none" stroke="${lt}" stroke-width="1.6" stroke-linecap="round"/></g>`;
    for (let i = n - 1; i >= 0; i--) {
      const p = pts[i], t = tan(i), r = r0 + (r1 - r0) * i / (n - 1), nx = -t[1], ny = t[0];
      [1, -1].forEach((sd, k) => {
        const side = (i % 2 ? sd : -sd), cx = p[0] + nx * side * r * .42, cy = p[1] + ny * side * r * .42;
        const vx = -t[0] * .62 + nx * side * .78, vy = -t[1] * .62 + ny * side * .78, rot = Math.atan2(vy, vx) * 180 / Math.PI;
        s += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(r * .86)}" ry="${f1(r * .5)}" transform="rotate(${f1(rot)} ${f1(cx)} ${f1(cy)})" fill="${k ? c : lt}" ${st(dk, 1.4)}/>`;
      });
    }
    if (tie) s += bow(last[0], last[1], r1 * .95, tie, ang + 90);
    return s;
  }
  // 치마·머리의 입체감(가운데 밝고 양옆 어둡게)
  function vol(d) {
    const id = 'v' + (uid++);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".17"/><stop offset=".3" stop-color="#fff" stop-opacity=".2"/><stop offset=".58" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs><path d="${d}" fill="url(#${id})"/>`;
  }

  const hl = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".32"/>`;

  /* ---------- 머리 ---------- */
  function hairBack(h) {
    const c = h.color, dk = shade(c, -0.32), S = st(dk);
    const g = grad(shade(c, 0.14), shade(c, -0.14));
    const cap = `<ellipse cx="160" cy="84" rx="52" ry="50" fill="${g.id}" ${S}/>`;
    let s = g.def;
    switch (h.style) {
      case 'long':
        s += `<path d="M110,84C98,130 106,190 120,232Q160,244 200,232C214,190 222,130 210,84Z" fill="${g.id}" ${S}/><path d="M128,140Q124,190 132,230M192,140Q196,190 188,230M160,140L160,238" fill="none" stroke="${shade(c, 0.35)}" stroke-width="2" opacity=".35" stroke-linecap="round"/>` + cap; break;
      case 'wavy':
        s += `<path d="M110,84C88,116 104,146 92,176C82,206 102,228 96,258Q111,272 126,260Q143,274 160,262Q177,274 194,260Q209,272 224,258C218,228 238,206 228,176C216,146 232,116 210,84Z" fill="${g.id}" ${S}/><path d="M110,140Q102,176 110,206Q116,232 108,250M210,140Q218,176 210,206Q204,232 212,250" fill="none" stroke="${shade(c, 0.35)}" stroke-width="2" opacity=".4" stroke-linecap="round"/>` + cap; break;
      case 'updo':
        s += `<circle cx="160" cy="34" r="25" fill="${g.id}" ${S}/><path d="M142,26Q160,12 178,26M144,40Q160,28 176,40" fill="none" stroke="${shade(c, 0.35)}" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>` + cap; break;
      case 'bob':
        s += `<path d="M110,84C98,112 100,136 110,150Q124,160 136,148L184,148Q196,160 210,150C220,136 222,112 210,84Z" fill="${g.id}" ${S}/>` + cap; break;
      default: s += cap; // sidepony, longbraid, twinbraid
    }
    return s;
  }
  function hairMid(h) { // 화면 좌표(0 0 320 430)로 그림
    const c = h.color, dk = shade(c, -0.32), tie = h.tie || '#ff7fa8';
    if (h.style === 'longbraid')
      return braidAlong([[[219, 146], [262, 216], [240, 320], [264, 378]], [[264, 378], [272, 422], [176, 426], [100, 408]]], [19, 11], 14, 9, c, tie);
    if (h.style === 'twinbraid') { const b = braidAlong([[[104, 150], [88, 190], [96, 240], [86, 290]]], [11], 11, 8, c, tie); return b + mirror(b); }
    if (h.style === 'sidepony') {
      const g = grad(shade(c, 0.14), shade(c, -0.14));
      return g.def + `<path d="M212,144C246,164 258,222 246,274C240,308 252,328 262,342C230,344 210,318 212,280C214,238 218,198 204,160Z" fill="${g.id}" ${st(dk)}/><path d="M228,186Q240,236 228,290M240,214Q246,250 238,300" fill="none" stroke="${shade(c, 0.35)}" stroke-width="2.6" opacity=".45" stroke-linecap="round"/>` + bow(220, 158, 11, tie, 30, true);
    }
    return '';
  }
  function hairFront(h) {
    const c = h.color, dk = shade(c, -0.32), S = st(dk), g = grad(shade(c, 0.2), c);
    let d;
    switch (h.bangs) {
      case 'side': d = 'M112,98C106,46 136,34 160,34C186,34 214,46 208,98C206,82 200,72 190,64C170,86 136,88 120,78C116,84 113,92 112,98Z'; break;
      case 'center': d = 'M112,98C106,46 136,34 160,34C186,34 214,46 208,98C205,84 192,72 160,62C128,72 115,84 112,98Z'; break;
      default: d = 'M112,98C106,46 136,34 160,34C186,34 214,46 208,98C206,82 200,74 194,70C188,80 174,82 168,72C160,82 146,82 140,72C130,78 118,84 112,98Z';
    }
    const lock = `<path d="M114,86C107,110 109,130 117,144C122,130 120,110 124,94Z" fill="${c}" ${S}/>`;
    return g.def + lock + mirror(lock) + `<path d="${d}" fill="${g.id}" ${S}/><path d="M128,54Q160,38 192,54" fill="none" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round"/><path d="M140,62Q160,54 180,62" fill="none" stroke="#fff" stroke-width="2.4" opacity=".3" stroke-linecap="round"/>`;
  }

  /* ---------- 얼굴 ---------- */
  // 공주마다 다른 얼굴: 얼굴형 · 눈매 · 눈썹 · 코 · 입 · 볼터치
  const FACES = {
    oval: 'M118,86C116,44 204,44 202,86C202,114 184,137 160,139C136,137 118,114 118,86Z',
    round: 'M115,86C113,44 207,44 205,86C205,121 188,137 160,137C132,137 115,121 115,86Z',
    heart: 'M116,84C114,44 206,44 204,84C204,108 180,131 160,139C140,131 116,108 116,84Z',
    soft: 'M116,84.4C116,56.4 204,56.4 204,84.4C204,118.8 185.6,138 160,138C134.4,138 116,118.8 116,84.4Z',
  };
  // 단순한 피규어 얼굴(둥근 얼굴 · 납작한 타원 눈 · 작은 코 · 미소) — 공주마다 눈·입술 색만 다름
  function simpleFace(cfg) {
    const mk = cfg.makeup || {}, fc = cfg.face || {}, c = cfg.eyes, lips = mk.lips || '#f06292', ld = shade(lips, -0.25), blush = mk.blush || '#ff8a80';
    const ink = shade(cfg.hair.color, -0.45), bc = fc.browColor || shade(cfg.hair.color, -0.2), sk = shade(cfg.skin, -0.22);
    const eye = (cx, d) => `<g transform="translate(${cx},98)">` +
      `<ellipse rx="8" ry="9.6" fill="${shade(c, -0.55)}"/><ellipse cy="1.6" rx="5.6" ry="6.4" fill="${c}"/><circle cy=".8" r="3" fill="${shade(c, -0.7)}"/>` +
      `<circle cx="-2.4" cy="-3.2" r="2.8" fill="#fff"/><circle cx="2.4" cy="2.4" r="1.2" fill="#fff"/>` +
      `<path d="M${d * 8.8},-3.2Q${d * 4},-10.4 ${-d * 7.2},-4.8" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="M-8,-14.4Q0,-18.4 8,-14.4" fill="none" stroke="${bc}" stroke-width="1.6" stroke-linecap="round"/></g>`;
    let s = '';
    if (mk.shadow) s += `<ellipse cx="138.4" cy="89" rx="10" ry="5" fill="${mk.shadow}" opacity=".5"/><ellipse cx="181.6" cy="89" rx="10" ry="5" fill="${mk.shadow}" opacity=".5"/>`;
    s += `<ellipse cx="132" cy="110.8" rx="8" ry="4.8" fill="${blush}" opacity=".45"/><ellipse cx="188" cy="110.8" rx="8" ry="4.8" fill="${blush}" opacity=".45"/>`;
    s += eye(138.4, -1) + eye(181.6, 1);
    s += `<path d="M159.2,106Q161.6,109.2 158.4,110.8" fill="none" stroke="${sk}" stroke-width="1.6" stroke-linecap="round"/>`;
    s += `<path d="M152.8,120.4Q160,126 167.2,120.4Q160,122.8 152.8,120.4Z" fill="${lips}" stroke="${ld}" stroke-width=".8" stroke-linejoin="round"/>`;
    if (fc.bow) s += `<path d="M154.4,119.6Q157.6,118 160,119.6Q162.4,118 165.6,119.6" fill="none" stroke="${lips}" stroke-width="1.2" stroke-linecap="round"/>`;
    return s;
  }
  function eye(cx, cy, dir, E, color) {
    const rx = E.rx || 10.5, ry = E.ry || 12, ink = '#2e1f2a', g = grad(shade(color, -0.58), shade(color, 0.42));
    const tilt = E.shape === 'almond' ? -dir * 9 : E.shape === 'soft' ? dir * 7 : 0, lift = E.shape === 'almond' ? 4 : 6.5;
    const ox = cx + dir * (rx + 2), oy = cy - ry * .22;
    let s = `<g transform="rotate(${tilt} ${cx} ${cy})">` + g.def +
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx + 1.6}" ry="${ry + 1.2}" fill="#fff"/>` +
      `<ellipse cx="${cx}" cy="${cy + .8}" rx="${rx}" ry="${ry}" fill="${g.id}" stroke="${shade(color, -0.68)}" stroke-width="1.2"/>` +
      `<ellipse cx="${cx}" cy="${cy + 1.6}" rx="${f1(rx * .42)}" ry="${f1(ry * .48)}" fill="#1d1320" opacity=".85"/>` +
      `<path d="M${f1(cx - rx * .72)},${f1(cy + ry * .42)}Q${cx},${f1(cy + ry * 1.12)} ${f1(cx + rx * .72)},${f1(cy + ry * .42)}Q${cx},${f1(cy + ry * .74)} ${f1(cx - rx * .72)},${f1(cy + ry * .42)}Z" fill="${shade(color, 0.65)}" opacity=".75"/>` +
      `<circle cx="${f1(cx - rx * .36)}" cy="${f1(cy - ry * .42)}" r="${f1(rx * .36)}" fill="#fff"/><circle cx="${f1(cx + rx * .42)}" cy="${f1(cy + ry * .28)}" r="${f1(rx * .17)}" fill="#fff" opacity=".95"/>` +
      `<path d="M${cx - rx - 2},${f1(oy)}Q${cx},${f1(cy - ry - lift)} ${cx + rx + 2},${f1(oy)}" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
    for (let k = 0; k < (E.lashes || 2); k++) s += `<path d="M${f1(ox - dir * (1 + k * 2.4))},${f1(oy - k * 2.6)}l${dir * 5.5},${f1(-3.6 + k * 1.2)}" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`;
    if (E.lower) s += `<path d="M${f1(cx - rx * .8)},${f1(cy + ry * .86)}Q${cx},${f1(cy + ry + 3)} ${f1(cx + rx * .8)},${f1(cy + ry * .86)}" fill="none" stroke="${ink}" stroke-width="1" opacity=".6" stroke-linecap="round"/><path d="M${f1(cx + dir * rx * .55)},${f1(cy + ry + 1)}l${dir * 2.4},2.6M${f1(cx + dir * rx * .9)},${f1(cy + ry * .78)}l${dir * 3},1.8" fill="none" stroke="${ink}" stroke-width="1" opacity=".7" stroke-linecap="round"/>`;
    return s + '</g>';
  }
  function brow(cx, y, dir, type, c) {
    const P = (dx, dy) => `${f1(cx + dir * dx)},${f1(y + dy)}`;
    const d = type === 'arch' ? `M${P(-9, 2.5)}Q${P(2, -6)} ${P(11, 1)}` : type === 'straight' ? `M${P(-7, 0)}Q${P(0, -1.8)} ${P(7.5, .6)}` : `M${P(-9, -.5)}Q${P(-1, -5)} ${P(10, 2)}`;
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${type === 'arch' ? 1.7 : type === 'straight' ? 2.9 : 2.3}" stroke-linecap="round" opacity=".85"/>`;
  }
  function face(cfg) {
    if ((cfg.face || {}).style === 'simple') return simpleFace(cfg);
    const mk = cfg.makeup || {}, lips = mk.lips || shade(cfg.skin, -0.3), blush = mk.blush || '#ff9db0', fc = cfg.face || {}, E = fc.eye || {}, ld = shade(lips, -0.3), sk = shade(cfg.skin, -0.3);
    const dx = E.dx || 20, ey = E.y || 99, ry = E.ry || 12;
    let s = '';
    if (mk.shadow) s += `<ellipse cx="${160 - dx}" cy="${ey - ry}" rx="13" ry="7" fill="${mk.shadow}" opacity=".5"/><ellipse cx="${160 + dx}" cy="${ey - ry}" rx="13" ry="7" fill="${mk.shadow}" opacity=".5"/>`;
    s += eye(160 - dx, ey, -1, E, cfg.eyes) + eye(160 + dx, ey, 1, E, cfg.eyes);
    const bc = shade(cfg.hair.color, -0.25), by = ey - ry - 9;
    s += brow(160 - dx, by, -1, fc.brow, bc) + brow(160 + dx, by, 1, fc.brow, bc);
    const bl = fc.blush || 'oval', bo = mk.blush ? .6 : .45;
    if (bl === 'round') s += `<circle cx="127" cy="116" r="7.5" fill="${blush}" opacity="${bo + .1}"/><circle cx="193" cy="116" r="7.5" fill="${blush}" opacity="${bo + .1}"/>`;
    else s += `<ellipse cx="127" cy="116" rx="10" ry="5" fill="${blush}" opacity="${bo}"/><ellipse cx="193" cy="116" rx="10" ry="5" fill="${blush}" opacity="${bo}"/>`;
    if (bl === 'hatch') s += `<path d="M122,118l3,-5M127,118l3,-5M132,118l3,-5M185,118l3,-5M190,118l3,-5M195,118l3,-5" fill="none" stroke="${shade(blush, -0.25)}" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>`;
    if (fc.nose === 'dot') s += `<ellipse cx="160" cy="112.5" rx="1.9" ry="1.3" fill="${sk}" opacity=".7"/>`;
    else if (fc.nose === 'button') s += `<path d="M156.5,111Q160,115.5 163.5,111" fill="none" stroke="${sk}" stroke-width="1.5" stroke-linecap="round"/><circle cx="159" cy="109.5" r="1.2" fill="#fff" opacity=".7"/>`;
    else s += `<path d="M159,109Q161.5,112 159.5,113.5" fill="none" stroke="${sk}" stroke-width="1.4" stroke-linecap="round"/>`;
    if (fc.mouth === 'open') s += `<path d="M150,119Q160,135 170,119Z" fill="#b83a55" stroke="${ld}" stroke-width="1.3" stroke-linejoin="round"/><path d="M153,120.3L167,120.3Q160,124.4 153,120.3Z" fill="#fff"/><path d="M155.5,127Q160,123.6 164.5,127Q160,132 155.5,127Z" fill="#ff8fa3"/>`;
    else if (fc.mouth === 'small') s += `<path d="M154.5,121Q157.3,117.8 160,120.4Q162.7,117.8 165.5,121Q160,128.6 154.5,121Z" fill="${lips}" stroke="${ld}" stroke-width="1.1" stroke-linejoin="round"/><path d="M157.5,121.6Q160,122.6 162.5,121.6" fill="none" stroke="#fff" stroke-width=".9" opacity=".7" stroke-linecap="round"/>`;
    else s += `<path d="M151,120Q160,128.5 169,120Q160,123.6 151,120Z" fill="${lips}" stroke="${ld}" stroke-width="1.2" stroke-linejoin="round"/>`;
    if (fc.mark) s += `<circle cx="${160 + dx + 8}" cy="${ey + ry + 5}" r="1.2" fill="#5a3d4a"/>`;
    return s;
  }
  function head(cfg) {
    const k = cfg.skin, dk = shade(k, -0.3), fc = cfg.face || {}, kg = grad(shade(k, 0.14), shade(k, -0.08));
    const ey = fc.shape === 'soft' ? 102.8 : 99, er = fc.shape === 'soft' ? 7.2 : 6.5;
    return `<circle cx="114.6" cy="${ey}" r="${er}" fill="${k}" ${st(dk, 1.6)}/><circle cx="205.4" cy="${ey}" r="${er}" fill="${k}" ${st(dk, 1.6)}/>` +
      kg.def + `<path d="${FACES[fc.shape] || FACES.oval}" fill="${kg.id}" ${st(dk, 1.6)}/>` +
      ((cfg.acc || []).includes('earrings') ? `<circle cx="114" cy="108" r="3" fill="#ffd84d" ${st('#c8921d', 1)}/><circle cx="206" cy="108" r="3" fill="#ffd84d" ${st('#c8921d', 1)}/>` : '');
  }

  /* ---------- 몸 ---------- */
  const POSES = { down: [[132, 166], [121, 214], [113, 262]], skirt: [[132, 166], [113, 208], [93, 246]], up: [[132, 166], [98, 200], [62, 172]], chest: [[132, 166], [118, 212], [146, 196]], hold: [[132, 166], [110, 212], [127, 190]] };
  const lerp = (A, B, t) => [f1(A[0] + (B[0] - A[0]) * t), f1(A[1] + (B[1] - A[1]) * t)];
  function armGeo(pose) {
    const [S, E, W] = POSES[pose] || POSES.down, a = Math.atan2(W[1] - E[1], W[0] - E[0]);
    return { S, E, W, a, H: [W[0] + 6 * Math.cos(a), W[1] + 6 * Math.sin(a)], d: `M${S}L${E}L${W}` };
  }
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand = (g, fill, dk) => `<ellipse cx="${f1(g.H[0])}" cy="${f1(g.H[1])}" rx="8.6" ry="7" transform="rotate(${f1(g.a * 180 / Math.PI)} ${f1(g.H[0])} ${f1(g.H[1])})" fill="${fill}" ${st(dk, 1.8)}/>`;
  function body(cfg, gL, gR) {
    const k = cfg.skin, dk = shade(k, -0.3);
    const leg = (x1, x2) => `<path d="M${x1},256L${x2},528" stroke="${dk}" stroke-width="14.6" stroke-linecap="round"/><path d="M${x1},256L${x2},528" stroke="${k}" stroke-width="13" stroke-linecap="round"/>`;
    const legs = leg(150, 148) + leg(170, 172);
    const kg = grad(shade(k, 0.1), shade(k, -0.1));
    const torso = kg.def + `<path d="M152,126L152,154Q160,158 168,154L168,126Z" fill="${k}" ${st(dk, 1.8)}/><ellipse cx="160" cy="146" rx="8" ry="6" fill="#a0522d" opacity=".2"/>` +
      `<path d="M130,157Q160,150 190,157C192,182 184,206 180,226L184,262Q160,268 136,262L140,226C136,206 128,182 130,157Z" fill="${kg.id}" ${st(dk, 1.8)}/>`;
    const slip = `<path d="M134,166Q147,174 160,168Q173,174 186,166C188,186 183,208 180,226L190,300Q160,310 130,300L140,226C137,208 132,186 134,166Z" fill="#fff" ${st('#d9c3cf', 1.4)}/>`;
    const arm = g => line(g.d, dk, 13.2) + line(g.d, k, 11.5) + hand(g, k, dk);
    return { legs, torso: torso + slip, arms: arm(gL) + mirror(arm(gR)) };
  }
  function shoes(sh) {
    if (!sh) return '';
    const c = sh.color, dk = shade(c, -0.35);
    const one = x => {
      switch (sh.type) {
        case 'glass': return `<path d="M${x - 14},538Q${x - 12},524 ${x + 1},526Q${x + 14},527 ${x + 12},540Q${x - 1},548 ${x - 14},538Z" fill="${c}" opacity=".8" ${st(dk, 1.5)}/><path d="M${x - 8},531Q${x - 2},527 ${x + 5},530" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` + sparkle(x - 12, 526, 5, '#fff');
        case 'boots': return `<path d="M${x - 9},498L${x + 9},498L${x + 10},530Q${x + 14},544 ${x},545Q${x - 16},545 ${x - 14},534Z" fill="${c}" ${st(dk, 1.8)}/><path d="M${x - 9},502L${x + 9},502" stroke="${shade(c, 0.45)}" stroke-width="4.5"/>`;
        default: return `<ellipse cx="${x - 2}" cy="538" rx="13" ry="7.5" fill="${c}" ${st(dk, 1.8)}/><path d="M${x - 9},530Q${x - 1},525 ${x + 7},530" fill="none" ${st(dk, 2.4)}/><circle cx="${x - 1}" cy="527.5" r="2" fill="#ffe27a"/>`;
      }
    };
    return one(147) + mirror(one(147));
  }

  /* ---------- 드레스 ---------- */
  const BOD = 'M131,159Q146,170 160,163Q174,170 189,159C191,184 184,208 180,227Q160,233 140,227C136,208 129,184 131,159Z';
  function dress(d, gL, gR) {
    if (!d) return { under: '', over: '' };
    const m = d.main, sub = d.sub || shade(m, 0.6), ac = d.accent || '#ffd84d', dk = shade(m, -0.35), S = st(dk), acd = shade(ac, -0.3), mo = d.motif || 'star';
    let under = '', over = '';
    switch (d.type) {
      case 'simple': { // 수수한 평상복 (+앞치마, 기운 자국)
        const g = grad(m, shade(m, -0.12));
        under = g.def + `<path d="M140,225C118,282 100,360 90,430Q160,450 230,430C220,360 202,282 180,225Z" fill="${g.id}" ${S}/>` +
          `<path d="M94,412Q160,432 226,412L230,430Q160,450 90,430Z" fill="${shade(m, -0.18)}" ${S}/>` + vol('M140,225C118,282 100,360 90,430Q160,450 230,430C220,360 202,282 180,225Z') + hl('M130,280Q116,340 108,400') +
          `<path d="M124,300Q112,360 104,424M196,300Q208,360 216,424M160,250L160,436" fill="none" stroke="${dk}" stroke-width="1.3" opacity=".25"/>`;
        if (d.apron) under += `<path d="M146,232C140,300 135,356 132,410Q160,420 188,410C185,356 180,300 174,232Z" fill="${sub}" ${st(shade(sub, -0.25), 1.6)}/><path d="M166,330h16v18q-8,5 -16,0Z" fill="${shade(sub, -0.06)}" ${st(shade(sub, -0.3), 1.2)}/>`;
        if (d.patch) under += `<rect x="108" y="356" width="18" height="16" rx="2" transform="rotate(-10 117 364)" fill="${d.patch}" stroke="${shade(d.patch, -0.4)}" stroke-width="1.4" stroke-dasharray="3 2.4"/><rect x="198" y="300" width="14" height="14" rx="2" transform="rotate(14 205 307)" fill="${shade(d.patch, 0.3)}" stroke="${shade(d.patch, -0.4)}" stroke-width="1.4" stroke-dasharray="3 2.4"/>`;
        else under += [[112, 384], [136, 398], [184, 398], [208, 384]].map(p => motif(mo, p[0], p[1], 6)).join('');
        under += `<path d="${BOD}" fill="${m}" ${S}/><path d="M131,159Q146,170 160,163Q174,170 189,159" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` +
          `<path d="M152,180L168,188M168,180L152,188M152,198L168,206M168,198L152,206" stroke="${ac}" stroke-width="1.8" stroke-linecap="round"/>` +
          `<path d="M140,221Q160,229 180,221L181,231Q160,239 139,231Z" fill="${ac}" ${st(acd, 1.4)}/>`;
        const sl = `<ellipse cx="127" cy="169" rx="12" ry="11" fill="${shade(m, 0.25)}" ${S}/><path d="M118,176Q127,182 136,176" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
        over = sl + mirror(sl);
        break;
      }
      case 'royal': { // 긴 소매, 바닥까지 오는 궁중 드레스
        const g = grad(shade(m, 0.08), shade(m, -0.2)), g2 = grad(sub, shade(sub, 0.4));
        under = g.def + g2.def + scallops([72, 544], [160, 570], [248, 544], 13, 8, '#fff', shade(sub, -0.25)) +
          `<path d="M140,225C110,300 78,440 66,540Q160,566 254,540C242,440 210,300 180,225Z" fill="${g.id}" ${S}/>` +
          `<path d="M152,230C146,330 136,450 129,551Q160,558 191,551C184,450 174,330 168,230Z" fill="${g2.id}" ${st(acd, 1.6)}/>` +
          [280, 330, 384, 440, 498].map((y, i) => motif(mo, 160, y, 6 + i * .8, d.motifColor)).join('') +
          `<path d="M72,514Q104,528 128,533M192,533Q216,528 248,514" fill="none" stroke="${ac}" stroke-width="5" stroke-linecap="round"/>` +
          `<path d="M76,498Q104,512 130,517M190,517Q216,512 244,498" fill="none" stroke="${ac}" stroke-width="1.8" stroke-dasharray="1 6" stroke-linecap="round"/>` +
          `<path d="M118,330Q104,420 92,500M202,330Q216,420 228,500" fill="none" stroke="${dk}" stroke-width="1.3" opacity=".28"/>` +
          vol('M140,225C110,300 78,440 66,540Q160,566 254,540C242,440 210,300 180,225Z') + hl('M126,300Q106,400 92,510') + `<path d="${BOD}" fill="${m}" ${S}/><path d="M146,166L174,166L164,226L156,226Z" fill="${sub}" ${st(acd, 1.3)}/>` +
          `<circle cx="160" cy="180" r="2.4" fill="${ac}"/><circle cx="160" cy="194" r="2.4" fill="${ac}"/><circle cx="160" cy="208" r="2.4" fill="${ac}"/>` +
          `<path d="M131,159Q146,170 160,163Q174,170 189,159" fill="none" stroke="${ac}" stroke-width="3.4" stroke-linecap="round"/>` +
          `<path d="M139,221Q160,240 181,221L181,230Q160,250 139,230Z" fill="${ac}" ${st(acd, 1.4)}/>` + motif(mo === 'snow' ? 'star' : mo, 160, 238, 5, '#fff');
const sleeve = g => line(`M${g.S}L${g.E}L${lerp(g.E, g.W, .7)}`, dk, 16.6) + line(`M${g.S}L${g.E}L${lerp(g.E, g.W, .7)}`, m, 15) +
          line(`M${lerp(g.E, g.W, .42)}L${lerp(g.E, g.W, .9)}`, shade(sub, -0.3), 23) + line(`M${lerp(g.E, g.W, .42)}L${lerp(g.E, g.W, .9)}`, sub, 21.5) + line(`M${lerp(g.E, g.W, .9)}L${lerp(g.E, g.W, .91)}`, ac, 21.5) + line(`M${lerp(g.E, g.W, .8)}L${lerp(g.E, g.W, .89)}`, sub, 22) +
          `<ellipse cx="126" cy="168" rx="13" ry="11" fill="${shade(m, 0.18)}" ${S}/><path d="M115,172Q126,180 138,173" fill="none" stroke="${ac}" stroke-width="2.4" stroke-linecap="round"/>`;
        over = sleeve(gL) + mirror(sleeve(gR));
        break;
      }
      case 'gala': { // 무도회 드레스
        const gU = grad(shade(sub, 0.3), sub), gO = grad(shade(m, 0.2), shade(m, -0.16), true, m);
        const wing = `<path d="M142,230C112,214 92,226 88,250C110,254 128,248 144,240Z" fill="${shade(m, -0.1)}" ${S}/>`;
        under = gU.def + gO.def + wing + mirror(wing) +
          scallops([30, 543], [160, 583], [290, 543], 18, 10, '#fff', shade(sub, -0.25)) +
          `<path d="M140,225C84,252 40,420 26,538Q160,574 294,538C280,420 236,252 180,225Z" fill="${gU.id}" ${st(shade(sub, -0.3))}/>`;
        // 가운데 속치마 프릴 3단
        [[404, 46], [458, 56], [512, 66]].forEach(([y, w]) => { under += scallops([160 - w, y], [160, y + 14], [160 + w, y], Math.round(w / 6), 6.5, '#fff', shade(sub, -0.22)); });
        under += [[160, 300], [150, 348], [170, 372], [160, 432], [146, 486], [174, 490], [160, 540]].map((p, i) => sparkle(p[0], p[1], i % 2 ? 4 : 6, ac)).join('');
        // 겉치마 양쪽 자락
        const panel = `<path d="M140,225C84,252 40,420 26,538Q62,550 96,555C90,470 112,384 136,330C147,302 156,268 160,240Z" fill="${gO.id}" ${S}/>` +
          `<path d="M96,555C90,470 112,384 136,330C147,302 156,268 160,240" fill="none" stroke="${ac}" stroke-width="4.5" stroke-linecap="round"/>` +
          dots([92, 540], [98, 420], [142, 318], 9, 2.6, '#fff') +
          `<path d="M112,300Q78,400 60,530M128,290Q104,400 82,548" fill="none" stroke="${dk}" stroke-width="1.2" opacity=".28"/>` +
          `<path d="M34,512Q64,528 94,533" fill="none" stroke="${ac}" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/>` +
          [[58, 486], [84, 500], [70, 430], [98, 392], [50, 452], [112, 338], [66, 396], [90, 452], [104, 430], [120, 372], [44, 498], [78, 468], [96, 350], [124, 310], [108, 492]].map((p, i) => i < 2 ? motif(mo, p[0], p[1], 7, d.motifColor) : i < 6 ? sparkle(p[0], p[1], 4 + (i % 2) * 2, '#fff', .9) : `<circle cx="${p[0]}" cy="${p[1]}" r="1.7" fill="#fff" opacity=".85"/>`).join('');
        under += panel + mirror(panel) + vol('M140,225C84,252 40,420 26,538Q160,574 294,538C280,420 236,252 180,225Z') + hl('M116,290Q76,400 54,512');
        under += motif('heart', 160, 262, 0, ac) + `<circle cx="160" cy="250" r="6" fill="${ac}" ${st(acd, 1.3)}/><circle cx="158.4" cy="248.4" r="2" fill="#fff" opacity=".8"/>`;
        under += `<path d="${BOD}" fill="${gO.id}" ${S}/>` +
          `<path d="M150,167Q160,162 170,167L165,227L155,227Z" fill="${shade(sub, 0.3)}" ${st(acd, 1.2)}/>` + dots([160, 176], [160, 196], [160, 216], 4, 2.1, ac) +
          `<path d="M131,159Q146,170 160,163Q174,170 189,159" fill="none" stroke="${ac}" stroke-width="3.6" stroke-linecap="round"/>` + dots([134, 162], [146, 171], [158, 165], 3, 1.6, '#fff') + dots([162, 165], [174, 171], [186, 162], 3, 1.6, '#fff') +
          `<path d="M139,221Q160,242 181,221L181,229Q160,251 139,229Z" fill="${ac}" ${st(acd, 1.4)}/>`;
        const sl = `<ellipse cx="124" cy="170" rx="16" ry="13" fill="${shade(m, 0.22)}" ${S}/>` + scallops([112, 180], [124, 188], [137, 180], 4, 3.4, '#fff', shade(sub, -0.25)) + `<path d="M114,165Q124,158 134,165" fill="none" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>`;
        over = sl + mirror(sl);
if (d.gloves) { const gl = g => line(`M${lerp(g.E, g.W, .1)}L${g.W}`, shade(d.gloves, -0.2), 13.6) + line(`M${lerp(g.E, g.W, .1)}L${g.W}`, d.gloves, 12.2) + hand(g, d.gloves, shade(d.gloves, -0.2)); over = gl(gL) + mirror(gl(gR)) + over; }
        break;
      }
    }
    return { under, over };
  }

  /* ---------- 액세서리 ---------- */
  function accBack(list, cfg) {
    let s = '';
    if (list.includes('cape')) { const c = cfg.capeColor || '#e23b4e'; s += `<path d="M128,156C96,220 78,380 70,520Q160,548 250,520C242,380 224,220 192,156Z" fill="${c}" ${st(shade(c, -0.35))}/>`; }
    return s;
  }
  function accNeck(list, cfg) {
    let s = '';
    if (list.includes('necklace')) s += `<path d="M148,148Q160,161 172,148" fill="none" stroke="#f2b632" stroke-width="2.2" stroke-linecap="round"/><circle cx="160" cy="157" r="3.6" fill="${cfg.gem || '#7fd6ff'}" ${st('#c8921d', 1)}/>`;
    if (list.includes('pearls')) s += scallops([147, 146], [160, 162], [173, 146], 6, 2.3, '#fff', '#c9b8c6');
    if (list.includes('capeclasp')) { const c = cfg.capeColor || '#e23b4e'; s += `<path d="M130,156Q160,170 190,156Q176,178 160,174Q144,178 130,156Z" fill="${c}" ${st(shade(c, -0.35), 1.6)}/><circle cx="160" cy="170" r="4" fill="#ffd84d" ${st('#c8921d', 1)}/>`; }
    return s;
  }
  function accHead(list, cfg) {
    let s = '';
    const ac = cfg.accColor || '#ff7fa8';
    if (list.includes('tiara')) s += `<path d="M138,54Q160,45 182,54L186,36L173,45L160,24L147,45L134,36Z" fill="#ffd84d" ${st('#c8921d', 1.6)}/><circle cx="160" cy="38" r="4" fill="${cfg.gem || '#ff6f91'}" ${st('#c8921d', 1)}/><circle cx="145" cy="49" r="2.2" fill="#fff"/><circle cx="175" cy="49" r="2.2" fill="#fff"/>` + sparkle(160, 18, 5, '#fff');
    if (list.includes('circlet')) s += `<path d="M114,70C126,40 194,40 206,70" fill="none" stroke="#dfe6f5" stroke-width="3.4" stroke-linecap="round"/>` + snowflake(160, 48, 8, '#fff', 2) + `<circle cx="160" cy="48" r="2.6" fill="#bfe9ff"/>` + snowflake(128, 58, 4.5, '#fff', 1.4) + snowflake(192, 58, 4.5, '#fff', 1.4);
    if (list.includes('hairband')) s += `<path d="M112,76C120,26 200,26 208,76" fill="none" stroke="${shade(ac, -0.3)}" stroke-width="9" stroke-linecap="round"/><path d="M112,76C120,26 200,26 208,76" fill="none" stroke="${ac}" stroke-width="6" stroke-linecap="round"/>` + bow(194, 46, 10, ac, 35);
    if (list.includes('leafcrown')) { s += `<path d="M114,72C124,34 196,34 206,72" fill="none" stroke="#5aa864" stroke-width="3.4" stroke-linecap="round"/>`;[[120, 58, -60], [136, 44, -30], [160, 38, 0], [184, 44, 30], [200, 58, 60]].forEach((p, i) => { s += leaf(p[0] - 5, p[1], 6, p[2] - 90, '#7ccf8a') + bell(p[0], p[1], 5, i % 2 ? '#fff' : '#8f9cf5'); }); }
    if (list.includes('rosepin')) s += flower(196, 62, 7, '#ff8fb0', '#ffe27a') + leaf(200, 70, 5, 40);
    if (list.includes('starpin')) s += star(198, 62, 9, '#ffd84d', '#c8921d') + star(186, 48, 4.5, '#fff3b0', '#c8921d');
    return s;
  }

  /* ---------- 조립 ---------- */
  const HEAD = s => `<g transform="translate(160,170) scale(1.4) translate(-160,-137)">${s}</g>`;
  const BODY = s => `<g transform="translate(160,170) scale(.7,.58) translate(-160,-137)">${s}</g>`;
  // 손에 든 소품 (오른손, 화면 좌표)
  function prop(type, g) {
    if (!type) return '';
    const x = 160 + (160 - g.H[0]) * .7, y = 170 + (g.H[1] - 137) * .58 - 4;
    switch (type) {
      case 'apple': return apple(x, y - 8, 9.5);
      case 'slipper': return `<path d="M${f1(x - 13)},${f1(y - 4)}q2,-9 10,-7q6,2 12,-5q6,0 6,8q0,6 -6,6h-18q-4,0 -4,-2Z" fill="#cfefff" opacity=".85" ${st('#7fb8d8', 1.8)}/><path d="M${f1(x - 8)},${f1(y - 8)}q5,-2 9,1" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` + sparkle(x + 12, y - 16, 5, '#fff') + sparkle(x - 12, y - 14, 3.5, '#fff6c4');
      case 'flowers': return `<path d="M${f1(x)},${f1(y + 4)}L${f1(x - 6)},${f1(y - 14)}M${f1(x)},${f1(y + 4)}L${f1(x + 1)},${f1(y - 18)}M${f1(x)},${f1(y + 4)}L${f1(x + 8)},${f1(y - 12)}" stroke="#4f9a4f" stroke-width="1.8" stroke-linecap="round"/>` + leaf(x - 1, y - 2, 5, -150) + bell(x - 6, y - 15, 6, '#8f9cf5') + bell(x + 1, y - 20, 6.5, '#b79cff') + bell(x + 9, y - 13, 5.5, '#fff');
      default: return `<path d="M${f1(x)},${f1(y + 4)}L${f1(x + 8)},${f1(y - 24)}" stroke="#b9805a" stroke-width="3" stroke-linecap="round"/>` + star(x + 9, y - 28, 10, '#ffd84d', '#c8921d') + sparkle(x + 22, y - 36, 4, '#fff');
    }
  }
  function inner(cfg) {
    const acc = cfg.acc || [], pose = cfg.pose || [], gL = armGeo(pose[0]), gR = armGeo(pose[1]), b = body(cfg, gL, gR), d = dress(cfg.dress, gL, gR);
    return HEAD(hairBack(cfg.hair)) + BODY(accBack(acc, cfg) + b.legs + shoes(cfg.shoes) + b.torso + d.under + b.arms + d.over + accNeck(acc, cfg)) +
      prop(cfg.prop, gR) + hairMid(cfg.hair) + HEAD(head(cfg) + face(cfg) + hairFront(cfg.hair) + accHead(acc, cfg));
  }
  function stand() {
    const g = grad('#ffffff', '#e4dcee');
    return g.def + `<ellipse cx="160" cy="415" rx="96" ry="14" fill="#c4b9d0"/><ellipse cx="160" cy="409" rx="96" ry="14" fill="${g.id}" stroke="#d6cce2" stroke-width="1.5"/><ellipse cx="160" cy="409" rx="82" ry="10.5" fill="none" stroke="#ece6f3" stroke-width="1.5"/><ellipse cx="160" cy="408" rx="56" ry="6" fill="#000" opacity=".1"/>`;
  }
  function draw(cfg, opt = {}) {
    const floor = opt.base ? stand() : opt.shadow === false ? '' : '<ellipse cx="160" cy="409" rx="74" ry="8" fill="#000" opacity=".1"/>';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opt.viewBox || '0 0 320 430'}" ${opt.attrs || ''}>${floor}${inner(cfg)}</svg>`;
  }
  const api = { draw, inner, shade, star, sparkle, heart, bow, flower, snowflake, apple, leaf, bell, motif };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Doll3 = api;
})(typeof window !== 'undefined' ? window : globalThis);
