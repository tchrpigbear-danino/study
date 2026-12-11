/* 수학 문제에 쓰는 그림들 — 셀 물건, 입체 모양, 비교 그림, 수 모형 (모두 직접 그린 SVG) */
(function (root) {
  const D = root.Doll4, shade = D.shade;
  const f1 = n => (+n).toFixed(1);
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const svg = (w, h, body, vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb || `0 0 ${w} ${h}`}" width="${w}" height="${h}">${body}</svg>`;
  const S = (c, w = 2) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  /* ---------- 셀 물건 (60×60) ---------- */
  const ICONS = {
    apple: { name: '사과', unit: '개', body: () => D.apple(30, 36, 17) },
    star: { name: '별', unit: '개', body: () => D.star(30, 32, 24, '#ffd84d', '#c8921d') },
    heart: { name: '하트', unit: '개', body: () => D.heart(30, 31, 17, '#ff6f91', '#c23b60') },
    flower: { name: '꽃', unit: '송이', body: () => D.flower(30, 30, 13, '#ff9ec4') },
    balloon: { name: '풍선', unit: '개', body: () => `<path d="M30,47q-4,6 1,11" fill="none" ${S('#9a7b8a', 2)}/><ellipse cx="30" cy="26" rx="17" ry="21" fill="#7fb8ff" ${S('#4b86cc')}/><path d="M26.5,47l3.5,-4l3.5,4Z" fill="#4b86cc"/><ellipse cx="23" cy="18" rx="4" ry="7" fill="#fff" opacity=".6"/>` },
    fish: { name: '물고기', unit: '마리', body: () => `<path d="M44,30L57,18V42Z" fill="#ff9a4d" ${S('#c9641a')}/><ellipse cx="27" cy="30" rx="22" ry="15" fill="#ffb24d" ${S('#c9641a')}/><circle cx="15" cy="26" r="4.4" fill="#fff"/><circle cx="14" cy="26" r="2.2" fill="#3a2a2a"/><path d="M29,20q6,10 0,20" fill="none" ${S('#c9641a')}/>` },
    cupcake: { name: '컵케이크', unit: '개', body: () => `<path d="M14,34H46L42,55H18Z" fill="#f7c873" ${S('#b8843a')}/><path d="M23,37l2,15M30,37v16M37,37l-2,15" ${S('#b8843a', 1.5)}/><path d="M12,35q-3,-10 8,-12q2,-10 12,-8q10,-1 10,8q10,3 6,12Z" fill="#ff9ec4" ${S('#d9608f')}/><circle cx="31" cy="11" r="5" fill="#e23b4e" ${S('#a51f33', 1.5)}/>` },
    mushroom: { name: '버섯', unit: '개', body: () => `<path d="M22,34h16l3,19q-11,4 -22,0Z" fill="#fff3e0" ${S('#c9a77a')}/><path d="M6,36Q6,9 30,9Q54,9 54,36Q30,43 6,36Z" fill="#e8455a" ${S('#a51f33')}/><circle cx="20" cy="24" r="5" fill="#fff"/><circle cx="38" cy="19" r="4" fill="#fff"/><circle cx="44" cy="31" r="3" fill="#fff"/>` },
    gem: { name: '보석', unit: '개', body: () => `<path d="M16,13H44L55,28L30,55L5,28Z" fill="#7fd6ff" ${S('#3f97c9')}/><path d="M16,13H30L23,28H5Z" fill="#fff" opacity=".5"/><path d="M5,28H55M16,13L23,28L30,55L37,28L44,13M23,28L30,13L37,28" fill="none" ${S('#3f97c9', 1.5)}/>` },
    butterfly: { name: '나비', unit: '마리', body: () => `<ellipse cx="17" cy="22" rx="13" ry="12" fill="#b79cff" ${S('#7a5fd0')}/><ellipse cx="43" cy="22" rx="13" ry="12" fill="#b79cff" ${S('#7a5fd0')}/><ellipse cx="20" cy="42" rx="10" ry="9" fill="#ffb3d1" ${S('#d9608f')}/><ellipse cx="40" cy="42" rx="10" ry="9" fill="#ffb3d1" ${S('#d9608f')}/><circle cx="17" cy="22" r="4" fill="#fff" opacity=".7"/><circle cx="43" cy="22" r="4" fill="#fff" opacity=".7"/><rect x="27.5" y="14" width="5" height="36" rx="2.5" fill="#5a3d4a"/><path d="M29,15q-3,-8 -9,-9M31,15q3,-8 9,-9" fill="none" ${S('#5a3d4a')}/>` },
    chick: { name: '병아리', unit: '마리', body: () => `<path d="M26,12q4,-8 8,0" fill="none" ${S('#d9a520')}/><circle cx="30" cy="33" r="22" fill="#ffe27a" ${S('#d9a520')}/><circle cx="22" cy="28" r="3" fill="#3a2a2a"/><circle cx="38" cy="28" r="3" fill="#3a2a2a"/><path d="M25,35h10l-5,7Z" fill="#ff9a4d" ${S('#c9641a', 1.5)}/><ellipse cx="15" cy="37" rx="4" ry="2.6" fill="#ffb3a0" opacity=".8"/><ellipse cx="45" cy="37" rx="4" ry="2.6" fill="#ffb3a0" opacity=".8"/>` },
    berry: { name: '딸기', unit: '개', body: () => `<path d="M11,23Q30,10 49,23Q52,44 30,57Q8,44 11,23Z" fill="#f0455a" ${S('#a51f33')}/>${[[22, 30], [38, 30], [30, 38], [22, 44], [38, 44], [30, 24]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="1.6" ry="2.4" fill="#ffe27a"/>`).join('')}<path d="M30,18L18,13L24,22L14,24L30,26L46,24L36,22L42,13Z" fill="#6dbf73" ${S('#3f8a4f', 1.5)}/>` },
  };
  const ICON_KEYS = Object.keys(ICONS);
  const icon = (k, size = 60) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="${size}" height="${size}">${ICONS[k].body()}</svg>`;

  // 흩어 놓은 물건 (세어 보기용): 5×2 칸에 무작위로 놓고 조금씩 흔든다
  function scatter(n, k, size = 84) {
    const W = 660, H = 250, cw = W / 5, ch = H / 2;
    const cells = []; for (let i = 0; i < 10; i++) cells.push(i);
    for (let i = 9; i > 0; i--) { const j = R(0, i);[cells[i], cells[j]] = [cells[j], cells[i]]; }
    let s = '';
    cells.slice(0, n).forEach(c => {
      const x = (c % 5) * cw + (cw - size) / 2 + R(-16, 16), y = Math.floor(c / 5) * ch + (ch - size) / 2 + R(-12, 12);
      s += `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${R(-12, 12)}deg)">${icon(k, size)}</div>`;
    });
    return `<div class="plate" style="width:${W}px;height:${H}px">${s}</div>`;
  }
  // 줄 맞춰 놓은 물건 (5개씩), cross = 뒤에서부터 지운 개수
  function rowsOf(n, k, size = 76, cross = 0) {
    let s = '';
    for (let i = 0; i < n; i++) s += `<div class="cell${i >= n - cross ? ' gone' : ''}" style="width:${size}px;height:${size}px">${icon(k, size)}</div>`;
    return `<div class="rowsof" style="width:${Math.min(n, 5) * (size + 6)}px">${s}</div>`;
  }

  /* ---------- 수 모형 ---------- */
  function dots(n, color = '#ff8fb0', d = 22) {
    const g = d + 6, w = Math.min(Math.max(n, 1), 5) * g, h = Math.ceil(Math.max(n, 1) / 5) * g; let s = '';
    for (let i = 0; i < n; i++) s += `<circle cx="${(i % 5) * g + g / 2}" cy="${Math.floor(i / 5) * g + g / 2}" r="${d / 2}" fill="${color}" ${S(shade(color, -0.3), 1.6)}/>`;
    return svg(w, h, s);
  }
  function tenFrame(n, color = '#ff8fb0', c = 54) {
    let s = `<rect x="2" y="2" width="${c * 5}" height="${c * 2}" rx="10" fill="#fff" ${S('#b9a4c4', 3)}/>`;
    for (let i = 1; i < 5; i++) s += `<path d="M${2 + i * c},2v${c * 2}" ${S('#d9cbe2', 2)}/>`;
    s += `<path d="M2,${2 + c}h${c * 5}" ${S('#d9cbe2', 2)}/>`;
    for (let i = 0; i < n; i++) s += `<circle cx="${2 + (i % 5) * c + c / 2}" cy="${2 + Math.floor(i / 5) * c + c / 2}" r="${c * .36}" fill="${color}" ${S(shade(color, -0.3), 2)}/><circle cx="${2 + (i % 5) * c + c * .38}" cy="${2 + Math.floor(i / 5) * c + c * .38}" r="${c * .09}" fill="#fff" opacity=".7"/>`;
    return svg(c * 5 + 4, c * 2 + 4, s);
  }
  // 10개씩 묶음(막대)과 낱개
  function rods(t, o, u = 20) {
    const rw = u + 12, onesCols = Math.ceil(o / 5), W = t * rw + (t && o ? 26 : 0) + onesCols * (u + 6) + 4, H = u * 10 + 8; let s = '';
    for (let i = 0; i < t; i++) {
      const x = 2 + i * rw;
      for (let j = 0; j < 10; j++) s += `<rect x="${x}" y="${4 + j * u}" width="${u}" height="${u}" rx="3" fill="#8fb4ff" ${S('#4b6fc9', 1.6)}/>`;
      s += `<rect x="${x - 1}" y="${4 + u * 4.6}" width="${u + 2}" height="${u * .8}" rx="3" fill="#ffd84d" ${S('#c8921d', 1.4)}/>`;
    }
    const ox = 2 + t * rw + (t && o ? 26 : 0);
    for (let i = 0; i < o; i++) s += `<rect x="${ox + Math.floor(i / 5) * (u + 6)}" y="${4 + (9 - (i % 5)) * u}" width="${u}" height="${u}" rx="3" fill="#ffb24d" ${S('#c9641a', 1.6)}/>`;
    return svg(Math.max(W, u), H, s);
  }
  // 수 카드 줄 (null = 빈칸)
  function numCards(seq) { return `<div class="numcards">${seq.map(v => v === null ? `<div class="numcard blank">?</div>` : `<div class="numcard">${v}</div>`).join('<i></i>')}</div>`; }
  function numberLine(min, max, mark) {
    const g = 92, W = (max - min) * g + 80; let s = `<path d="M20,46H${W - 20}" ${S('#b9a4c4', 4)}/>`;
    for (let v = min; v <= max; v++) {
      const x = 40 + (v - min) * g, on = v === mark;
      s += `<path d="M${x},36v20" ${S('#b9a4c4', 3)}/>` + (on ? `<circle cx="${x}" cy="46" r="16" fill="#ff8fb0" ${S('#d9608f', 3)}/>` : '') +
        `<text x="${x}" y="112" text-anchor="middle" font-size="${on ? 58 : 44}" fill="${on ? '#e8456b' : '#7b6470'}">${v}</text>`;
    }
    return svg(W, 128, s);
  }
  // 모으기·가르기 그림. top/bottom 에 수 1개 또는 2개, '?' 는 빈칸
  function bond(top, bottom) {
    const W = 440, H = 290, pos = a => a.length === 1 ? [[220, 0]] : [[104, 0], [336, 0]];
    const bub = (x, y, v) => v === '?' ? `<circle cx="${x}" cy="${y}" r="62" fill="#fff6fa" stroke="#ff8fb0" stroke-width="4" stroke-dasharray="10 8"/><text x="${x}" y="${y + 22}" text-anchor="middle" font-size="64" fill="#ff8fb0">?</text>`
      : `<circle cx="${x}" cy="${y}" r="62" fill="#fff" ${S('#b9a4c4', 4)}/><text x="${x}" y="${y + 8}" text-anchor="middle" font-size="60" fill="#5a3d4a">${v}</text>` +
      Array.from({ length: v <= 10 ? v : 0 }, (_, i) => { const per = Math.min(v, 5), row = Math.floor(i / 5), inRow = row === 0 ? per : v - 5; return `<circle cx="${f1(x + ((i % 5) - (inRow - 1) / 2) * 12)}" cy="${y + 24 + row * 12}" r="4.6" fill="#ff8fb0"/>`; }).join('');
    const tp = pos(top).map(p => [p[0], 70]), bp = pos(bottom).map(p => [p[0], 220]); let s = '';
    tp.forEach(a => bp.forEach(b => s += `<path d="M${a[0]},${a[1]}L${b[0]},${b[1]}" ${S('#d9cbe2', 6)}/>`));
    top.forEach((v, i) => s += bub(tp[i][0], tp[i][1], v)); bottom.forEach((v, i) => s += bub(bp[i][0], bp[i][1], v));
    return svg(W, H, s);
  }
  const eq = (a, op, b) => `<div class="eq"><span>${a}</span><b>${op}</b><span>${b}</span><b>=</b><span class="box">?</span></div>`;

  /* ---------- 여러 가지 모양 (100×100) ---------- */
  function box(x, y, w, h, o, c) {
    const dk = shade(c, -0.32);
    return `<path d="M${x},${y + o}h${w}v${h}h${-w}Z" fill="${c}" ${S(dk)}/><path d="M${x},${y + o}l${o},${-o}h${w}l${-o},${o}Z" fill="${shade(c, 0.3)}" ${S(dk)}/><path d="M${x + w},${y + o}l${o},${-o}v${h}l${-o},${o}Z" fill="${shade(c, -0.14)}" ${S(dk)}/>`;
  }
  function cyl(cx, top, rx, ry, h, c, topc) {
    const dk = shade(c, -0.32);
    return `<path d="M${cx - rx},${top}v${h}a${rx},${ry} 0 0 0 ${rx * 2},0v${-h}Z" fill="${c}" ${S(dk)}/><path d="M${cx - rx + 4},${top + 6}v${h - 4}" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/><ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${topc || shade(c, 0.3)}" ${S(dk)}/>`;
  }
  function ball(cx, cy, r, c) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" ${S(shade(c, -0.32))}/><path d="M${f1(cx - r * .86)},${f1(cy + r * .4)}A${r},${r} 0 0 0 ${f1(cx + r * .86)},${f1(cy + r * .4)}A${f1(r * 1.3)},${f1(r * 1.3)} 0 0 1 ${f1(cx - r * .86)},${f1(cy + r * .4)}Z" fill="#000" opacity=".1"/><ellipse cx="${f1(cx - r * .36)}" cy="${f1(cy - r * .42)}" rx="${f1(r * .24)}" ry="${f1(r * .15)}" transform="rotate(-30 ${f1(cx - r * .36)} ${f1(cy - r * .42)})" fill="#fff" opacity=".7"/>`;
  }
  const OBJECTS = {
    gift: { cls: 'box', name: '선물 상자', body: () => box(16, 24, 54, 50, 14, '#ff8fb0') + `<rect x="38" y="38" width="10" height="50" fill="#fff6c4"/><path d="M38,38l14,-14h10l-14,14Z" fill="#fff6c4"/><path d="M16,58h54" stroke="#fff6c4" stroke-width="8"/>` + D.bow(50, 26, 9, '#ffd84d') },
    dice: { cls: 'box', name: '주사위', body: () => box(20, 26, 50, 50, 14, '#ffffff') + [[32, 52], [45, 65], [58, 78]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.6" fill="#e23b4e"/>`).join('') + `<ellipse cx="52" cy="33" rx="5" ry="3" fill="#5a3d4a"/><circle cx="77" cy="48" r="3.4" fill="#5a3d4a"/><circle cx="77" cy="66" r="3.4" fill="#5a3d4a"/>` },
    tissue: { cls: 'box', name: '휴지 상자', body: () => `<path d="M34,40q4,-22 14,-10q6,-14 14,6q4,6 -4,6Z" fill="#fff" ${S('#b9c7d9')}/>` + box(8, 40, 66, 32, 16, '#8fd0ea') + `<ellipse cx="47" cy="48" rx="16" ry="4" fill="#4b8fb0"/>` + D.flower(26, 74, 5, '#fff') + D.flower(58, 76, 5, '#fff') },
    parcel: { cls: 'box', name: '택배 상자', body: () => box(14, 28, 58, 44, 16, '#d9a05b') + `<path d="M38,44h10v20h-10Z" fill="#f4e3c4"/><path d="M38,44l16,-16h10l-16,16Z" fill="#f4e3c4"/>` },
    brick: { cls: 'box', name: '벽돌', body: () => box(6, 46, 72, 26, 14, '#e07a4a') + `<path d="M12,66h18M40,84h20" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>` },
    fridge: { cls: 'box', name: '냉장고', body: () => box(26, 12, 40, 68, 12, '#cfe3f2') + `<path d="M26,50h40" ${S('#7d93a8', 2)}/><path d="M59,32v10M59,58v14" stroke="#7d93a8" stroke-width="3.4" stroke-linecap="round"/>` },
    eraser: { cls: 'box', name: '지우개', body: () => box(8, 48, 66, 24, 14, '#ffffff') + `<path d="M28,62h46v24h-46Z" fill="#5b8fe0" ${S('#35579a')}/><path d="M28,62l14,-14h46l-14,14Z" fill="#8fb3f0" ${S('#35579a')}/><path d="M74,62l14,-14v24l-14,14Z" fill="#3f6fc0" ${S('#35579a')}/>` },
    book: { cls: 'box', name: '두꺼운 책', body: () => box(8, 46, 66, 26, 16, '#8d6be0') + `<path d="M74,62l16,-16v26l-16,16Z" fill="#fff6e0" ${S('#5f4699')}/><path d="M74,70l16,-16M74,79l16,-16" stroke="#d9cdb8" stroke-width="1.5"/><rect x="20" y="69" width="34" height="10" rx="3" fill="#ffd84d"/>` },
    can: { cls: 'cyl', name: '음료수 캔', body: () => cyl(50, 20, 22, 8, 60, '#e8455a', '#dfe6ee') + `<path d="M28,46a22,8 0 0 0 44,0v18a22,8 0 0 1 -44,0Z" fill="#fff" opacity=".9"/>` + D.star(50, 62, 8, '#ffd84d') + `<ellipse cx="54" cy="20" rx="6" ry="2.4" fill="#9aa7b5"/>` },
    tuna: { cls: 'cyl', name: '통조림', body: () => cyl(50, 42, 36, 12, 28, '#f2cf5b', '#dfe6ee') + `<path d="M14,54a36,12 0 0 0 72,0v8a36,12 0 0 1 -72,0Z" fill="#4b86cc"/><ellipse cx="50" cy="42" rx="26" ry="8" fill="none" ${S('#9aa7b5', 1.6)}/>` },
    drum: { cls: 'cyl', name: '북', body: () => cyl(50, 28, 34, 11, 44, '#e23b4e', '#fff3d6') + `<path d="M16,36L27,74L38,42L50,80L62,42L73,74L84,36" fill="none" ${S('#ffd84d', 2.6)}/>` },
    candle: { cls: 'cyl', name: '양초', body: () => cyl(50, 36, 15, 5, 50, '#fff3c4') + `<path d="M50,36v-8" ${S('#5a3d4a')}/><path d="M50,10q8,10 0,18q-8,-8 0,-18Z" fill="#ffb24d" ${S('#e8894a', 1.5)}/>` },
    roll: { cls: 'cyl', name: '두루마리 휴지', body: () => cyl(50, 30, 28, 10, 44, '#ffffff', '#f3f3f3') + `<ellipse cx="50" cy="30" rx="10" ry="3.6" fill="#c9b79a" ${S('#9a8468', 1.5)}/><path d="M26,50q24,10 48,0M26,62q24,10 48,0" fill="none" stroke="#d9d9e2" stroke-width="1.6" stroke-dasharray="3 4"/>` },
    glue: { cls: 'cyl', name: '딱풀', body: () => cyl(50, 32, 16, 5, 54, '#ffe27a') + `<path d="M34,50a16,5 0 0 0 32,0v18a16,5 0 0 1 -32,0Z" fill="#fff" opacity=".9"/>` + cyl(50, 14, 16, 5, 20, '#e8455a') },
    cake: { cls: 'cyl', name: '케이크', body: () => cyl(50, 42, 36, 12, 30, '#fff1dc', '#ffd9e6') + `<path d="M14,58a36,12 0 0 0 72,0" fill="none" stroke="#f08aa8" stroke-width="5"/>` + [[26, 42], [38, 49], [62, 49], [74, 42]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.4" fill="#fff" ${S('#e8a9bd', 1.4)}/>`).join('') + `<circle cx="50" cy="37" r="7.5" fill="#e23b4e" ${S('#a8243a', 1.6)}/><path d="M50,30q3,-5 7,-4" fill="none" ${S('#3f8a4f', 2)}/>` },
    battery: { cls: 'cyl', name: '건전지', body: () => cyl(50, 26, 17, 6, 58, '#3d4152', '#c9ced6') + `<path d="M33,28a17,6 0 0 0 34,0v18a17,6 0 0 1 -34,0Z" fill="#f2b83c"/><path d="M50,60v12M44,66h12" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>` + cyl(50, 18, 6, 2.2, 8, '#c9ced6') },
    soccer: { cls: 'ball', name: '축구공', body: () => ball(50, 52, 34, '#ffffff') + `<path d="M50,40l11,8l-4,13h-14l-4,-13Z" fill="#3a2a3a"/><path d="M50,40V26M61,48l14,-5M57,61l9,12M43,61l-9,12M39,48l-14,-5" ${S('#3a2a3a', 2.4)}/><path d="M42,20l8,6l8,-6M80,38l-5,5l4,10M70,78l-4,-5l-10,3M30,78l4,-5l10,3M20,38l5,5l-4,10" fill="none" ${S('#3a2a3a', 2.4)}/>` },
    basket: { cls: 'ball', name: '농구공', body: () => ball(50, 52, 34, '#f08a3c') + `<path d="M16,52H84M50,18V86M26,28q22,24 0,48M74,28q-22,24 0,48" fill="none" ${S('#7a3d12', 2.4)}/>` },
    marble: { cls: 'ball', name: '구슬', body: () => ball(50, 52, 28, '#6fc3ff') + `<path d="M36,58q10,-18 22,-6q8,8 -4,14" fill="none" ${S('#fff', 4)} opacity=".7"/>` },
    orange: { cls: 'ball', name: '오렌지', body: () => ball(50, 54, 32, '#ffa53c') + `<path d="M50,22q4,-10 16,-8q-2,10 -16,8Z" fill="#6dbf73" ${S('#3f8a4f', 1.5)}/><circle cx="50" cy="24" r="2.4" fill="#7a5a2a"/>` },
    melon: { cls: 'ball', name: '수박', body: () => ball(50, 52, 34, '#5fb85f') + `<path d="M50,18q-16,34 0,68M34,23q-14,30 0,58M66,23q14,30 0,58" fill="none" ${S('#2f7a3a', 4)} opacity=".8"/>` },
  };
  Object.assign(OBJECTS, {
    baseball: { cls: 'ball', name: '야구공', body: () => ball(50, 52, 30, '#ffffff') + `<path d="M31,30q16,22 0,44M69,30q-16,22 0,44" fill="none" stroke="#e23b4e" stroke-width="2.6" stroke-dasharray="3 3.4" stroke-linecap="round"/>` },
    tennis: { cls: 'ball', name: '테니스공', body: () => ball(50, 52, 28, '#d3e84a') + `<path d="M26,42q24,8 18,37M74,62q-24,-8 -18,-37" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>` },
    beach: { cls: 'ball', name: '비치볼', body: () => ball(50, 52, 34, '#ffffff') + `<path d="M50,18q-64,34 0,68q-24,-34 0,-68Z" fill="#ff7a8a" opacity=".92"/><path d="M50,18q-24,34 0,68q24,-34 0,-68Z" fill="#ffd84d" opacity=".92"/><path d="M50,18q64,34 0,68q24,-34 0,-68Z" fill="#6fb6ff" opacity=".92"/><circle cx="50" cy="52" r="34" fill="none" ${S('#8a8fa8')}/><ellipse cx="38" cy="38" rx="8" ry="5" transform="rotate(-30 38 38)" fill="#fff" opacity=".7"/>` },
  });
  const SHAPES = {
    box: { name: '상자 모양', body: () => box(20, 28, 50, 46, 14, '#a9c7ff') },
    cyl: { name: '둥근 기둥 모양', body: () => cyl(50, 24, 24, 9, 54, '#ffd28a') },
    ball: { name: '공 모양', body: () => ball(50, 52, 31, '#c9a7ff') },
  };
  const obj = (k, size = 100) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">${OBJECTS[k].body()}</svg>`;
  const shapeIcon = (k, size = 100) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">${SHAPES[k].body()}</svg>`;

  /* ---------- 비교하기 ---------- */
  function pencil(len, c) {
    const dk = shade(c, -0.32), b = len - 34;
    return svg(len + 4, 40, `<rect x="2" y="6" width="22" height="28" rx="6" fill="#ff9ec4" ${S('#d9608f')}/><rect x="22" y="6" width="12" height="28" fill="#dfe6ee" ${S('#9aa7b5')}/><rect x="34" y="6" width="${b - 34}" height="28" fill="${c}" ${S(dk)}/><path d="M34,15h${b - 34}" stroke="#fff" stroke-width="4" opacity=".4"/><path d="M${b},6L${len},20L${b},34Z" fill="#f4d9b0" ${S('#b8843a')}/><path d="M${len - 12},15L${len},20L${len - 12},25Z" fill="${dk}"/>`);
  }
  function ribbon(len, c) {
    const dk = shade(c, -0.32); let st = '';
    for (let x = 16; x < len - 20; x += 26) st += `<circle cx="${x}" cy="20" r="4" fill="#fff" opacity=".7"/>`;
    return svg(len + 4, 40, `<path d="M2,6H${len}l-12,14l12,14H2Z" fill="${c}" ${S(dk)}/>${st}`);
  }
  function tower(n, hue) {
    const cols = ['#ff8fb0', '#ffd84d', '#7fb8ff', '#7ccf8a', '#b79cff', '#ffa53c', '#7fd6c2'], u = 34, W = 76, H = n * u + 6; let s = '';
    for (let i = 0; i < n; i++) { const c = cols[(i + hue) % cols.length], y = H - 3 - (i + 1) * u; s += `<rect x="6" y="${y}" width="64" height="${u}" rx="6" fill="${c}" ${S(shade(c, -0.32))}/><path d="M14,${y + 9}h30" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round"/>`; }
    return svg(W, H, s);
  }
  function tallFlower(h, c) {
    const W = 90, H = h + 50;
    return svg(W, H, `<path d="M45,44V${H - 2}" ${S('#4f9a4f', 6)}/>${D.leaf(45, H - h * .35, 11, -28)}${D.leaf(45, H - h * .2, 11, 208)}${D.flower(45, 34, 17, c)}`);
  }
  function seesaw(a, b, heavy) { // heavy: 'a'(왼쪽) 또는 'b'(오른쪽)
    const t = heavy === 'a' ? -12 : 12;
    return svg(560, 250, `<ellipse cx="280" cy="236" rx="240" ry="9" fill="#000" opacity=".07"/><g transform="translate(280,150) rotate(${t})"><rect x="-240" y="-8" width="480" height="16" rx="8" fill="#f2b632" ${S('#b8843a')}/><g transform="translate(-232,-94) scale(1.45)">${ICONS[a].body()}</g><g transform="translate(145,-94) scale(1.45)">${ICONS[b].body()}</g></g><path d="M280,152L238,232H322Z" fill="#ff8fb0" ${S('#d9608f')}/><circle cx="280" cy="150" r="9" fill="#fff" ${S('#b8843a')}/>`);
  }
  function cup(level, s = 1) { // 같은 컵에 담긴 물의 높이
    const y = 140 - level * 108, k = (140 - y) / 120, xl = 24 - k * 12, xr = 86 + k * 12;
    return svg(110 * s, 150 * s, (level > 0 ? `<path d="M${f1(xl)},${f1(y)}L${f1(xr)},${f1(y)}L86,140H24Z" fill="#7fc8ff"/><path d="M${f1(xl)},${f1(y)}h${f1(xr - xl)}" stroke="#fff" stroke-width="3" opacity=".7"/>` : '') + `<path d="M12,20L24,140H86L98,20" fill="none" ${S('#8aa3c4', 5)}/><path d="M22,34l6,74" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`, '0 0 110 150');
  }
  function jar(s, c) { // 크기가 다른 그릇
    return svg(120 * s, 130 * s, `<path d="M20,22Q6,70 22,118H98Q114,70 100,22Z" fill="${c}" ${S(shade(c, -0.32), 4)}/><rect x="14" y="10" width="92" height="16" rx="8" fill="${shade(c, 0.3)}" ${S(shade(c, -0.32), 4)}/><path d="M30,40q-8,30 2,62" fill="none" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/>` + D.heart(62, 72, 12, '#fff'), '0 0 120 130');
  }
  function blanket(w, h, c) {
    const dk = shade(c, -0.3); let s = `<rect x="3" y="3" width="${w}" height="${h}" rx="10" fill="${c}" ${S(dk, 3)}/>`;
    for (let x = 26; x < w - 8; x += 40) for (let y = 26; y < h - 8; y += 40) s += D.flower(x, y, 6, '#fff');
    return svg(w + 6, h + 6, s);
  }

  root.MathArt = { prim: { box, cyl, ball, S, svg, shade, f1 }, ICONS, ICON_KEYS, icon, scatter, rowsOf, dots, tenFrame, rods, numCards, numberLine, bond, eq, OBJECTS, SHAPES, obj, shapeIcon, pencil, ribbon, tower, tallFlower, seesaw, cup, jar, blanket };
})(typeof window !== 'undefined' ? window : globalThis);
