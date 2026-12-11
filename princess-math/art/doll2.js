/* 종이인형 그림 엔진 v2 — 길쭉한 비율(약 5.5등신) + 화려한 의상.
   모든 그림은 코드로 그린 오리지널 SVG. 좌표계: viewBox 0 0 320 580, 중심 x=160. */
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
  const st = (c, w = 2) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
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

  /* ---------- 머리 ---------- */
  function hairBack(h) {
    const c = h.color, dk = shade(c, -0.32), S = st(dk);
    const g = grad(shade(c, 0.14), shade(c, -0.14));
    const cap = `<ellipse cx="160" cy="84" rx="52" ry="50" fill="${g.id}" ${S}/>`;
    let s = g.def;
    switch (h.style) {
      case 'long':
        s += `<path d="M110,84C90,160 92,268 110,322Q160,340 210,322C228,268 230,160 210,84Z" fill="${g.id}" ${S}/><path d="M124,150Q118,230 126,310M196,150Q202,230 194,310M160,140L160,326" fill="none" stroke="${shade(c, 0.35)}" stroke-width="2" opacity=".35" stroke-linecap="round"/>` + cap; break;
      case 'wavy':
        s += `<path d="M110,84C86,130 104,170 90,212C80,252 102,282 94,322Q111,338 126,324Q143,340 160,326Q177,340 194,324Q209,338 226,322C218,282 240,252 230,212C216,170 234,130 210,84Z" fill="${g.id}" ${S}/><path d="M112,150Q104,200 112,240Q118,280 110,312M208,150Q216,200 208,240Q202,280 210,312" fill="none" stroke="${shade(c, 0.35)}" stroke-width="2" opacity=".4" stroke-linecap="round"/>` + cap; break;
      case 'updo':
        s += `<circle cx="160" cy="34" r="25" fill="${g.id}" ${S}/><path d="M142,26Q160,12 178,26M144,40Q160,28 176,40" fill="none" stroke="${shade(c, 0.35)}" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>` + cap; break;
      case 'bob':
        s += `<path d="M110,84C98,112 100,136 110,150Q124,160 136,148L184,148Q196,160 210,150C220,136 222,112 210,84Z" fill="${g.id}" ${S}/>` + cap; break;
      default: s += cap; // sidepony, longbraid, twinbraid
    }
    return s;
  }
  function hairMid(h) {
    const c = h.color, dk = shade(c, -0.32), tie = h.tie || '#ff7fa8';
    if (h.style === 'longbraid')
      return braidAlong([[[202, 120], [238, 230], [224, 400], [256, 506]], [[256, 506], [262, 566], [150, 576], [80, 556]]], [25, 12], 15, 10, c, tie) + (h.deco ? [[226, 200], [232, 290], [240, 380], [252, 470]].map((p, i) => motif(h.deco, p[0], p[1], 6, i % 2 ? '#fff' : undefined)).join('') : '');
    if (h.style === 'twinbraid') {
      const b = braidAlong([[[121, 122], [108, 170], [112, 230], [106, 296]]], [14], 11, 8, c, tie);
      return b + mirror(b);
    }
    if (h.style === 'sidepony') {
      const g = grad(shade(c, 0.14), shade(c, -0.14));
      return g.def + `<path d="M198,118C226,140 232,196 220,244C212,282 226,306 236,324C206,322 190,294 192,254C194,208 198,168 188,130Z" fill="${g.id}" ${st(dk)}/><path d="M210,160Q220,210 208,260" fill="none" stroke="${shade(c, 0.35)}" stroke-width="2.4" opacity=".45" stroke-linecap="round"/>` + bow(203, 132, 9, tie, 30, true);
    }
    return '';
  }
  function hairFront(h) {
    const c = h.color, dk = shade(c, -0.32), S = st(dk), g = grad(shade(c, 0.2), c);
    let d;
    switch (h.bangs) {
      case 'side': d = 'M112,98C106,46 136,34 160,34C186,34 214,46 208,98C206,82 200,72 190,64C170,86 136,88 120,78C116,84 113,92 112,98Z'; break;
      case 'center': d = 'M112,98C106,46 136,34 160,34C186,34 214,46 208,98C204,74 188,60 160,50C132,60 116,74 112,98Z'; break;
      default: d = 'M112,98C106,46 136,34 160,34C186,34 214,46 208,98C206,82 200,74 194,70C188,80 174,82 168,72C160,82 146,82 140,72C130,78 118,84 112,98Z';
    }
    const lock = `<path d="M114,86C107,110 109,130 117,144C122,130 120,110 124,94Z" fill="${c}" ${S}/>`;
    return g.def + lock + mirror(lock) + `<path d="${d}" fill="${g.id}" ${S}/><path d="M132,52Q160,40 188,52" fill="none" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>`;
  }

  /* ---------- 얼굴 ---------- */
  function eye(cx, cy, color, dir, shape) {
    const g = grad(shade(color, -0.5), shade(color, 0.35));
    const ry = shape === 'almond' ? 8.3 : 9.6, rx = shape === 'almond' ? 7.6 : 7;
    const oy = shape === 'almond' ? -9 : shape === 'soft' ? -2.5 : -5, iy = shape === 'almond' ? -3 : shape === 'soft' ? -6.5 : -5;
    const ox = cx + dir * 10, ix = cx - dir * 9.5;
    return g.def + `<ellipse cx="${cx}" cy="${cy}" rx="${rx + 1}" ry="${ry + 1}" fill="#fff"/>` +
      `<ellipse cx="${cx}" cy="${cy + .5}" rx="${rx}" ry="${ry}" fill="${g.id}" stroke="#3b2a35" stroke-width="1.1"/>` +
      `<ellipse cx="${cx}" cy="${cy + 1}" rx="3.2" ry="${ry * .5}" fill="#241722" opacity=".75"/>` +
      `<circle cx="${cx - 2.6}" cy="${cy - ry * .44}" r="3" fill="#fff"/><circle cx="${cx + 2.8}" cy="${cy + ry * .52}" r="1.5" fill="#fff" opacity=".9"/>` +
      `<path d="M${ix},${cy + iy}Q${cx},${cy - ry - 5.5} ${ox},${cy + oy}" fill="none" stroke="#3b2a35" stroke-width="2.7" stroke-linecap="round"/>` +
      `<path d="M${ox - dir},${cy + oy}l${dir * 5.5},${shape === 'soft' ? 0 : -3.5}M${ox - dir * 1.5},${cy + oy + 3.2}l${dir * 5},${shape === 'soft' ? 1.5 : -.5}" fill="none" stroke="#3b2a35" stroke-width="1.5" stroke-linecap="round"/>`;
  }
  function face(cfg) {
    const mk = cfg.makeup || {}, lips = mk.lips || shade(cfg.skin, -0.3), blush = mk.blush || '#ff9db0', fc = cfg.face || {}, ld = shade(lips, -0.3);
    let s = '';
    if (mk.shadow) s += `<ellipse cx="142" cy="83" rx="11" ry="6" fill="${mk.shadow}" opacity=".55"/><ellipse cx="178" cy="83" rx="11" ry="6" fill="${mk.shadow}" opacity=".55"/>`;
    s += eye(142, 95, cfg.eyes, -1, fc.eye) + eye(178, 95, cfg.eyes, 1, fc.eye);
    const bc = shade(cfg.hair.color, -0.25);
    s += fc.eye === 'almond' ? `<path d="M133,79Q143,73 152,76M168,76Q177,73 187,79" fill="none" stroke="${bc}" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`
      : fc.eye === 'soft' ? `<path d="M132,75Q142,72 151,77M169,77Q178,72 188,75" fill="none" stroke="${bc}" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`
        : `<path d="M132,77Q142,71 151,75M169,75Q178,71 188,77" fill="none" stroke="${bc}" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`;
    s += `<ellipse cx="129" cy="111" rx="9" ry="5" fill="${blush}" opacity=".5"/><ellipse cx="191" cy="111" rx="9" ry="5" fill="${blush}" opacity=".5"/>`;
    s += `<path d="M158,107Q160,109 162,107" fill="none" stroke="${shade(cfg.skin, -0.3)}" stroke-width="1.4" stroke-linecap="round"/>`;
    if (fc.mouth === 'open') s += `<path d="M152,116Q160,130 168,116Z" fill="#b83a55" stroke="${ld}" stroke-width="1.3" stroke-linejoin="round"/><path d="M154.5,117.2L165.5,117.2Q160,120.5 154.5,117.2Z" fill="#fff"/><path d="M156.5,123.2Q160,120.6 163.5,123.2Q160,127.4 156.5,123.2Z" fill="#ff8fa3"/>`;
    else if (fc.mouth === 'small') s += `<path d="M155,117Q157.5,114.5 160,116.6Q162.5,114.5 165,117Q160,124.5 155,117Z" fill="${lips}" stroke="${ld}" stroke-width="1.2" stroke-linejoin="round"/>`;
    else s += `<path d="M153,117Q160,125 167,117Q160,120 153,117Z" fill="${lips}" stroke="${ld}" stroke-width="1.3" stroke-linejoin="round"/>`;
    return s;
  }
  function head(cfg) {
    const k = cfg.skin, dk = shade(k, -0.3);
    return `<circle cx="115" cy="96" r="6.5" fill="${k}" ${st(dk, 1.8)}/><circle cx="205" cy="96" r="6.5" fill="${k}" ${st(dk, 1.8)}/>` +
      `<path d="M116,86C114,44 206,44 204,86C204,114 184,135 160,137C136,135 116,114 116,86Z" fill="${k}" ${st(dk, 2)}/>` +
      ((cfg.acc || []).includes('earrings') ? `<circle cx="114" cy="106" r="3" fill="#ffd84d" ${st('#c8921d', 1)}/><circle cx="206" cy="106" r="3" fill="#ffd84d" ${st('#c8921d', 1)}/>` : '');
  }

  /* ---------- 몸 ---------- */
  const POSES = { down: [[132, 166], [121, 214], [113, 262]], skirt: [[132, 166], [113, 208], [93, 246]], up: [[132, 166], [107, 203], [90, 152]], chest: [[132, 166], [118, 212], [146, 196]] };
  const lerp = (A, B, t) => [f1(A[0] + (B[0] - A[0]) * t), f1(A[1] + (B[1] - A[1]) * t)];
  function armGeo(pose) {
    const [S, E, W] = POSES[pose] || POSES.down, a = Math.atan2(W[1] - E[1], W[0] - E[0]);
    return { S, E, W, a, H: [W[0] + 6 * Math.cos(a), W[1] + 6 * Math.sin(a)], d: `M${S}L${E}L${W}` };
  }
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand = (g, fill, dk) => `<ellipse cx="${f1(g.H[0])}" cy="${f1(g.H[1])}" rx="8.6" ry="7" transform="rotate(${f1(g.a * 180 / Math.PI)} ${f1(g.H[0])} ${f1(g.H[1])})" fill="${fill}" ${st(dk, 1.8)}/>`;
  function body(cfg, gL, gR) {
    const k = cfg.skin, dk = shade(k, -0.3);
    const leg = (x1, x2) => `<path d="M${x1},256L${x2},528" stroke="${dk}" stroke-width="16.5" stroke-linecap="round"/><path d="M${x1},256L${x2},528" stroke="${k}" stroke-width="13" stroke-linecap="round"/>`;
    const legs = leg(150, 148) + leg(170, 172);
    const torso = `<path d="M152,126L152,154Q160,158 168,154L168,126Z" fill="${k}" ${st(dk, 1.8)}/>` +
      `<path d="M130,157Q160,150 190,157C192,182 184,206 180,226L184,262Q160,268 136,262L140,226C136,206 128,182 130,157Z" fill="${k}" ${st(dk, 1.8)}/>`;
    const slip = `<path d="M134,166Q147,174 160,168Q173,174 186,166C188,186 183,208 180,226L190,300Q160,310 130,300L140,226C137,208 132,186 134,166Z" fill="#fff" ${st('#d9c3cf', 1.4)}/>`;
    const arm = g => line(g.d, dk, 15) + line(g.d, k, 11.5) + hand(g, k, dk);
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
          `<path d="M94,412Q160,432 226,412L230,430Q160,450 90,430Z" fill="${shade(m, -0.18)}" ${S}/>` + vol('M140,225C118,282 100,360 90,430Q160,450 230,430C220,360 202,282 180,225Z') +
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
          vol('M140,225C110,300 78,440 66,540Q160,566 254,540C242,440 210,300 180,225Z') + `<path d="${BOD}" fill="${m}" ${S}/><path d="M146,166L174,166L164,226L156,226Z" fill="${sub}" ${st(acd, 1.3)}/>` +
          `<circle cx="160" cy="180" r="2.4" fill="${ac}"/><circle cx="160" cy="194" r="2.4" fill="${ac}"/><circle cx="160" cy="208" r="2.4" fill="${ac}"/>` +
          `<path d="M131,159Q146,170 160,163Q174,170 189,159" fill="none" stroke="${ac}" stroke-width="3.4" stroke-linecap="round"/>` +
          `<path d="M139,221Q160,240 181,221L181,230Q160,250 139,230Z" fill="${ac}" ${st(acd, 1.4)}/>` + motif(mo === 'snow' ? 'star' : mo, 160, 238, 5, '#fff');
const sleeve = g => line(`M${g.S}L${g.E}L${lerp(g.E, g.W, .7)}`, dk, 18.5) + line(`M${g.S}L${g.E}L${lerp(g.E, g.W, .7)}`, m, 15) +
          line(`M${lerp(g.E, g.W, .42)}L${lerp(g.E, g.W, .9)}`, shade(sub, -0.3), 25) + line(`M${lerp(g.E, g.W, .42)}L${lerp(g.E, g.W, .9)}`, sub, 21.5) + line(`M${lerp(g.E, g.W, .9)}L${lerp(g.E, g.W, .91)}`, ac, 21.5) + line(`M${lerp(g.E, g.W, .8)}L${lerp(g.E, g.W, .89)}`, sub, 22) +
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
        under += panel + mirror(panel) + vol('M140,225C84,252 40,420 26,538Q160,574 294,538C280,420 236,252 180,225Z');
        under += motif('heart', 160, 262, 0, ac) + `<circle cx="160" cy="250" r="6" fill="${ac}" ${st(acd, 1.3)}/><circle cx="158.4" cy="248.4" r="2" fill="#fff" opacity=".8"/>`;
        under += `<path d="${BOD}" fill="${gO.id}" ${S}/>` +
          `<path d="M150,167Q160,162 170,167L165,227L155,227Z" fill="${shade(sub, 0.3)}" ${st(acd, 1.2)}/>` + dots([160, 176], [160, 196], [160, 216], 4, 2.1, ac) +
          `<path d="M131,159Q146,170 160,163Q174,170 189,159" fill="none" stroke="${ac}" stroke-width="3.6" stroke-linecap="round"/>` + dots([134, 162], [146, 171], [158, 165], 3, 1.6, '#fff') + dots([162, 165], [174, 171], [186, 162], 3, 1.6, '#fff') +
          `<path d="M139,221Q160,242 181,221L181,229Q160,251 139,229Z" fill="${ac}" ${st(acd, 1.4)}/>`;
        const sl = `<ellipse cx="124" cy="170" rx="16" ry="13" fill="${shade(m, 0.22)}" ${S}/>` + scallops([112, 180], [124, 188], [137, 180], 4, 3.4, '#fff', shade(sub, -0.25)) + `<path d="M114,165Q124,158 134,165" fill="none" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>`;
        over = sl + mirror(sl);
if (d.gloves) { const gl = g => line(`M${lerp(g.E, g.W, .1)}L${g.W}`, shade(d.gloves, -0.2), 14.8) + line(`M${lerp(g.E, g.W, .1)}L${g.W}`, d.gloves, 12.2) + hand(g, d.gloves, shade(d.gloves, -0.2)); over = gl(gL) + mirror(gl(gR)) + over; }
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
  const HEAD = s => `<g transform="translate(160,137) scale(.9) translate(-160,-137)">${s}</g>`;
  function inner(cfg) {
    const acc = cfg.acc || [], pose = cfg.pose || [], gL = armGeo(pose[0]), gR = armGeo(pose[1]), b = body(cfg, gL, gR), d = dress(cfg.dress, gL, gR);
    return HEAD(hairBack(cfg.hair)) + accBack(acc, cfg) + b.legs + shoes(cfg.shoes) + b.torso + d.under + b.arms + d.over +
      accNeck(acc, cfg) + hairMid(cfg.hair) + HEAD(head(cfg) + face(cfg) + hairFront(cfg.hair) + accHead(acc, cfg));
  }
  function draw(cfg, opt = {}) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opt.viewBox || '0 0 320 580'}" ${opt.attrs || ''}>${opt.shadow === false ? '' : '<ellipse cx="160" cy="548" rx="92" ry="10" fill="#000" opacity=".1"/>'}${inner(cfg)}</svg>`;
  }
  const api = { draw, inner, shade, star, sparkle, heart, bow, flower, snowflake, apple, leaf, bell, motif };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Doll2 = api;
})(typeof window !== 'undefined' ? window : globalThis);
