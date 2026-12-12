/* 화려한 드레스와 새 장식 — Doll4.extend로 더한다 (doll4.js 뒤에 읽는다)
   드레스 모양: tiered 층층 케이크 · mermaid 인어 · petal 꽃잎 · starry 별빛 밤하늘 · grand 리본 무도회 · rose 장미 정원 · rainbow 무지개 · butterfly 나비 · pearl 진주 레이스
   장식: 머리 pearltiara · queencrown · veil · butterflypin · starband · heartclip / 목 choker · locket / 등 butterflywings · backbow / 손 fan · parasol · purse · mirror · heartwand */
(function (root) {
  const D = root.Doll4, { shade, star, sparkle, heart, bow, flower, leaf } = D, { f1, st, mirror, line, scallops, qpt, grad, vol, hl, BODICE, puff } = D.kit;
  const BALL = 'M130,244C84,262 54,330 44,382Q150,410 256,382C246,330 216,262 170,244Z';      // 넓게 퍼지는 무도회 치마
  const LONG = 'M128,244C102,276 82,340 72,392Q150,412 228,392C218,340 198,276 172,244Z';      // 바닥까지 닿는 A라인
  // 몸판: 하트 모양 목선 + 허리띠
  const bodice = (fill, dk, ac, extra = '') => `<path d="${BODICE}" fill="${fill}" ${st(dk)}/>` + extra +
    `<path d="M125,197Q138,208 150,201Q162,208 175,197" fill="none" stroke="${ac}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<path d="M128,240Q150,250 172,240L172,249Q150,259 128,249Z" fill="${ac}" ${st(shade(ac, -0.3), 1.6)}/>`;
  const sheerSleeve = (c, op = .55) => { const s = `<path d="M121,197C100,206 90,228 94,250C106,246 118,232 130,206Z" fill="${c}" opacity="${op}" ${st(shade(c, -0.25), 1.4)}/>`; return s + mirror(s); };
  const rose = (x, y, r, c) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" ${st(shade(c, -0.3), 1.4)}/><path d="M${f1(x - r * .5)},${f1(y + r * .1)}q${f1(r * .4)},${f1(-r * .75)} ${f1(r * .85)},${f1(-r * .1)}q${f1(-r * .05)},${f1(r * .6)} ${f1(-r * .6)},${f1(r * .55)}q${f1(-r * .35)},${f1(-r * .35)} ${f1(r * .1)},${f1(-r * .55)}" fill="none" stroke="${shade(c, -0.32)}" stroke-width="1.3" stroke-linecap="round"/>`;
  const pearls = (p0, c, p1, n, r = 2.8) => scallops(p0, c, p1, n, r, '#fff', '#c9b8c6');

  const dress = {
    // 층층 케이크 드레스: 바닥까지 네 층, 층마다 리본
    tiered(d, { m, sub, ac, dk }) {
      const tier = (y0, w0, y1, w1, col) => scallops([150 - w1, y1], [150, y1 + 14], [150 + w1, y1], Math.round(w1 / 8), 7, shade(col, 0.45), shade(col, -0.28)) +
        `<path d="M${150 - w0},${y0}Q150,${y0 - 6} ${150 + w0},${y0}L${150 + w1},${y1}Q150,${y1 + 14} ${150 - w1},${y1}Z" fill="${col}" ${st(shade(col, -0.3))}/>`;
      const T = [[352, 78, 394, 102, m], [316, 60, 358, 82, sub], [280, 42, 322, 63, m], [244, 24, 286, 45, sub]];
      let u = T.map(t => tier(...t)).join('') + vol('M126,244L174,244L252,394Q150,414 48,394Z') + hl('M122,262Q92,330 70,388');
      [[322, 63], [394, 102]].forEach(([y, w]) => { u += bow(150 - w * .62, y + 4, 7, ac) + bow(150 + w * .62, y + 4, 7, ac); });
      u += sparkle(112, 344, 5, '#fff') + sparkle(186, 300, 4, '#fff') + sparkle(196, 376, 5, '#fff') + sparkle(98, 384, 4, '#fff');
      u += bodice(m, dk, ac) + bow(150, 246, 9, ac, 0, true);
      return { under: u, over: puff(shade(m, 0.22), dk) };
    },
    // 인어 드레스: 무릎까지 꼭 맞고 아래로 넓게 퍼짐, 비늘 무늬와 진주 줄
    mermaid(d, { m, sub, ac, dk }) {
      const SK = 'M128,246C122,288 122,318 128,334C110,356 86,378 72,396Q150,414 228,396C214,378 190,356 172,334C178,318 178,288 172,246Z', g = grad(m, sub);
      let u = g.def + scallops([76, 396], [150, 418], [224, 396], 14, 8, shade(sub, 0.4), shade(sub, -0.25)) + `<path d="${SK}" fill="${g.id}" ${st(dk)}/>`;
      for (let y = 262, r = 0; y <= 322; y += 11, r++) for (let x = 132 + (r % 2) * 5; x <= 166; x += 10) u += `<path d="M${x - 5},${y}q5,6 10,0" fill="none" stroke="${shade(m, 0.4)}" stroke-width="1.5" opacity=".8"/>`;
      u += `<path d="M140,338Q124,366 112,396M150,340V404M160,338Q176,366 188,396" fill="none" stroke="${dk}" stroke-width="1.3" opacity=".28"/>` + pearls([128, 334], [150, 348], [172, 334], 7) +
        sparkle(104, 380, 5, '#fff') + sparkle(196, 374, 4, '#fff') + sparkle(150, 372, 4, ac) + vol(SK);
      u += bodice(m, dk, ac, pearls([126, 199], [150, 212], [174, 199], 6, 2.4)) + `<circle cx="150" cy="245" r="5" fill="#fff" ${st('#c9b8c6', 1.4)}/>`;
      return { under: u, over: sheerSleeve(sub, .7) };
    },
    // 꽃잎 드레스: 큰 꽃잎이 두 겹으로 겹친 치마와 꽃 허리띠
    petal(d, { m, sub, ac, dk }) {
      const petal = (x0, xt, yt, col, w) => `<path d="M${x0},246C${x0 - w},${f1((246 + yt) / 2 - 8)} ${xt - w},${yt - 22} ${xt},${yt}C${xt + w},${yt - 22} ${x0 + w},${f1((246 + yt) / 2 - 8)} ${x0},246Z" fill="${col}" ${st(shade(col, -0.3))}/><path d="M${x0},252Q${f1((x0 + xt) / 2 + (xt > x0 ? -4 : 4))},${f1((246 + yt) / 2)} ${xt},${yt - 12}" fill="none" stroke="${shade(col, 0.45)}" stroke-width="1.6" opacity=".8"/>`;
      let u = [[134, 88, 376], [142, 118, 386], [150, 150, 390], [158, 182, 386], [166, 212, 376]].map(p => petal(p[0], p[1], p[2], sub, 24)).join('') +
        [[136, 104, 354], [146, 134, 364], [154, 166, 364], [164, 196, 354]].map(p => petal(p[0], p[1], p[2], m, 22)).join('') +
        [[132, 112, 296], [150, 150, 304], [168, 188, 296]].map(p => petal(p[0], p[1], p[2], shade(m, 0.25), 14)).join('');
      u += bodice(m, dk, ac) + flower(130, 246, 6, ac) + flower(150, 250, 7, '#fff') + flower(170, 246, 6, ac) + leaf(140, 252, 6, 160) + leaf(160, 252, 6, 20);
      const cap = `<path d="M110,198Q118,186 134,196Q128,212 112,210Z" fill="${shade(m, 0.25)}" ${st(dk)}/>` + flower(120, 200, 4.5, '#fff');
      return { under: u, over: cap + mirror(cap) };
    },
    // 별빛 밤하늘 드레스: 위는 짙고 아래로 밝아지는 치마에 별과 달
    starry(d, { m, sub, ac, dk }) {
      const g = grad(m, sub), g2 = grad(shade(m, 0.15), m);
      let u = g.def + g2.def + scallops([48, 384], [150, 414], [252, 384], 12, 10, shade(sub, 0.35), shade(sub, -0.22)) + `<path d="${BALL}" fill="${g.id}" ${st(dk)}/>`;
      const veil = `<path d="M130,244C84,262 54,330 44,382Q78,394 108,398C110,340 128,292 150,256Z" fill="#fff" opacity=".14"/>`;
      u += veil + mirror(veil);
      [[96, 300, 6], [122, 330, 4], [180, 316, 5], [208, 350, 6], [84, 364, 5], [150, 352, 7], [116, 384, 4], [194, 384, 5], [140, 296, 3.5], [166, 284, 4], [68, 384, 3.5], [232, 376, 3.5], [226, 330, 3]].forEach(([x, y, r]) => { u += star(x, y, r, ac); });
      [[108, 316], [194, 340], [136, 368], [172, 392], [92, 344], [214, 368], [156, 312]].forEach(([x, y]) => { u += `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`; });
      u += `<path d="M110,342a11,11 0 1 0 12,16a9,9 0 1 1 -12,-16Z" fill="${ac}" ${st(shade(ac, -0.3), 1.2)}/>` + vol(BALL) + hl('M112,282Q84,330 70,376');
      u += bodice(g2.id, dk, ac, star(150, 222, 7, ac) + sparkle(138, 210, 3, '#fff') + sparkle(162, 234, 3, '#fff'));
      return { under: u, over: sheerSleeve('#ffffff', .4) + sparkle(104, 230, 3, ac) + sparkle(196, 230, 3, ac) };
    },
    // 리본 무도회 드레스: 양옆으로 걷어 올린 겉치마, 프릴 속치마, 큰 리본과 어깨 퍼프
    grand(d, { m, sub, ac, dk }) {
      const SK = 'M128,244C80,262 50,332 40,388Q150,414 260,388C250,332 220,262 172,244Z', g = grad(shade(m, 0.2), shade(m, -0.06));
      let u = g.def + `<path d="${SK}" fill="${sub}" ${st(shade(sub, -0.3))}/>`;
      [290, 318, 346, 374].forEach((y, i) => { const w = 18 + i * 14; u += scallops([150 - w, y], [150, y + 8], [150 + w, y], Math.round(w / 7), 6, shade(sub, 0.5), shade(sub, -0.22)); });
      const panel = `<path d="M128,244C80,262 50,332 40,388Q70,400 104,404C102,344 118,292 142,250Z" fill="${g.id}" ${st(dk)}/><path d="M104,404C102,344 118,292 142,250" fill="none" stroke="${ac}" stroke-width="3.4" stroke-linecap="round"/>` +
        `<path d="M60,330Q92,312 118,300M56,360Q86,346 108,340" fill="none" stroke="${dk}" stroke-width="1.4" opacity=".3"/>` + bow(118, 298, 11, ac, -20, true) + sparkle(76, 360, 4, '#fff') + sparkle(92, 384, 3, '#fff');
      u += panel + mirror(panel) + vol(SK) + bodice(m, dk, ac) + `<path d="M110,200Q150,214 190,200L188,211Q150,225 112,211Z" fill="${shade(sub, 0.3)}" ${st(shade(sub, -0.3), 1.6)}/>`;
      const sl = `<ellipse cx="113" cy="214" rx="17" ry="13" fill="${shade(m, 0.22)}" ${st(dk)}/><path d="M100,222Q113,228 126,221" fill="none" ${st(dk, 1.6)}/><path d="M104,208Q113,201 122,208" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>`;
      return { under: u, over: sl + mirror(sl) };
    },
    // 장미 정원 드레스: 치맛단을 두른 장미와 허리에서 내려오는 장미 덩굴
    rose(d, { m, sub, ac, dk }) {
      const g = grad(shade(m, 0.25), m);
      let u = g.def + scallops([48, 384], [150, 414], [252, 384], 12, 10, shade(m, 0.5), shade(m, -0.22)) + `<path d="${BALL}" fill="${g.id}" ${st(dk)}/>` + vol(BALL) + hl('M112,282Q84,330 70,376');
      [[134, 254], [120, 280], [106, 306], [94, 334]].forEach(([x, y], i) => { u += leaf(x + 9, y + 3, 7, 30 + i * 10) + rose(x, y, 8 - i * .5, i % 2 ? sub : ac); });
      for (let i = 0; i <= 10; i++) { const [x, y] = qpt([52, 382], [150, 408], [248, 382], i / 10); u += leaf(x + 7, y + 4, 6, 20) + rose(x, y, 9, i % 2 ? sub : ac); }
      u += bodice(m, dk, ac, rose(150, 222, 6, sub));
      return { under: u, over: puff(shade(m, 0.22), dk) + rose(116, 200, 5, ac) + rose(184, 200, 5, ac) };
    },
    // 무지개 드레스: 여섯 가지 색 띠가 층층이, 띠마다 프릴
    rainbow(d, { m, ac, dk }) {
      const id = 'rb' + Math.random().toString(36).slice(2, 8), bands = d.bands || ['#ffb3c7', '#ffcf99', '#fff0a0', '#b8ecb0', '#a8d8ff', '#cdb6ff'], h = (404 - 244) / bands.length;
      const wAt = y => 22 + (y - 244) / (392 - 244) * 56;
      let u = `<defs><clipPath id="${id}"><path d="${LONG}"/></clipPath></defs><g clip-path="url(#${id})">` + bands.map((c, i) => `<rect x="60" y="${f1(244 + i * h)}" width="180" height="${f1(h + 1)}" fill="${c}"/>`).join('') + '</g>';
      bands.slice(1).forEach((c, i) => { const y = 244 + (i + 1) * h, w = wAt(y); u += scallops([150 - w, y], [150, y + 6], [150 + w, y], Math.round(w / 8), 4.5, shade(bands[i], 0.35), shade(bands[i], -0.2)); });
      u += scallops([74, 392], [150, 414], [226, 392], 12, 7, shade(bands[bands.length - 1], 0.4), shade(bands[bands.length - 1], -0.25)) + `<path d="${LONG}" fill="none" ${st(shade(bands[5], -0.35))}/>` + vol(LONG);
      [[112, 300], [186, 330], [128, 360], [170, 286], [96, 378], [204, 376]].forEach(([x, y]) => { u += sparkle(x, y, 4.5, '#fff'); });
      u += bodice(m, dk, ac) + bands.map((c, i) => `<circle cx="${133 + i * 6.8}" cy="245" r="2.6" fill="${c}"/>`).join('');
      return { under: u, over: puff(shade(m, 0.1), dk) };
    },
    // 나비 드레스: 치마 양옆에 나비 날개 무늬, 허리에 나비
    butterfly(d, { m, sub, ac, dk }) {
      const g = grad(shade(m, 0.25), m);
      let u = g.def + scallops([74, 392], [150, 414], [226, 392], 12, 7, shade(sub, 0.4), shade(sub, -0.25)) + `<path d="${LONG}" fill="${g.id}" ${st(dk)}/>`;
      const wing = `<path d="M140,264C108,256 80,282 84,312C104,320 128,302 142,278Z" fill="${sub}" opacity=".92" ${st(shade(sub, -0.3))}/><path d="M138,300C110,312 98,346 112,370C130,362 142,338 140,306Z" fill="${shade(sub, 0.3)}" opacity=".92" ${st(shade(sub, -0.3))}/>` +
        `<circle cx="104" cy="290" r="6" fill="${ac}" opacity=".9"/><circle cx="118" cy="282" r="3.4" fill="#fff"/><circle cx="122" cy="342" r="4.5" fill="${ac}" opacity=".9"/><path d="M96,300Q114,296 132,282M118,360Q128,340 136,312" fill="none" stroke="${shade(sub, -0.3)}" stroke-width="1.2" opacity=".6"/>`;
      u += wing + mirror(wing) + vol(LONG) + hl('M118,270Q96,330 84,384') + sparkle(150, 330, 5, '#fff') + sparkle(150, 376, 4, ac);
      const bfly = (x, y, s, c) => `<path d="M${x},${y}C${x - s * 2},${y - s * 2.2} ${x - s * 2.6},${y + s * .2} ${x},${y}C${x - s * 1.8},${y + s * .6} ${x - s * 1.4},${y + s * 2} ${x},${y}Z" fill="${c}" ${st(shade(c, -0.3), 1.2)}/>`;
      const b = (x, y, s, c) => bfly(x, y, s, c) + `<g transform="translate(${2 * x},0) scale(-1,1)">${bfly(x, y, s, c)}</g>` + `<path d="M${x},${y - s}v${s * 2}" stroke="${D.shade(c, -0.5)}" stroke-width="1.8" stroke-linecap="round"/>`;
      u += bodice(m, dk, ac) + b(150, 246, 6, ac);
      return { under: u, over: sheerSleeve(sub, .55) };
    },
    // 진주 레이스 드레스: 레이스 단과 진주 줄을 늘어뜨린 무도회 치마
    pearl(d, { m, sub, ac, dk }) {
      const g = grad('#ffffff', m);
      let u = g.def;
      [[384, 12, 10], [370, 11, 7], [356, 10, 6]].forEach(([y, n, r], i) => { const w = 104 - i * 6; u += scallops([150 - w, y], [150, y + 28 - i * 4], [150 + w, y], n, r, '#fff', shade(m, -0.18)); });
      u += `<path d="${BALL}" fill="${g.id}" ${st(shade(m, -0.3))}/>`;
      [[290, 98, 202], [328, 80, 220], [364, 62, 238]].forEach(([y, a, b]) => { u += pearls([a, y], [(a + 150) / 2, y + 18], [150, y], 7) + pearls([150, y], [(150 + b) / 2, y + 18], [b, y], 7) + bow(150, y, 6, ac) + bow(a, y, 5, ac) + bow(b, y, 5, ac); });
      u += vol(BALL) + hl('M112,282Q84,330 70,376') + sparkle(120, 312, 4, '#fff') + sparkle(184, 350, 4, '#fff');
      u += bodice(m, shade(m, -0.3), ac, pearls([126, 199], [150, 212], [174, 199], 6, 2.4) + pearls([140, 216], [150, 236], [160, 216], 3, 2.2)) + pearls([128, 247], [150, 254], [172, 247], 7, 2.2);
      const lace = scallops([108, 210], [112, 196], [130, 198], 4, 4.4, '#fff', shade(m, -0.2));
      return { under: u, over: puff('#ffffff', shade(m, -0.25)) + lace + mirror(lace) };
    },
  };

  /* ---------- 새 장식 ---------- */
  const head = (list, cfg) => {
    let s = ''; const ac = cfg.accColor || '#ff7fa8', gem = cfg.gem || '#ff6f91';
    if (list.includes('veilband')) s += pearls([96, 86], [150, 34], [204, 86], 14, 3) + flower(108, 72, 6, '#fff') + flower(192, 72, 6, '#fff');
    if (list.includes('pearltiara')) { s += line('M112,74Q150,54 188,74', '#e9dff0', 3) + pearls([112, 74], [150, 54], [188, 74], 10, 3.2); [[122, 60], [136, 52], [164, 52], [178, 60]].forEach(([x, y]) => { s += `<path d="M${x},${y}l-3,-8l3,-6l3,6Z" fill="#fff" ${st('#c9b8c6', 1)}/>`; }); s += `<path d="M150,54l-7,-14l7,-12l7,12Z" fill="${gem}" ${st(shade(gem, -0.3), 1.4)}/>` + sparkle(150, 18, 5, '#fff'); }
    if (list.includes('queencrown')) s += `<path d="M114,76L110,30L130,48L150,18L170,48L190,30L186,76Q150,66 114,76Z" fill="#ffd84d" ${st('#c8921d', 2)}/><path d="M114,76Q150,66 186,76L186,86Q150,76 114,86Z" fill="#e8456b" ${st('#b8304e', 1.6)}/>` +
      `<circle cx="150" cy="52" r="6" fill="${gem}" ${st('#c8921d', 1.4)}/><circle cx="126" cy="62" r="4" fill="#7fd6ff" ${st('#c8921d', 1.2)}/><circle cx="174" cy="62" r="4" fill="#7fd6ff" ${st('#c8921d', 1.2)}/>` + [110, 130, 150, 170, 190].map((x, i) => `<circle cx="${x}" cy="${[30, 48, 18, 48, 30][i]}" r="3.6" fill="#fff" ${st('#c8921d', 1)}/>`).join('') + pearls([116, 81], [150, 74], [184, 81], 8, 2.2) + sparkle(204, 24, 5, '#fff');
    if (list.includes('butterflypin')) { const w = `<path d="M200,84C188,66 174,72 182,86C172,90 178,104 200,88Z" fill="${ac}" ${st(shade(ac, -0.3), 1.4)}/><circle cx="187" cy="80" r="2.6" fill="#fff"/>`; s += w + `<g transform="translate(400,0) scale(-1,1)">${w}</g>` + line('M200,78V94', shade(ac, -0.5), 2.4); }
    if (list.includes('starband')) { s += line('M86,104C92,36 208,36 214,104', '#c8921d', 9) + line('M86,104C92,36 208,36 214,104', '#ffe27a', 6.5); [[100, 66, 7], [124, 48, 8], [150, 42, 10], [176, 48, 8], [200, 66, 7]].forEach(([x, y, r]) => { s += star(x, y, r, '#ffd84d', '#c8921d'); }); }
    if (list.includes('heartclip')) s += heart(200, 86, 9, '#ff6f91', '#c23b60') + heart(188, 98, 5, '#ffb3c7', '#c23b60');
    return s;
  };
  const neck = (list, cfg) => {
    let s = '';
    if (list.includes('choker')) { const c = cfg.accColor || '#e8456b'; s += line('M138,186Q150,192 162,186', shade(c, -0.3), 5.6) + line('M138,186Q150,192 162,186', c, 4) + bow(150, 190, 5, c); }
    if (list.includes('locket')) s += `<path d="M135,190Q150,210 165,190" fill="none" stroke="#f2b632" stroke-width="2" stroke-linecap="round"/>` + heart(150, 207, 6, '#ffd84d', '#c8921d') + `<circle cx="150" cy="206" r="1.8" fill="#ff6f91"/>`;
    return s;
  };
  const back = (list, cfg) => {
    let s = '';
    if (list.includes('veil')) s += `<path d="M110,72C92,150 86,250 94,346Q150,368 206,346C214,250 208,150 190,72Q150,58 110,72Z" fill="#fff" opacity=".5" ${st('#e2d6e8', 1.6)}/><path d="M102,200Q98,270 104,340M198,200Q202,270 196,340" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`;
    if (list.includes('butterflywings')) { const c = cfg.wingColor || '#c7a6ff', w = `<path d="M134,212C96,160 40,170 52,214C58,238 96,240 134,222Z" fill="${c}" opacity=".9" ${st(shade(c, -0.3))}/><path d="M134,228C100,238 70,270 88,290C106,300 126,270 136,236Z" fill="${shade(c, 0.3)}" opacity=".9" ${st(shade(c, -0.3))}/><circle cx="82" cy="204" r="9" fill="#fff" opacity=".7"/><circle cx="100" cy="270" r="6" fill="#ff9ec4" opacity=".8"/><circle cx="66" cy="218" r="4" fill="#ffd84d"/>`; s += w + mirror(w); }
    if (list.includes('backbow')) s += bow(150, 242, 40, cfg.accColor || '#ff7fa8', 0, true);
    return s;
  };
  const prop = {
    fan: (x, y, t) => { let s = ''; const P = (a, r) => [f1(x + r * Math.cos(a * Math.PI / 180)), f1(y + r * Math.sin(a * Math.PI / 180))]; const A = [-160, -140, -120, -100, -80, -60]; s += `<path d="M${x},${y}L${P(-165, 40).join(',')}A40,40 0 0 1 ${P(-55, 40).join(',')}Z" fill="#ffd1e3" ${st('#d9608f', 1.8)}/>`; A.forEach(a => { s += line(`M${x},${y}L${P(a, 38).join(',')}`, '#e8a0bf', 1.4); }); return s + scallops(P(-165, 40), P(-110, 64), P(-55, 40), 9, 3.4, '#fff', '#e8a0bf') + flower(+P(-110, 26)[0], +P(-110, 26)[1], 4.5, '#ff8fb0') + t; },
    // 얼굴을 가리지 않게 바깥쪽으로 기울여 든다
    parasol: (x, y, t) => { const cx = x + 46, cy = y - 62; return line(`M${x},${y + 12}L${cx},${cy - 26}`, '#b9805a', 3.4) + `<path d="M${cx - 34},${cy + 6}Q${cx},${cy - 58} ${cx + 34},${cy + 6}Z" fill="#ffd1e3" ${st('#d9608f', 2)}/>` + scallops([cx - 34, cy + 6], [cx, cy + 14], [cx + 34, cy + 6], 7, 3.6, '#fff', '#e8a0bf') + `<path d="M${cx},${cy - 26}Q${cx - 14},${cy - 12} ${cx - 18},${cy + 6}M${cx},${cy - 26}Q${cx + 14},${cy - 12} ${cx + 18},${cy + 6}" fill="none" stroke="#e8a0bf" stroke-width="1.6"/><circle cx="${cx}" cy="${cy - 28}" r="3.6" fill="#ffd84d" ${st('#c8921d', 1.2)}/>` + bow(cx, cy - 22, 4.6, '#ff6f91') + t; },
    purse: (x, y, t) => `<path d="M${x - 6},${y + 4}Q${x + 2},${y - 14} ${x + 10},${y + 4}" fill="none" stroke="#c8921d" stroke-width="2.4"/><path d="M${x - 14},${y + 6}H${x + 18}L${x + 22},${y + 34}Q${x + 2},${y + 40} ${x - 18},${y + 34}Z" fill="#ff8fb0" ${st('#c23b60', 1.8)}/><path d="M${x - 14},${y + 6}Q${x + 2},${y + 20} ${x + 18},${y + 6}" fill="#ffb3c7" ${st('#c23b60', 1.4)}/>` + heart(x + 2, y + 15, 4, '#ffd84d', '#c8921d') + t,
    mirror: (x, y, t) => line(`M${x},${y + 8}L${x + 10},${y - 22}`, '#c8921d', 5) + `<ellipse cx="${x + 15}" cy="${y - 42}" rx="17" ry="21" fill="#ffd84d" ${st('#c8921d', 2)}/><ellipse cx="${x + 15}" cy="${y - 42}" rx="12" ry="16" fill="#cfefff"/><path d="M${x + 9},${y - 50}q4,-6 10,-6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>` + sparkle(x + 36, y - 62, 5, '#fff') + t,
    heartwand: (x, y, t) => line(`M${x - 2},${y + 10}L${x + 24},${y - 62}`, '#ffd1e3', 5) + line(`M${x - 2},${y + 10}L${x + 24},${y - 62}`, '#ff8fb0', 2) + `<path d="M${x + 27},${y - 66}C${x + 6},${y - 70} ${x + 2},${y - 92} ${x + 18},${y - 94}Q${x + 26},${y - 94} ${x + 28},${y - 86}Q${x + 32},${y - 96} ${x + 42},${y - 92}C${x + 54},${y - 82} ${x + 42},${y - 70} ${x + 27},${y - 66}Z" fill="#ff6f91" ${st('#c23b60', 1.8)}/>` +
      `<path d="M${x + 14},${y - 80}C${x - 6},${y - 94} ${x - 2},${y - 74} ${x + 14},${y - 74}Z" fill="#fff" opacity=".85" ${st('#e8a0bf', 1.2)}/><path d="M${x + 42},${y - 78}C${x + 62},${y - 90} ${x + 58},${y - 70} ${x + 42},${y - 72}Z" fill="#fff" opacity=".85" ${st('#e8a0bf', 1.2)}/>` + sparkle(x + 52, y - 104, 5, '#fff') + sparkle(x + 10, y - 104, 4, '#ffe9a8') + t,
  };
  D.extend({ dress, head, neck, back, prop });
})(typeof window !== 'undefined' ? window : globalThis);
