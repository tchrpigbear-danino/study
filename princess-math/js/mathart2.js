/* 수학 그림 더하기 — 새 활동과 뒤 학기에서 쓰는 그림 (mathart.js 뒤에 읽는다) */
(function (root) {
  const M = root.MathArt, { box, cyl, ball, S, svg, shade, f1 } = M.prim;
  const X = {};
  // 그림 크기만 바꾸기 (svg 글의 width/height를 k배로)
  X.resize = (s, k) => s.replace(/width="([\d.]+)" height="([\d.]+)"/, (_, w, h) => `width="${f1(w * k)}" height="${f1(h * k)}"`);
  // 색을 정할 수 있는 입체 모양
  X.solid = (cls, c, size = 90) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">${cls === 'box' ? box(20, 28, 50, 46, 14, c) : cls === 'cyl' ? cyl(50, 24, 24, 9, 54, c) : ball(50, 52, 31, c)}</svg>`;
  // 아래쪽을 가린 그림 (일부분만 보여 주기)
  X.peek = inner => `<div class="peek">${inner}<i></i></div>`;
  // 여러 모양으로 쌓아 만든 것: 아래부터 상자, 둥근 기둥, 공
  X.build = (rows) => `<div class="build">${rows.map(r => `<div>${r.join('')}</div>`).join('')}</div>`;
  // 칸으로 넓이를 알 수 있는 모양 (w×h칸 색칠, 바탕은 5×4칸)
  X.gridShape = (w, h, c, u = 30) => {
    let s = '';
    for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) { const on = x < w && y >= 4 - h; s += `<rect x="${2 + x * u}" y="${2 + y * u}" width="${u}" height="${u}" fill="${on ? c : '#fff'}" ${S(on ? shade(c, -0.3) : '#e3d6e6', 1.6)}/>`; }
    return svg(5 * u + 4, 4 * u + 4, s);
  };
  X.bigWord = w => `<div class="bignum word">${w}</div>`;

  /* ---------- 식 ---------- */
  // 가로셈: expr(23, '+', 4, '=', '?') — '?' 는 빈칸
  X.expr = (...t) => `<div class="eq">${t.map(v => v === '?' ? '<span class="box">?</span>' : /^[+−×=<>]$/.test(v) ? `<b>${v}</b>` : `<span>${v}</span>`).join('')}</div>`;
  // 세로셈
  X.vert = (a, op, b) => `<div class="vert"><div><span>${a}</span></div><div><b>${op}</b><span>${b}</span></div><i></i><div><span class="q">?</span></div></div>`;
  X.stack = (...a) => `<div class="stack">${a.join('')}</div>`;
  // 차례로 늘어놓은 것 (null = 빈칸)
  X.seq = (items, cls = '') => `<div class="seq ${cls}${items.some(v => typeof v === 'number') ? ' txt' : ''}">${items.map(v => v == null ? '<span class="q">?</span>' : `<span>${v}</span>`).join('')}</div>`;

  /* ---------- 평면 모양 ---------- */
  const reg = (n, r = 40, rot = -90) => Array.from({ length: n }, (_, i) => { const a = (rot + i * 360 / n) * Math.PI / 180; return [f1(50 + r * Math.cos(a)), f1(52 + r * Math.sin(a))]; });
  const POLY = {
    tri: [[[50, 12], [92, 84], [8, 84]], [[16, 14], [16, 86], [88, 86]], [[8, 80], [94, 80], [68, 20]], [[50, 90], [10, 22], [90, 22]]],
    quad: [[[18, 18], [82, 18], [82, 82], [18, 82]], [[6, 28], [94, 28], [94, 72], [6, 72]], [[30, 22], [70, 22], [94, 80], [6, 80]], [[28, 24], [96, 24], [72, 78], [4, 78]], [[14, 22], [78, 12], [92, 84], [26, 70]]],
    pent: [reg(5, 42), [[50, 10], [88, 40], [88, 88], [12, 88], [12, 40]], [[20, 16], [80, 16], [94, 56], [50, 90], [6, 56]]],
    hex: [reg(6, 42, 0), reg(6, 42), [[24, 20], [76, 20], [96, 52], [76, 84], [24, 84], [4, 52]]],
  };
  // kind: circle·tri·quad·pent·hex, 도형이 아닌 것: oval(길쭉한 둥근 모양)·semi(반원)·ctri(굽은 선이 있는 것)·open3·open4(끊어진 것)
  X.flat = (kind, c, size = 90, v = 0, rot = 0) => {
    const dk = shade(c, -0.32), st = S(dk, 3); let b;
    if (kind === 'circle') b = `<circle cx="50" cy="50" r="39" fill="${c}" ${st}/>`;
    else if (kind === 'oval') b = `<ellipse cx="50" cy="50" rx="45" ry="26" fill="${c}" ${st}/>`;
    else if (kind === 'semi') b = `<path d="M8,70A42,42 0 0 1 92,70Z" fill="${c}" ${st}/>`;
    else if (kind === 'ctri') b = `<path d="M50,8L88,56Q50,118 12,56Z" fill="${c}" ${st}/>`;
    else if (kind === 'open3') b = `<path d="M40,26L10,84H90L60,26" fill="none" ${S(dk, 5)}/>`;
    else if (kind === 'open4') b = `<path d="M62,18H18V82H82V40" fill="none" ${S(dk, 5)}/>`;
    else { const set = POLY[kind]; b = `<polygon points="${set[v % set.length].map(p => p.join(',')).join(' ')}" fill="${c}" ${st}/>`; }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}"><g transform="rotate(${rot} 50 50)">${b}</g></svg>`;
  };
  X.POLY_N = { tri: POLY.tri.length, quad: POLY.quad.length, pent: POLY.pent.length, hex: POLY.hex.length };
  // ○ △ □ 모양인 물건 (1학년 2학기)
  const FLATOBJ = {
    coin: { cls: 'circle', name: '동전', body: () => `<circle cx="50" cy="50" r="38" fill="#f2c94c" ${S('#b8843a', 3)}/><circle cx="50" cy="50" r="29" fill="none" ${S('#b8843a', 2)}/><text x="50" y="60" text-anchor="middle" font-size="26" fill="#8a6220">100</text>` },
    pizza: { cls: 'circle', name: '피자', body: () => `<circle cx="50" cy="50" r="40" fill="#e9b872" ${S('#a8742f', 3)}/><circle cx="50" cy="50" r="33" fill="#ffd66b"/>` + [[36, 36], [62, 34], [50, 54], [34, 62], [66, 62]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#e8455a"/>`).join('') + `<path d="M50,17V83M17,50H83" stroke="#d9a04a" stroke-width="1.6"/>` },
    plate: { cls: 'circle', name: '접시', body: () => `<circle cx="50" cy="50" r="40" fill="#fff" ${S('#7fb8ff', 3)}/><circle cx="50" cy="50" r="27" fill="#f1f7ff" ${S('#b9d6f7', 2)}/>` + [0, 60, 120, 180, 240, 300].map(a => `<circle cx="${f1(50 + 34 * Math.cos(a * Math.PI / 180))}" cy="${f1(50 + 34 * Math.sin(a * Math.PI / 180))}" r="2.6" fill="#7fb8ff"/>`).join('') },
    button: { cls: 'circle', name: '단추', body: () => `<circle cx="50" cy="50" r="38" fill="#b79cff" ${S('#7a5fd0', 3)}/><circle cx="50" cy="50" r="28" fill="none" ${S('#7a5fd0', 2)}/>` + [[42, 42], [58, 42], [42, 58], [58, 58]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.4" fill="#fff" ${S('#7a5fd0', 1.4)}/>`).join('') },
    cookie: { cls: 'circle', name: '쿠키', body: () => `<circle cx="50" cy="50" r="39" fill="#d9a05b" ${S('#96652a', 3)}/>` + [[36, 34], [60, 30], [68, 52], [48, 50], [34, 62], [58, 70]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#6b3f1d"/>`).join('') },
    setsq: { cls: 'tri', name: '삼각자', body: () => `<path d="M14,10V88H90Z" fill="#9fe0d0" ${S('#3f9a86', 3)}/><path d="M30,48V74H56Z" fill="#fff" ${S('#3f9a86', 2)}/>` + [26, 38, 50, 62, 74].map(x => `<path d="M${x},88v-7" stroke="#3f9a86" stroke-width="1.6"/>`).join('') },
    gimbap: { cls: 'tri', name: '삼각김밥', body: () => `<path d="M50,10L92,84H8Z" fill="#fff" stroke="#b9a4c4" stroke-width="3" stroke-linejoin="round"/><path d="M30,58H70L80,84H20Z" fill="#2f3a2f" stroke="#1d241d" stroke-width="2" stroke-linejoin="round"/>` },
    sign: { cls: 'tri', name: '교통 표지판', body: () => `<path d="M50,10L92,84H8Z" fill="#ffd84d" stroke="#e23b4e" stroke-width="7" stroke-linejoin="round"/><path d="M50,36V60" stroke="#3a2a2a" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="72" r="4.4" fill="#3a2a2a"/>` },
    sandwich: { cls: 'tri', name: '샌드위치', body: () => `<path d="M10,84H90L10,14Z" fill="#fff3d6" ${S('#c9954a', 3)}/><path d="M18,76H74L18,28Z" fill="#fffaf0"/><path d="M12,84H88" stroke="#7ccf8a" stroke-width="5" stroke-linecap="round"/><path d="M16,79H80" stroke="#f0455a" stroke-width="3" stroke-linecap="round"/>` },
    flag: { cls: 'tri', name: '깃발', body: () => `<path d="M14,8V94" ${S('#9a7b8a', 5)}/><path d="M16,14L90,40L16,66Z" fill="#ff8fb0" ${S('#d9608f', 3)}/>` + D2star(38, 40) },
    frame: { cls: 'quad', name: '액자', body: () => `<rect x="10" y="10" width="80" height="80" rx="3" fill="#c98a4a" ${S('#8a5a26', 3)}/><rect x="22" y="22" width="56" height="56" fill="#dff3ff" ${S('#8a5a26', 2)}/><circle cx="62" cy="38" r="7" fill="#ffd84d"/><path d="M22,78L42,52L56,68L64,60L78,78Z" fill="#7ccf8a"/>` },
    note: { cls: 'quad', name: '공책', body: () => `<rect x="18" y="8" width="66" height="84" rx="3" fill="#7fb8ff" ${S('#4b86cc', 3)}/><rect x="30" y="24" width="42" height="18" rx="3" fill="#fff"/>` + [18, 32, 46, 60, 74].map(y => `<path d="M12,${y + 4}h12" stroke="#5a3d4a" stroke-width="3" stroke-linecap="round"/>`).join('') },
    window: { cls: 'quad', name: '창문', body: () => `<rect x="10" y="10" width="80" height="80" rx="2" fill="#dff3ff" ${S('#9a6a3a', 6)}/><path d="M50,10V90M10,50H90" stroke="#9a6a3a" stroke-width="5"/><path d="M20,36l12,-12M58,76l14,-14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` },
    hanky: { cls: 'quad', name: '손수건', body: () => `<rect x="10" y="10" width="80" height="80" rx="3" fill="#ffe1ec" ${S('#d9608f', 3)}/><rect x="18" y="18" width="64" height="64" fill="none" stroke="#ff8fb0" stroke-width="2" stroke-dasharray="5 4"/><path d="M50,60q-16,-12 -8,-20q6,-4 8,4q2,-8 8,-4q8,8 -8,20Z" fill="#ff6f91"/>` },
    choco: { cls: 'quad', name: '초콜릿', body: () => `<rect x="6" y="24" width="88" height="52" rx="4" fill="#7a4a26" ${S('#4a2a12', 3)}/><path d="M28,24V76M50,24V76M72,24V76M6,50H94" stroke="#4a2a12" stroke-width="2.4"/>` },
  };
  function D2star(x, y) { return `<circle cx="${x}" cy="${y}" r="7" fill="#fff" opacity=".85"/>`; }
  X.FLATOBJ = FLATOBJ; X.FLATOBJ_KEYS = Object.keys(FLATOBJ);
  X.fobj = (k, size = 100) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">${FLATOBJ[k].body()}</svg>`;
  // 아무 그림이나 흩어 놓기 (5×2 칸, 많아야 10개)
  X.scatterOf = (htmls, size = 84, W = 700, H = 250) => {
    const cw = W / 5, ch = H / 2, cells = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - .5); let s = '';
    htmls.slice(0, 10).forEach((h, i) => { const c = cells[i], x = (c % 5) * cw + (cw - size) / 2 + (Math.random() * 24 - 12), y = Math.floor(c / 5) * ch + (ch - size) / 2 + (Math.random() * 16 - 8); s += `<div style="position:absolute;left:${f1(x)}px;top:${f1(y)}px">${h}</div>`; });
    return `<div class="plate" style="width:${W}px;height:${H}px">${s}</div>`;
  };
  // 둘씩 짝 지은 동그라미
  X.pairsOf = (n, c = '#ff8fb0', d = 34) => {
    const g = d + 10, cols = Math.ceil(n / 2); let s = '';
    for (let i = 0; i < cols; i++) s += `<rect x="${i * (g + 8) + 2}" y="2" width="${g}" height="${g * 2}" rx="${g / 2}" fill="${i * 2 + 1 < n ? '#f6eef7' : 'none'}"/>`;
    for (let i = 0; i < n; i++) s += `<circle cx="${Math.floor(i / 2) * (g + 8) + 2 + g / 2}" cy="${(i % 2) * g + 2 + g / 2}" r="${d / 2}" fill="${c}" ${S(shade(c, -0.3), 2)}/>`;
    return svg(cols * (g + 8) - 4, g * 2 + 4, s);
  };
  // 두 가지 색으로 채운 10칸 틀 두 개 (a개 + b개)
  X.frame2 = (a, b, c = 40) => {
    let s = '';
    (a + b > 10 ? [0, 1] : [0]).forEach(f => { const x0 = 2 + f * (c * 5 + 22); s += `<rect x="${x0}" y="2" width="${c * 5}" height="${c * 2}" rx="8" fill="#fff" ${S('#b9a4c4', 3)}/>`; for (let i = 1; i < 5; i++) s += `<path d="M${x0 + i * c},2v${c * 2}" ${S('#d9cbe2', 2)}/>`; s += `<path d="M${x0},${2 + c}h${c * 5}" ${S('#d9cbe2', 2)}/>`; });
    for (let i = 0; i < a + b; i++) { const f = Math.floor(i / 10), j = i % 10, col = i < a ? '#ff8fb0' : '#7fb8ff'; s += `<circle cx="${2 + f * (c * 5 + 22) + (j % 5) * c + c / 2}" cy="${2 + Math.floor(j / 5) * c + c / 2}" r="${c * .35}" fill="${col}" ${S(shade(col, -0.3), 2)}/>`; }
    return svg(a + b > 10 ? c * 10 + 26 : c * 5 + 4, c * 2 + 4, s);
  };

  /* ---------- 시계 ---------- */
  X.clock = (h, m, size = 230) => {
    const P = (deg, r) => { const a = deg * Math.PI / 180; return `${f1(100 + r * Math.sin(a))},${f1(100 - r * Math.cos(a))}`; };
    let s = `<circle cx="100" cy="100" r="95" fill="#ff8fb0" ${S('#d9608f', 3)}/><circle cx="100" cy="100" r="85" fill="#fff"/>`;
    for (let i = 0; i < 60; i++) s += `<path d="M${P(i * 6, i % 5 ? 79 : 75)}L${P(i * 6, 84)}" stroke="${i % 5 ? '#b9a4c4' : '#5a3d4a'}" stroke-width="${i % 5 ? 1.2 : 2.6}"/>`;
    s += `<path d="M100,100L${P(m * 6, 72)}" stroke="#4b6fc9" stroke-width="4" stroke-linecap="round"/><path d="M100,100L${P((h % 12 + m / 60) * 30, 40)}" stroke="#e8456b" stroke-width="7.5" stroke-linecap="round"/>`;
    for (let n = 1; n <= 12; n++) { const [x, y] = P(n * 30, 61).split(','); s += `<text x="${x}" y="${f1(+y + 7.5)}" text-anchor="middle" font-size="21" fill="#3a2a3a" stroke="#fff" stroke-width="3.6" paint-order="stroke">${n}</text>`; }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}">${s}<circle cx="100" cy="100" r="6" fill="#3a2a3a"/></svg>`;
  };
  X.digital = (h, m) => `<div class="digital">${h}:${String(m).padStart(2, '0')}</div>`;

  /* ---------- 수 모형 (천·백·십·일) ---------- */
  const tile = (x, y, w, h, c, nx, ny) => {
    const dk = shade(c, -0.35); let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}" ${S(dk, 1.5)}/>`;
    for (let i = 1; i < nx; i++) s += `<path d="M${f1(x + i * w / nx)},${y}v${h}" stroke="${dk}" stroke-width=".7" opacity=".55"/>`;
    for (let i = 1; i < ny; i++) s += `<path d="M${x},${f1(y + i * h / ny)}h${w}" stroke="${dk}" stroke-width=".7" opacity=".55"/>`;
    return s;
  };
  X.blocks = (th, h, t, o) => {
    const g = [];
    const put = (n, per, cw, ch, draw) => { if (!n) return; const rows = Math.ceil(n / per); let s = ''; for (let i = 0; i < n; i++) s += draw((i % per) * cw, (rows - 1 - Math.floor(i / per)) * ch); g.push(svg(Math.min(n, per) * cw + 2, rows * ch + 2, s)); };
    put(th, 3, 66, 66, (x, y) => box(x + 2, y + 2, 48, 48, 13, '#c9a7ff') + `<path d="M${x + 2},${y + 39}h48M${x + 26},${y + 15}v48" stroke="#7a5fd0" stroke-width=".8" opacity=".6"/><text x="${x + 26}" y="${y + 46}" text-anchor="middle" font-size="15" fill="#4a3590">1000</text>`);
    put(h, 3, 60, 60, (x, y) => tile(x + 2, y + 4, 54, 54, '#8fb4ff', 10, 10));
    put(t, 9, 15, 60, (x, y) => tile(x + 2, y + 4, 11, 54, '#8fb4ff', 1, 10));
    put(o, 5, 18, 18, (x, y) => tile(x + 2, y + 3, 13, 13, '#ffb24d', 1, 1));
    return `<div class="blocks">${g.join('')}</div>`;
  };

  /* ---------- 길이 재기 ---------- */
  // n cm 자 위에 a~b cm 색 테이프 (b 없으면 자만)
  X.ruler = (n, a, b, c = '#ff8fb0', pc = 56) => {
    const W = n * pc + 60, x = v => f1(30 + v * pc); let s = '';
    if (b != null) s += `<rect x="${x(a)}" y="6" width="${f1((b - a) * pc)}" height="32" fill="${c}" ${S(shade(c, -0.32), 2)}/><path d="M${x(a)},40V64M${x(b)},40V64" stroke="#e8456b" stroke-width="2" stroke-dasharray="4 4"/>`;
    s += `<rect x="4" y="62" width="${W - 8}" height="72" rx="8" fill="#fff6c4" ${S('#c8921d', 2.4)}/>`;
    for (let v = 0; v <= n; v++) {
      s += `<path d="M${x(v)},62v28" stroke="#5a3d4a" stroke-width="2.4"/><text x="${x(v)}" y="122" text-anchor="middle" font-size="25" fill="#5a3d4a">${v}</text>`;
      if (v < n) for (let k = 1; k < 10; k++) s += `<path d="M${f1(30 + (v + k / 10) * pc)},62v${k === 5 ? 20 : 12}" stroke="#5a3d4a" stroke-width="1.2"/>`;
    }
    return svg(W, 138, s);
  };
  // 물건을 단위(클립, 지우개)로 재기
  X.unitRow = (n, kind, c = '#7fb8ff') => {
    const w = kind === 'clip' ? 78 : 104, W = n * w + 8; let s = `<rect x="4" y="6" width="${n * w}" height="34" rx="4" fill="${c}" ${S(shade(c, -0.32), 2)}/><path d="M4,44V58M${4 + n * w},44V58" stroke="#e8456b" stroke-width="2" stroke-dasharray="4 4"/>`;
    for (let i = 0; i < n; i++) {
      const x = 4 + i * w;
      s += kind === 'clip' ? `<path d="M${x + 14},70H${x + w - 16}a11,11 0 0 1 0,22H${x + 16}a8,8 0 0 1 0,-16H${x + w - 22}" fill="none" ${S('#8a93a6', 4)}/>`
        : `<rect x="${x + 2}" y="62" width="${w - 4}" height="34" rx="6" fill="#fff" ${S('#35579a', 2)}/><rect x="${x + 2}" y="62" width="${f1(w * .62)}" height="34" rx="6" fill="#5b8fe0" ${S('#35579a', 2)}/>`;
    }
    return svg(W, 102, s);
  };

  /* ---------- 쌓기나무 ---------- */
  // hs[줄][칸] = 높이. 첫 줄이 뒤쪽
  X.cubes = (hs, s = 46, c = '#ffd28a') => {
    const Rn = hs.length, Cn = hs[0].length, d = Math.round(s * .42), mx = Math.max(1, ...hs.flat()), W = Cn * s + Rn * d + 6, H = mx * s + Rn * d + 6; let b = '';
    for (let r = 0; r < Rn; r++) for (let col = 0; col < Cn; col++) for (let z = 0; z < hs[r][col]; z++) b += box(3 + col * s + (Rn - 1 - r) * d, H - 3 - (z + 1) * s - (Rn - r) * d, s, s, d, c);
    return svg(W, H, b);
  };
  // 칸으로 만든 모양 (늘어나는 무늬). list = [[x, y], …], y는 아래부터
  X.cells = (list, u = 30, c = '#ff8fb0') => {
    const mx = Math.max(...list.map(p => p[0])) + 1, my = Math.max(...list.map(p => p[1])) + 1;
    return svg(mx * u + 4, my * u + 4, list.map(p => `<rect x="${2 + p[0] * u}" y="${2 + (my - 1 - p[1]) * u}" width="${u}" height="${u}" rx="4" fill="${c}" ${S(shade(c, -0.3), 2)}/>`).join(''));
  };
  // 줄 맞춘 점 (몇 개씩 몇 줄)
  X.dotArray = (rows, cols, c = '#ff8fb0', d = 28) => {
    const g = d + 8; let s = '';
    for (let r = 0; r < rows; r++) { s += `<rect x="2" y="${2 + r * (g + 4)}" width="${cols * g + 8}" height="${g}" rx="${g / 2}" fill="#f6eef7"/>`; for (let k = 0; k < cols; k++) s += `<circle cx="${6 + k * g + g / 2}" cy="${2 + r * (g + 4) + g / 2}" r="${d / 2}" fill="${c}" ${S(shade(c, -0.3), 1.6)}/>`; }
    return svg(cols * g + 12, rows * (g + 4), s);
  };
  // 접시마다 같은 수만큼 담은 물건 (n접시, each개씩)
  X.groups = (n, each, k, size) => {
    const per = each <= 3 ? each : each === 4 ? 2 : each <= 6 ? 3 : each <= 8 ? 4 : 3, sz = size || Math.max(26, Math.min(52, Math.floor((1040 / n - 34) / per) - 4));
    return `<div class="groups">${Array.from({ length: n }, () => `<div class="gp" style="width:${per * (sz + 4) + 4}px">${M.icon(k, sz).repeat(each)}</div>`).join('')}</div>`;
  };

  /* ---------- 표 · 그래프 · 달력 · 수 배열표 ---------- */
  const td = (v, cls = '') => v === '?' ? `<td class="q">?</td>` : `<td${cls ? ` class="${cls}"` : ''}>${v}</td>`;
  // 줄마다 첫 칸은 제목
  X.table = rows => `<table class="tbl">${rows.map(r => `<tr>${r.map((v, j) => j ? td(v) : `<th>${v}</th>`).join('')}</tr>`).join('')}</table>`;
  // ○로 나타낸 그래프
  X.graph = (cats, vals, max, unit = '명') => {
    let s = '';
    for (let y = max; y >= 1; y--) s += `<tr><th>${y}</th>${vals.map(v => `<td>${v >= y ? '○' : ''}</td>`).join('')}</tr>`;
    return `<table class="tbl graph">${s}<tr><th class="corner">수(${unit})</th>${cats.map(c => `<th>${c}</th>`).join('')}</tr></table>`;
  };
  // 달력: start = 1일의 요일(0 = 일요일). o.blank = 가릴 날, o.hi = 색칠할 날들
  X.calendar = (month, start, days, o = {}) => {
    const cells = Array.from({ length: start }, () => '').concat(Array.from({ length: days }, (_, i) => i + 1)); while (cells.length % 7) cells.push('');
    let s = `<tr>${['일', '월', '화', '수', '목', '금', '토'].map((w, j) => `<th class="${j === 0 ? 'sun' : j === 6 ? 'sat' : ''}">${w}</th>`).join('')}</tr>`;
    for (let r = 0; r < cells.length / 7; r++) s += `<tr>${cells.slice(r * 7, r * 7 + 7).map((v, j) => v === o.blank ? td('?') : td(v, [(o.hi || []).includes(v) ? 'hi' : '', j === 0 ? 'sun' : j === 6 ? 'sat' : ''].join(' ').trim())).join('')}</tr>`;
    return `<table class="tbl cal"><caption>${month}월</caption>${s}</table>`;
  };
  // 수 배열표: from부터 한 줄에 10개씩 rows줄
  X.chart = (from, rows, o = {}) => {
    let s = '';
    for (let r = 0; r < rows; r++) s += `<tr>${Array.from({ length: 10 }, (_, k) => { const v = from + r * 10 + k; return v === o.blank ? td('?') : td(v, (o.hi || []).includes(v) ? 'hi' : ''); }).join('')}</tr>`;
    return `<table class="tbl chart">${s}</table>`;
  };
  // 덧셈표 · 곱셈표: fn(r, c) 값, blank = [r, c] 빈칸, hi(r, c) 색칠
  X.opTable = (sym, rs, cs, fn, blank, hi) => `<table class="tbl chart op"><tr><th>${sym}</th>${cs.map(c => `<th>${c}</th>`).join('')}</tr>${rs.map(r => `<tr><th>${r}</th>${cs.map(c => blank && blank[0] === r && blank[1] === c ? td('?') : td(fn(r, c), hi && hi(r, c) ? 'hi' : '')).join('')}</tr>`).join('')}</table>`;
  // 색칠한 칸 무늬. rows = 색 이름 줄들, null = 빈칸
  X.colorGrid = (rows, u = 64) => svg(rows[0].length * u + 4, rows.length * u + 4, rows.map((r, y) => r.map((c, x) => c == null ? `<rect x="${2 + x * u}" y="${2 + y * u}" width="${u}" height="${u}" fill="#fff6fa" stroke="#ff8fb0" stroke-width="3" stroke-dasharray="7 6"/><text x="${2 + x * u + u / 2}" y="${2 + y * u + u * .68}" text-anchor="middle" font-size="${u * .56}" fill="#ff8fb0">?</text>` : `<rect x="${2 + x * u}" y="${2 + y * u}" width="${u}" height="${u}" fill="${c}" ${S('#fff', 3)}/>`).join('')).join(''));
  // 길이를 견주는 색 테이프들: list = [[이름, cm, 색]]
  X.tapes = (list, k = 44) => { const mx = Math.max(...list.map(t => t[1])); return svg(70 + mx * k + 120, list.length * 56 + 4, list.map(([nm, n, c], j) => `<text x="30" y="${j * 56 + 40}" text-anchor="middle" font-size="28" fill="#5a3d4a">${nm}</text><rect x="64" y="${j * 56 + 10}" width="${n * k}" height="38" fill="${c}" ${S(shade(c, -0.32), 2)}/><text x="${76 + n * k}" y="${j * 56 + 40}" font-size="28" fill="#5a3d4a">${n} cm</text>`).join('')); };
  // 겹치지 않게 이어 붙인 색 테이프
  X.tapeJoin = (a, b, unit = 'cm') => { const k = Math.min(40, 860 / (a + b)); return svg((a + b) * k + 8, 96, `<rect x="4" y="38" width="${f1(a * k)}" height="42" fill="#ff8fb0" ${S('#d9608f', 2)}/><rect x="${f1(4 + a * k)}" y="38" width="${f1(b * k)}" height="42" fill="#7fb8ff" ${S('#4b86cc', 2)}/><text x="${f1(4 + a * k / 2)}" y="28" text-anchor="middle" font-size="27" fill="#5a3d4a">${a} ${unit}</text><text x="${f1(4 + a * k + b * k / 2)}" y="28" text-anchor="middle" font-size="27" fill="#5a3d4a">${b} ${unit}</text>`); };
  // 묶음이 보이는 칸 띠 (n칸, g칸마다 띄움)
  X.unitBar = (n, g, c = '#ff8fb0', u = 30) => { let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${2 + i * u + Math.floor(i / g) * 8}" y="2" width="${u}" height="${u}" rx="4" fill="${c}" ${S(shade(c, -0.3), 2)}/>`; return svg(n * u + Math.floor((n - 1) / g) * 8 + 4, u + 4, s); };
  Object.assign(M, X);
})(typeof window !== 'undefined' ? window : globalThis);
