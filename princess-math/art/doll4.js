/* 종이인형 그림 엔진 v4 — 첫 샘플의 2.2등신 비율 + 단순한 피규어 얼굴 + 공주별 머리 모양.
   모든 그림은 코드로 그린 오리지널 SVG. 좌표계: viewBox 0 0 300 440, 중심 x=150. */
(function (root) {
  let uid = 0;
  // 다른 파일에서 더한 드레스 모양·장식·소품 (Doll4.extend)
  const EXT = { dress: {}, back: [], neck: [], head: [], prop: {} };
  const f1 = n => (+n).toFixed(1);
  function shade(hex, p) {
    if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = p < 0 ? 0 : 255, a = Math.abs(p);
    r = Math.round(r + (t - r) * a); g = Math.round(g + (t - g) * a); b = Math.round(b + (t - b) * a);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const st = (c, w = 2.2) => `stroke="${c}" stroke-width="${f1(w * .72)}" stroke-opacity=".85" stroke-linejoin="round" stroke-linecap="round"`;
  const mirror = s => `<g transform="translate(300,0) scale(-1,1)">${s}</g>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  function star(cx, cy, R, fill, stroke) {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = (-90 + i * 36) * Math.PI / 180, rad = i % 2 ? R * 0.45 : R; d += (i ? 'L' : 'M') + f1(cx + rad * Math.cos(a)) + ',' + f1(cy + rad * Math.sin(a)); }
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
    const tail = tails ? `<path d="M0,0L${-s * 0.9},${s * 1.8}L${-s * 0.3},${s * 1.4}L${-s * 0.1},${s * 2}Z" fill="${fill}" ${st(dk, 1.8)}/>` : '';
    return `<g transform="translate(${f1(cx)},${f1(cy)}) rotate(${f1(rot)})">${tail}<g transform="scale(-1,1)">${tail}</g>${loop}<g transform="scale(-1,1)">${loop}</g><circle r="${s * 0.33}" fill="${shade(fill, 0.2)}" ${st(dk, 1.8)}/></g>`;
  }
  function flower(cx, cy, r, petal, center = '#ffd84d') {
    let s = '';
    for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; s += `<circle cx="${f1(cx + r * Math.cos(a))}" cy="${f1(cy + r * Math.sin(a))}" r="${f1(r * 0.72)}" fill="${petal}" ${st(shade(petal, -0.25), 1)}/>`; }
    return s + `<circle cx="${cx}" cy="${cy}" r="${f1(r * 0.55)}" fill="${center}"/>`;
  }
  function snowflake(cx, cy, r, c = '#fff', w = 1.6) {
    let d = '';
    for (let i = 0; i < 6; i++) { const a = i * 60 * Math.PI / 180, x = Math.cos(a), y = Math.sin(a), px = -y, py = x; d += `M${f1(cx)},${f1(cy)}L${f1(cx + r * x)},${f1(cy + r * y)}M${f1(cx + r * .6 * x + r * .25 * px)},${f1(cy + r * .6 * y + r * .25 * py)}L${f1(cx + r * .42 * x)},${f1(cy + r * .42 * y)}L${f1(cx + r * .6 * x - r * .25 * px)},${f1(cy + r * .6 * y - r * .25 * py)}`; }
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  function apple(cx, cy, r, c = '#e23b4e') {
    return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${r}" fill="${c}" ${st(shade(c, -0.35), 1.2)}/><path d="M${f1(cx)},${f1(cy - r)}q${r * .2},${-r * .9} ${r * .9},${-r * .8}q${-r * .1},${r * .7} ${-r * .9},${r * .8}Z" fill="#6dbf73"/><circle cx="${f1(cx - r * .35)}" cy="${f1(cy - r * .3)}" r="${f1(r * .22)}" fill="#fff" opacity=".7"/>`;
  }
  function leaf(cx, cy, s, rot, c = '#6dbf73') {
    return `<path transform="translate(${f1(cx)},${f1(cy)}) rotate(${rot})" d="M0,0C${s * .6},${-s * .6} ${s * 1.5},${-s * .5} ${s * 2},0C${s * 1.5},${s * .5} ${s * .6},${s * .6} 0,0Z" fill="${c}" ${st(shade(c, -0.3), 1)}/>`;
  }
  function bell(cx, cy, r, c = '#7a8cf0') { return star(cx, cy, r, c, shade(c, -0.3)) + `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * .28)}" fill="#fff6c4"/>`; }
  function motif(type, x, y, s, c) {
    switch (type) {
      case 'snow': return snowflake(x, y, s, c || '#fff');
      case 'apple': return apple(x, y, s * .7, c || '#e23b4e');
      case 'bell': return bell(x, y, s, c || '#7a8cf0');
      case 'flower': return flower(x, y, s * .6, c || '#fff');
      case 'heart': return heart(x, y, s * .6, c || '#ff6f91');
      default: return star(x, y, s, c || '#ffd84d', shade(c || '#ffd84d', -0.3));
    }
  }
  function qpt(p0, c, p1, t) { return [(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]]; }
  function scallops(p0, c, p1, n, r, fill, stroke) {
    let s = '';
    for (let i = 0; i <= n; i++) { const p = qpt(p0, c, p1, i / n); s += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${fill}" ${st(stroke, 1.6)}/>`; }
    return s;
  }
  function grad(c1, c2, vertical = true) {
    const id = 'q' + (uid++);
    return { id: `url(#${id})`, def: `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>` };
  }
  function vol(d) { // 치마 입체감
    const id = 'w' + (uid++);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".15"/><stop offset=".3" stop-color="#fff" stop-opacity=".2"/><stop offset=".58" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs><path d="${d}" fill="url(#${id})"/>`;
  }
  const hl = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>`;
  function cubic(P, t) { const u = 1 - t; return [u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0], u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]]; }
  function braidAlong(segs, counts, r0, r1, c, tie) {
    const pts = [];
    segs.forEach((P, k) => { for (let i = 0; i < counts[k]; i++) pts.push(cubic(P, i / counts[k])); });
    pts.push(cubic(segs[segs.length - 1], 1));
    const dk = shade(c, -0.32), lt = shade(c, 0.18), n = pts.length; let s = '';
    const tan = i => { const q = pts[Math.min(i + 1, n - 1)], o = pts[Math.max(i - 1, 0)], l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1; return [(q[0] - o[0]) / l, (q[1] - o[1]) / l]; };
    const last = pts[n - 1], tl = tan(n - 1), ang = Math.atan2(tl[1], tl[0]) * 180 / Math.PI;
    s += `<g transform="translate(${f1(last[0])},${f1(last[1])}) rotate(${f1(ang)})"><path d="M-2,-${r1 * .8}Q22,-${r1 + 5} 34,0Q22,${r1 + 5} -2,${r1 * .8}Z" fill="${c}" ${st(dk, 1.8)}/></g>`;
    for (let i = n - 1; i >= 0; i--) {
      const p = pts[i], t = tan(i), r = r0 + (r1 - r0) * i / (n - 1), nx = -t[1], ny = t[0];
      [1, -1].forEach((sd, k) => {
        const side = (i % 2 ? sd : -sd), cx = p[0] + nx * side * r * .42, cy = p[1] + ny * side * r * .42;
        const vx = -t[0] * .62 + nx * side * .78, vy = -t[1] * .62 + ny * side * .78;
        s += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(r * .86)}" ry="${f1(r * .5)}" transform="rotate(${f1(Math.atan2(vy, vx) * 180 / Math.PI)} ${f1(cx)} ${f1(cy)})" fill="${k ? c : lt}" ${st(dk, 1.6)}/>`;
      });
    }
    if (tie) s += bow(last[0], last[1], r1 * .95, tie, ang + 90);
    return s;
  }

  /* ---------- 머리: 뒷머리 / 몸 앞에 늘어지는 머리 / 앞머리+옆머리 ---------- */
  function hairBack(h) {
    const c = h.color, dk = shade(c, -0.32), S = st(dk), g = grad(shade(c, 0.14), shade(c, -0.12));
    const cap = `<ellipse cx="150" cy="112" rx="74" ry="70" fill="${g.id}" ${S}/>`;
    const shine = (d) => `<path d="${d}" fill="none" stroke="${shade(c, 0.35)}" stroke-width="3" opacity=".4" stroke-linecap="round"/>`;
    let s = g.def;
    switch (h.style) {
      case 'long':
        s += `<path d="M78,112C60,190 66,280 90,330Q150,346 210,330C234,280 240,190 222,112Z" fill="${g.id}" ${S}/>` + shine('M96,190Q90,260 104,322M204,190Q210,260 196,322') + cap; break;
      case 'wavy':
        s += `<path d="M78,112C50,160 72,200 56,240C44,280 70,300 62,334Q82,354 100,338Q117,356 134,340Q150,358 166,340Q183,356 200,338Q218,354 238,334C230,300 256,280 244,240C228,200 250,160 222,112Z" fill="${g.id}" ${S}/>` + shine('M74,200Q64,250 78,300M226,200Q236,250 222,300') + cap; break;
      case 'bob':
        s += `<path d="M78,112C62,150 64,184 78,200Q98,212 114,196L186,196Q202,212 222,200C236,184 238,150 222,112Z" fill="${g.id}" ${S}/>` + cap; break;
      case 'twin': {
        const tail = `<path d="M94,92C48,98 32,160 46,222C52,250 42,270 36,284C66,280 88,252 90,214C92,178 86,150 102,126Z" fill="${g.id}" ${S}/>` + shine('M60,140Q52,190 62,236');
        s += tail + mirror(tail) + cap; break;
      }
      case 'buns': {
        const b = `<circle cx="92" cy="58" r="26" fill="${g.id}" ${S}/>` + shine('M78,50Q92,40 106,52');
        s += `<path d="M80,112C70,150 74,176 88,190L212,190C226,176 230,150 220,112Z" fill="${g.id}" ${S}/>` + b + mirror(b) + cap; break;
      }
      case 'updo':
        s += `<circle cx="150" cy="44" r="30" fill="${g.id}" ${S}/>` + shine('M132,34Q150,20 168,34M134,52Q150,40 166,52') + cap; break;
      default: s += cap; // sidepony, longbraid, twinbraid
    }
    return s;
  }
  function hairMid(h) {
    const c = h.color, dk = shade(c, -0.32), tie = h.tie || '#ff7fa8';
    if (h.style === 'longbraid') return braidAlong([[[212, 150], [250, 220], [230, 310], [246, 368]], [[246, 368], [254, 410], [172, 414], [102, 398]]], [15, 9], 13.5, 9, c, tie);
    if (h.style === 'twinbraid') { const b = braidAlong([[[92, 150], [76, 190], [84, 236], [74, 282]]], [10], 11, 8, c, tie); return b + mirror(b); }
    if (h.style === 'sidepony') {
      const g = grad(shade(c, 0.14), shade(c, -0.14));
      return g.def + `<path d="M204,148C238,166 248,216 238,256C232,284 244,300 252,312C222,314 204,292 206,258C208,224 210,192 196,164Z" fill="${g.id}" ${st(dk)}/><path d="M220,186Q232,226 222,268M232,208Q238,240 230,280" fill="none" stroke="${shade(c, 0.35)}" stroke-width="3" opacity=".45" stroke-linecap="round"/>` + bow(212, 160, 11, tie, 30, true);
    }
    return '';
  }
  function hairFront(h) {
    const c = h.color, dk = shade(c, -0.32), S = st(dk), g = grad(shade(c, 0.2), c);
    let d;
    switch (h.bangs) {
      case 'side': d = 'M82,134C74,70 110,46 150,46C192,46 226,72 218,134C215,112 206,98 192,88C162,114 118,118 92,106C86,114 84,124 82,134Z'; break;
      case 'center': d = 'M82,134C74,70 110,46 150,46C192,46 226,72 218,134C212,106 190,86 150,70C110,86 88,106 82,134Z'; break;
      case 'curtain': d = 'M80,158C68,72 108,46 150,46C192,46 232,72 220,158C216,122 196,92 150,74C104,92 84,122 80,158Z'; break; // 양옆으로 길게 넘긴 가르마
      case 'sweep': d = 'M82,138C72,70 110,46 150,46C192,46 228,70 218,134C214,112 208,98 198,88C176,106 122,112 96,100C89,110 85,124 82,138Z'; break; // 한쪽으로 크게 넘긴 앞머리
      default: d = 'M82,134C74,70 110,46 150,46C192,46 226,72 218,134C214,114 206,102 197,96C188,110 170,112 160,99C150,112 129,113 117,99C104,106 90,114 82,134Z';
    }
    let side = '';
    // 옆머리는 공주마다 다르게: 일자로 자른 옆머리 / 귀 앞 잔머리 한 가닥 / 없음
    if (h.sides === 'hime') { const p = `<path d="M82,112C76,140 76,166 80,190L100,190C97,166 97,140 100,118Z" fill="${c}" ${S}/>`; side = p + mirror(p); }
    else if (h.sides === 'wisp') side = `<path d="M86,120C80,138 84,152 94,160C92,146 94,134 98,124Z" fill="${c}" ${S}/>`;
    else if (h.sides === 'curl') { const p = `<path d="M86,118C76,140 80,162 92,170C98,172 100,164 94,160C88,150 92,134 98,122Z" fill="${c}" ${S}/>`; side = p + mirror(p); }
    let s = g.def + side + `<path d="${d}" fill="${g.id}" ${S}/>`;
    s += `<path d="M110,72Q150,56 190,72" fill="none" stroke="#fff" stroke-width="6" opacity=".34" stroke-linecap="round"/><path d="M124,82Q150,72 176,82" fill="none" stroke="#fff" stroke-width="2.6" opacity=".25" stroke-linecap="round"/>`;
    if (h.style === 'twin') s += bow(92, 100, 9, h.tie || '#ff7fa8', -20) + bow(208, 100, 9, h.tie || '#ff7fa8', 20);
    return s;
  }

  /* ---------- 얼굴: 단순한 피규어 얼굴 ---------- */
  const FACE = 'M84,98.6C84,56.6 216,56.6 216,98.6C216,150.2 188.4,179 150,179C111.6,179 84,150.2 84,98.6Z';
  function head(cfg) {
    const k = cfg.skin, dk = shade(k, -0.28), g = grad(shade(k, 0.14), shade(k, -0.08));
    return g.def + `<circle cx="81.6" cy="126" r="10.8" fill="${k}" ${st(dk, 2)}/><circle cx="218.4" cy="126" r="10.8" fill="${k}" ${st(dk, 2)}/>` +
      `<path d="${FACE}" fill="${g.id}" ${st(dk, 2)}/>` +
      ((cfg.acc || []).includes('earrings') ? `<circle cx="80" cy="138" r="4" fill="#ffd84d" ${st('#c8921d', 1.2)}/><circle cx="220" cy="138" r="4" fill="#ffd84d" ${st('#c8921d', 1.2)}/>` : '');
  }
  function face(cfg) {
    const mk = cfg.makeup || {}, fc = cfg.face || {}, c = cfg.eyes, lips = mk.lips || '#f06292', ld = shade(lips, -0.25), blush = mk.blush || '#ff8a80';
    const ink = shade(cfg.hair.color, -0.5), bc = shade(cfg.hair.color, -0.2), sk = shade(cfg.skin, -0.22);
    const eye = (cx, d) => `<g transform="translate(${cx},119)">` +
      `<ellipse rx="12" ry="14.4" fill="${shade(c, -0.55)}"/><ellipse cy="2.4" rx="8.4" ry="9.6" fill="${c}"/><circle cy="1.2" r="4.5" fill="${shade(c, -0.7)}"/>` +
      `<circle cx="-3.6" cy="-4.8" r="4.2" fill="#fff"/><circle cx="3.6" cy="3.6" r="1.8" fill="#fff"/>` +
      `<path d="M${d * 13.2},-4.8Q${d * 6},-15.6 ${-d * 10.8},-7.2" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-12,-21.6Q0,-27.6 12,-21.6" fill="none" stroke="${bc}" stroke-width="2.4" stroke-linecap="round"/></g>`;
    let s = '';
    if (mk.shadow) s += `<ellipse cx="117.6" cy="106" rx="15" ry="7" fill="${mk.shadow}" opacity=".5"/><ellipse cx="182.4" cy="106" rx="15" ry="7" fill="${mk.shadow}" opacity=".5"/>`;
    s += `<ellipse cx="108" cy="138.2" rx="12" ry="7.2" fill="${blush}" opacity="${mk.blush ? .6 : .45}"/><ellipse cx="192" cy="138.2" rx="12" ry="7.2" fill="${blush}" opacity="${mk.blush ? .6 : .45}"/>`;
    s += eye(117.6, -1) + eye(182.4, 1);
    s += `<path d="M148.8,131Q152.4,135.8 147.6,138.2" fill="none" stroke="${sk}" stroke-width="2.4" stroke-linecap="round"/>`;
    s += `<path d="M139.2,152.6Q150,161 160.8,152.6Q150,156.2 139.2,152.6Z" fill="${lips}" stroke="${ld}" stroke-width="1.2" stroke-linejoin="round"/>`;
    if (fc.bow) s += `<path d="M141.6,151.4Q146.4,149 150,151.4Q153.6,149 158.4,151.4" fill="none" stroke="${lips}" stroke-width="1.8" stroke-linecap="round"/>`;
    if (mk.sticker) s += star(196, 150, 5, '#ffd84d') + sparkle(104, 150, 5, '#fff');
    return s;
  }

  /* ---------- 몸 ---------- */
  const ARM = 'M125,201Q106,226 101,262';
  function body(cfg) {
    const k = cfg.skin, dk = shade(k, -0.28), g = grad(shade(k, 0.1), shade(k, -0.1));
    const leg = (x1, x2) => line(`M${x1},250L${x2},386`, dk, 18.6) + line(`M${x1},250L${x2},386`, k, 16);
    let legs = leg(139, 136) + leg(161, 164);
    if (cfg.tights) legs += line('M139,262L136,386M161,262L164,386', cfg.tights, 16);
    const torso = g.def + `<rect x="141" y="168" width="18" height="30" rx="6" fill="${k}" ${st(dk, 2)}/><ellipse cx="150" cy="184" rx="9" ry="5" fill="#a0522d" opacity=".2"/>` +
      `<path d="M122,194Q150,186 178,194L172,250Q150,256 128,250Z" fill="${g.id}" ${st(dk, 2)}/>`;
    const inner = `<path d="M127,200Q150,210 173,200L171,250Q150,256 129,250Z" fill="#fff" ${st('#d9c3cf', 1.6)}/><path d="M126,244L174,244L179,280Q164,288 152,280L150,266L148,280Q136,288 121,280Z" fill="#fff" ${st('#d9c3cf', 1.6)}/>`;
    const arm = line(ARM, dk, 17.6) + line(ARM, k, 15) + `<circle cx="100" cy="266" r="9.5" fill="${k}" ${st(dk, 2)}/>`;
    return { legs, torso: torso + inner, arms: arm + mirror(arm) };
  }
  function shoes(sh) {
    if (!sh) return '';
    const c = sh.color, dk = shade(c, -0.35);
    const one = x => {
      switch (sh.type) {
        case 'boots': return `<path d="M${x - 11},352L${x + 11},352L${x + 12},384Q${x + 16},398 ${x},399Q${x - 18},399 ${x - 16},388Z" fill="${c}" ${st(dk)}/><path d="M${x - 11},356L${x + 11},356" stroke="${shade(c, 0.4)}" stroke-width="5"/>`;
        case 'glass': return `<path d="M${x - 16},392Q${x - 14},378 ${x},380Q${x + 16},380 ${x + 14},394Q${x},402 ${x - 16},392Z" fill="${c}" opacity=".8" ${st(dk, 1.8)}/><path d="M${x - 9},385Q${x - 2},381 ${x + 6},384" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>` + sparkle(x - 14, 378, 5, '#fff');
        case 'ballet': return `<ellipse cx="${x - 2}" cy="392" rx="15" ry="8.5" fill="${c}" ${st(dk)}/><path d="M${x - 9},380L${x + 7},366M${x + 7},380L${x - 9},366" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
        default: return `<ellipse cx="${x - 2}" cy="392" rx="15" ry="8.5" fill="${c}" ${st(dk)}/><path d="M${x - 10},383Q${x},377 ${x + 9},383" fill="none" ${st(dk, 3)}/><circle cx="${x - 1}" cy="380" r="2.2" fill="#ffe27a"/>`;
      }
    };
    return one(136) + mirror(one(136));
  }

  /* ---------- 드레스 ---------- */
  const BODICE = 'M125,197Q138,208 150,201Q162,208 175,197L172,248Q150,255 128,248Z';
  const puff = (c, dk) => { const p = `<ellipse cx="119" cy="205" rx="16" ry="14" fill="${c}" ${st(dk)}/><path d="M108,214Q119,220 131,213" fill="none" ${st(dk, 1.6)}/><path d="M110,200Q119,193 128,200" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>`; return p + mirror(p); };
  function dress(d) {
    if (!d) return { under: '', over: '' };
    const m = d.main, sub = d.sub || shade(m, 0.55), ac = d.accent || '#ffd84d', dk = shade(m, -0.33), S = st(dk), acd = shade(ac, -0.3), mo = d.motif || 'star';
    let under = '', over = '';
    if (EXT.dress[d.type]) return EXT.dress[d.type](d, { m, sub, ac, dk, S, acd, mo });
    switch (d.type) {
      case 'ballgown': {
        const g = grad(shade(sub, 0.3), sub), g2 = grad(shade(m, 0.2), shade(m, -0.08)), SK = 'M130,244C84,262 54,330 44,382Q150,410 256,382C246,330 216,262 170,244Z';
        under = g.def + g2.def + scallops([48, 384], [150, 414], [252, 384], 12, 10, '#fff', shade(sub, -0.22)) + `<path d="${SK}" fill="${g.id}" ${st(shade(sub, -0.3))}/>`;
        [[322, 22], [352, 30]].forEach(([y, w]) => { under += scallops([150 - w, y], [150, y + 8], [150 + w, y], Math.round(w / 6), 5, '#fff', shade(sub, -0.2)); });
        under += sparkle(150, 300, 6, ac) + sparkle(141, 374, 5, ac) + sparkle(160, 382, 5, ac) + sparkle(150, 396, 4, ac);
        const panel = `<path d="M130,244C84,262 54,330 44,382Q78,394 108,398C110,340 128,292 150,256Z" fill="${g2.id}" ${S}/><path d="M108,398C110,340 128,292 150,256" fill="none" stroke="${ac}" stroke-width="3.6" stroke-linecap="round"/>` +
          `<path d="M92,300Q84,340 82,384" fill="none" stroke="${dk}" stroke-width="1.3" opacity=".3"/>` +
          `<path d="M50,366Q76,380 104,384" fill="none" stroke="${ac}" stroke-width="1.8" stroke-dasharray="1 6" stroke-linecap="round"/>` +
          motif(mo, 74, 350, 7, d.motifColor) + motif(mo, 96, 366, 6, d.motifColor) + sparkle(84, 316, 5, '#fff', .9) + sparkle(104, 334, 4, '#fff', .9) + sparkle(64, 372, 4, '#fff', .9) + `<circle cx="112" cy="300" r="1.8" fill="#fff"/><circle cx="72" cy="330" r="1.8" fill="#fff"/><circle cx="118" cy="352" r="1.8" fill="#fff"/>`;
        under += panel + mirror(panel) + vol(SK) + hl('M112,282Q84,330 70,376');
        under += `<path d="${BODICE}" fill="${g2.id}" ${S}/><path d="M142,204Q150,200 158,204L155,248L145,248Z" fill="${shade(sub, 0.3)}" ${st(acd, 1.2)}/><circle cx="150" cy="214" r="2" fill="${ac}"/><circle cx="150" cy="226" r="2" fill="${ac}"/><circle cx="150" cy="238" r="2" fill="${ac}"/>` +
          `<path d="M125,197Q138,208 150,201Q162,208 175,197" fill="none" stroke="${ac}" stroke-width="3.4" stroke-linecap="round"/>` +
          `<path d="M128,240Q150,256 172,240L172,249Q150,266 128,249Z" fill="${ac}" ${st(acd, 1.6)}/>`;
        over = puff(shade(m, 0.22), dk);
        if (d.gloves) { const gl = line('M111,236Q104,250 101,262', shade(d.gloves, -0.18), 17.6) + line('M111,236Q104,250 101,262', d.gloves, 15.2) + `<circle cx="100" cy="266" r="9.7" fill="${d.gloves}" ${st(shade(d.gloves, -0.2), 2)}/>`; over = gl + mirror(gl) + over; }
        break;
      }
      case 'aline': {
        const g = grad(shade(m, 0.1), shade(m, -0.08)), SK = 'M129,244C108,270 94,306 86,334Q150,354 214,334C206,306 192,270 171,244Z';
        under = g.def + `<path d="${SK}" fill="${g.id}" ${S}/><path d="M90,320Q150,340 210,320L214,334Q150,354 86,334Z" fill="${d.patch ? shade(m, -0.16) : sub}" ${S}/>` + vol(SK) + hl('M118,270Q104,300 98,326');
        if (d.apron) under += `<path d="M136,250C128,278 122,302 118,324Q150,334 182,324C178,302 172,278 164,250Z" fill="${d.apron}" ${st(shade(d.apron, -0.25), 1.8)}/><path d="M156,290h16v14q-8,5 -16,0Z" fill="${shade(d.apron, -0.07)}" ${st(shade(d.apron, -0.3), 1.4)}/>`;
        if (d.patch) under += `<rect x="96" y="294" width="16" height="14" rx="2" transform="rotate(-12 104 301)" fill="${d.patch}" stroke="${shade(d.patch, -0.4)}" stroke-width="1.4" stroke-dasharray="3 2.4"/><rect x="188" y="276" width="13" height="13" rx="2" transform="rotate(14 194 282)" fill="${shade(d.patch, 0.3)}" stroke="${shade(d.patch, -0.4)}" stroke-width="1.4" stroke-dasharray="3 2.4"/>`;
        else under += motif(mo, 104, 306, 6, d.motifColor) + motif(mo, 196, 306, 6, d.motifColor) + (d.apron ? '' : motif(mo, 150, 312, 6, d.motifColor));
        under += `<path d="M124,196Q150,206 176,196L172,248Q150,255 128,248Z" fill="${m}" ${S}/>` +
          `<path d="M150,202Q138,194 127,197Q128,212 146,211Z" fill="#fff" ${st('#d9c3cf', 1.6)}/><path d="M150,202Q162,194 173,197Q172,212 154,211Z" fill="#fff" ${st('#d9c3cf', 1.6)}/>` +
          `<path d="M143,220L157,228M157,220L143,228M143,232L157,240M157,232L143,240" stroke="${ac}" stroke-width="1.8" stroke-linecap="round"/>` +
          `<path d="M129,242Q150,250 171,242L172,250Q150,258 128,250Z" fill="${ac}" ${st(acd, 1.6)}/>`;
        const cap = `<path d="M112,196Q124,190 134,198Q128,214 110,212Z" fill="${shade(m, 0.2)}" ${S}/>`;
        over = cap + mirror(cap);
        break;
      }
      case 'frill': {
        const tier = (y0, w0, y1, w1, col) => scallops([150 - w1, y1], [150, y1 + 14], [150 + w1, y1], Math.round(w1 / 9), 7, shade(col, 0.4), shade(col, -0.28)) +
          `<path d="M${150 - w0},${y0}Q150,${y0 - 6} ${150 + w0},${y0}L${150 + w1},${y1}Q150,${y1 + 14} ${150 - w1},${y1}Z" fill="${col}" ${st(shade(col, -0.3))}/>`;
        under = tier(318, 54, 362, 72, m) + motif(mo, 104, 350, 6, d.motifColor) + motif(mo, 150, 358, 6, d.motifColor) + motif(mo, 196, 350, 6, d.motifColor) +
          tier(280, 38, 322, 56, sub) + `<path d="M100,312Q150,326 200,312" fill="none" stroke="${ac}" stroke-width="1.8" stroke-dasharray="1 6" stroke-linecap="round"/>` +
          tier(244, 22, 284, 40, m) + vol('M128,244L172,244L222,362Q150,380 78,362Z') + hl('M124,262Q104,310 92,356') +
          `<path d="${BODICE}" fill="${m}" ${S}/><path d="M125,197Q138,208 150,201Q162,208 175,197" fill="none" stroke="${ac}" stroke-width="3.2" stroke-linecap="round"/>` +
          `<path d="M128,240Q150,250 172,240L172,249Q150,259 128,249Z" fill="${ac}" ${st(acd, 1.6)}/>` + motif(mo === 'snow' ? 'star' : mo, 150, 222, 6.5, mo === 'snow' ? '#fff' : d.motifColor);
        const fr = `<path d="M110,198Q120,188 134,196Q132,210 122,212Q112,214 108,208Z" fill="${sub}" ${st(shade(sub, -0.3))}/>`;
        over = fr + mirror(fr);
        break;
      }
      case 'tutu': {
        under = `<path d="M124,246Q80,262 66,304Q88,318 108,306Q128,322 150,308Q172,322 192,306Q212,318 234,304Q220,262 176,246Z" fill="${sub}" opacity=".9" ${st(shade(sub, -0.25), 1.8)}/>` +
          `<path d="M126,244Q92,256 82,288Q100,298 116,288Q134,300 150,290Q166,300 184,288Q200,298 218,288Q208,256 174,244Z" fill="${shade(m, 0.35)}" opacity=".92" ${st(shade(m, -0.1), 1.8)}/>` +
          `<path d="${BODICE}" fill="${m}" ${S}/>` + star(150, 222, 8, ac, acd) + star(104, 282, 5, ac) + star(196, 282, 5, ac) + star(128, 296, 4, ac) + star(172, 296, 4, ac) + sparkle(150, 276, 5, '#fff') +
          `<path d="M128,242Q150,250 172,242L172,249Q150,257 128,249Z" fill="${ac}" ${st(acd, 1.4)}/>`;
        const strap = `<path d="M130,198L134,188" stroke="${m}" stroke-width="5" stroke-linecap="round"/>`;
        over = strap + mirror(strap);
        break;
      }
      case 'hanbok': {
        const g = grad(m, shade(m, 0.25)), rb = d.ribbon || '#e8456b', SK = 'M124,214C96,250 68,330 58,386Q150,410 242,386C232,330 204,250 176,214Z';
        under = g.def + `<path d="${SK}" fill="${g.id}" ${S}/><path d="M66,364Q150,388 234,364" fill="none" stroke="${ac}" stroke-width="5" stroke-dasharray="2 7" stroke-linecap="round"/>` + vol(SK) + hl('M112,260Q86,320 76,376') +
          `<path d="M121,192L150,200L179,192L183,226Q150,236 117,226Z" fill="${sub}" ${st(shade(sub, -0.3))}/>` +
          line('M132,188L154,222', shade(sub, -0.3), 10) + line('M132,188L154,222', rb, 7) + line('M134,187L154,218', '#fff', 2.4) +
          line('M168,188L151,214', shade(sub, -0.3), 10) + line('M168,188L151,214', rb, 7) + line('M166,187L151,210', '#fff', 2.4) +
          line('M156,222Q150,262 140,296', rb, 8) + line('M156,222Q162,250 164,272', rb, 8) + `<circle cx="156" cy="222" r="6" fill="${rb}" ${st(shade(rb, -0.3), 1.4)}/>`;
        const sl = `<path d="M119,191C96,204 84,240 88,266L113,270C113,246 123,226 136,210Z" fill="${sub}" ${st(shade(sub, -0.3))}/><path d="M88,254L88,266L113,270L113,258Z" fill="${rb}" ${st(shade(rb, -0.3), 1.4)}/>`;
        over = sl + mirror(sl);
        break;
      }
    }
    return { under, over };
  }

  /* ---------- 액세서리 · 소품 ---------- */
  function accBack(list, cfg) {
    let s = '';
    if (list.includes('wings')) { const w = `<ellipse cx="88" cy="222" rx="52" ry="30" transform="rotate(-28 88 222)" fill="#d9f4ff" opacity=".8" ${st('#8fd0ea', 2)}/><ellipse cx="98" cy="270" rx="34" ry="20" transform="rotate(24 98 270)" fill="#f0e2ff" opacity=".8" ${st('#b99be0', 2)}/>`; s += w + mirror(w); }
    if (list.includes('cape')) { const c = cfg.capeColor || '#e23b4e'; s += `<path d="M122,194C92,240 78,320 72,384Q150,404 228,384C222,320 208,240 178,194Z" fill="${c}" ${st(shade(c, -0.35))}/>`; }
    EXT.back.forEach(f => { s += f(list, cfg); });
    return s;
  }
  function accNeck(list, cfg) {
    let s = '';
    if (list.includes('necklace')) s += `<path d="M135,190Q150,207 165,190" fill="none" stroke="#f2b632" stroke-width="2.6" stroke-linecap="round"/><circle cx="150" cy="201" r="4.6" fill="${cfg.gem || '#7fd6ff'}" ${st('#c8921d', 1.4)}/>`;
    if (list.includes('pearls')) s += scallops([135, 190], [150, 208], [165, 190], 6, 3.2, '#fff', '#c9b8c6');
    if (list.includes('capeclasp')) { const c = cfg.capeColor || '#e23b4e'; s += `<path d="M120,194Q150,208 180,194Q166,214 150,210Q134,214 120,194Z" fill="${c}" ${st(shade(c, -0.35), 1.6)}/><circle cx="150" cy="206" r="4" fill="#ffd84d" ${st('#c8921d', 1.2)}/>`; }
    EXT.neck.forEach(f => { s += f(list, cfg); });
    return s;
  }
  function accHead(list, cfg) {
    let s = ''; const ac = cfg.accColor || '#ff7fa8';
    if (list.includes('hairband')) s += line('M86,104C92,36 208,36 214,104', shade(ac, -0.3), 10) + line('M86,104C92,36 208,36 214,104', ac, 7.5) + bow(196, 60, 12, ac, 35);
    if (list.includes('flowercrown')) { s += line('M90,92C100,40 200,40 210,92', '#6dbf73', 5);[[98, 76, '#ffb3c7'], [120, 58, '#fff'], [150, 50, '#ffc86b'], [180, 58, '#fff'], [202, 76, '#ffb3c7']].forEach(p => s += flower(p[0], p[1], 8, p[2])); }
    if (list.includes('leafcrown')) { s += line('M90,92C100,40 200,40 210,92', '#5aa864', 4.4);[[98, 76, -60], [122, 58, -30], [150, 51, 0], [178, 58, 30], [202, 76, 60]].forEach((p, i) => { s += leaf(p[0] - 6, p[1], 8, p[2] - 90, '#7ccf8a') + bell(p[0], p[1], 7, i % 2 ? '#fff' : '#8f9cf5'); }); }
    if (list.includes('circlet')) s += line('M90,92C104,42 196,42 210,92', '#dfe6f5', 4.4) + snowflake(150, 56, 10, '#fff', 2.4) + `<circle cx="150" cy="56" r="3.2" fill="#bfe9ff"/>` + snowflake(110, 72, 6, '#fff', 1.8) + snowflake(190, 72, 6, '#fff', 1.8);
    if (list.includes('tiara')) s += `<path d="M122,74Q150,62 178,74L183,50L167,62L150,32L133,62L117,50Z" fill="#ffd84d" ${st('#c8921d', 2)}/><circle cx="150" cy="50" r="5" fill="${cfg.gem || '#ff6f91'}" ${st('#c8921d', 1.2)}/><circle cx="131" cy="66" r="3" fill="#fff"/><circle cx="169" cy="66" r="3" fill="#fff"/>` + sparkle(150, 26, 5, '#fff');
    if (list.includes('bigbow')) s += bow(150, 52, 17, ac, 0);
    if (list.includes('starpin')) s += star(200, 86, 10, '#ffd84d', '#c8921d') + star(186, 70, 5, '#fff3b0', '#c8921d');
    if (list.includes('rosepin')) s += flower(200, 86, 9, '#ff8fb0', '#ffe27a') + leaf(206, 96, 6, 40);
    EXT.head.forEach(f => { s += f(list, cfg); });
    return s;
  }
  function prop(type, cfg) { // 오른손(화면에서 오른쪽)에 든 소품
    if (!type) return '';
    const x = 200, y = 262, k = cfg.skin, glove = (cfg.dress || {}).gloves, thumb = `<circle cx="${x - 3}" cy="${y + 3}" r="5" fill="${glove || k}" ${st(shade(glove || k, -0.25), 1.6)}/>`;
    if (EXT.prop[type]) return EXT.prop[type](x, y, thumb, cfg);
    switch (type) {
      case 'apple': return apple(x + 3, y - 12, 12) + thumb;
      case 'slipper': return `<path d="M${x - 14},${y - 6}q2,-12 12,-9q7,3 14,-6q8,0 8,10q0,7 -7,7h-22q-5,0 -5,-2Z" fill="#cfefff" opacity=".9" ${st('#7fb8d8', 2)}/><path d="M${x - 8},${y - 11}q6,-3 11,1" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` + sparkle(x + 18, y - 22, 6, '#fff') + sparkle(x - 14, y - 20, 4, '#fff6c4') + thumb;
      case 'flowers': return line(`M${x},${y + 2}L${x - 8},${y - 22}M${x},${y + 2}L${x + 2},${y - 28}M${x},${y + 2}L${x + 12},${y - 20}`, '#4f9a4f', 2.4) + leaf(x - 2, y - 6, 7, -150) + leaf(x + 2, y - 6, 7, -30) + bell(x - 8, y - 24, 8, '#8f9cf5') + bell(x + 2, y - 31, 8.5, '#b79cff') + bell(x + 13, y - 22, 7.5, '#fff') + thumb;
      default: return line(`M${x - 2},${y + 10}L${x + 26},${y - 66}`, '#b9805a', 5) + star(x + 29, y - 76, 17, '#ffd84d', '#c8921d') + sparkle(x + 50, y - 94, 6, '#fff') + sparkle(x + 12, y - 96, 4, '#ffe9a8') + thumb;
    }
  }

  /* ---------- 조립 ---------- */
  function inner(cfg) {
    const acc = cfg.acc || [], b = body(cfg), d = dress(cfg.dress);
    return hairBack(cfg.hair) + accBack(acc, cfg) + b.legs + shoes(cfg.shoes) + b.torso + d.under + b.arms + d.over + accNeck(acc, cfg) +
      hairMid(cfg.hair) + prop(cfg.prop, cfg) + head(cfg) + face(cfg) + hairFront(cfg.hair) + accHead(acc, cfg);
  }
  function stand() {
    const g = grad('#ffffff', '#e4dcee');
    return g.def + `<ellipse cx="150" cy="406" rx="104" ry="15" fill="#c4b9d0"/><ellipse cx="150" cy="400" rx="104" ry="15" fill="${g.id}" stroke="#d6cce2" stroke-width="1.5"/><ellipse cx="150" cy="400" rx="90" ry="11" fill="none" stroke="#ece6f3" stroke-width="1.5"/><ellipse cx="150" cy="399" rx="60" ry="6.5" fill="#000" opacity=".1"/>`;
  }
  function draw(cfg, opt = {}) {
    const floor = opt.base ? stand() : opt.shadow === false ? '' : '<ellipse cx="150" cy="402" rx="78" ry="10" fill="#000" opacity=".09"/>';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opt.viewBox || '0 0 300 440'}" ${opt.attrs || ''}>${floor}${inner(cfg)}</svg>`;
  }
  // e = { dress: { 이름: (d, 색) => ({ under, over }) }, back/neck/head: [(list, cfg) => svg], prop: { 이름: (x, y, thumb, cfg) => svg } }
  function extend(e) { Object.assign(EXT.dress, e.dress || {}); Object.assign(EXT.prop, e.prop || {}); ['back', 'neck', 'head'].forEach(k => { if (e[k]) EXT[k].push(e[k]); }); }
  const kit = { f1, st, mirror, line, scallops, qpt, grad, vol, hl, BODICE, puff, ARM };
  const api = { draw, inner, shade, star, sparkle, heart, bow, flower, snowflake, apple, leaf, bell, motif, extend, kit };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Doll4 = api;
})(typeof window !== 'undefined' ? window : globalThis);
