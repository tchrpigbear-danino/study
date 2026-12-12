/* 사서 바꾸는 배경 7종 (scenes.js 뒤에 읽는다, viewBox 0 0 720 480) — 직접 그린 오리지널 SVG
   공주는 가운데(x 300~450)에 서고, 바닥은 y 330부터. 가운데 위쪽은 비워 둔다 */
(function (root) {
  const D = root.Doll4, SC = root.Scenes.SCENES;
  let uid = 0;
  const lg = (stops, v = true) => { const id = 'b' + (uid++); return { id: `url(#${id})`, def: `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}"/>`).join('')}</linearGradient></defs>` }; };
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const S = (c, w = 2) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const cloud = (x, y, k, c = '#fff', op = 1) => `<g opacity="${op}" fill="${c}"><circle cx="${x}" cy="${y}" r="${18 * k}"/><circle cx="${x + 22 * k}" cy="${y - 10 * k}" r="${22 * k}"/><circle cx="${x + 46 * k}" cy="${y}" r="${18 * k}"/><rect x="${x}" y="${y}" width="${46 * k}" height="${18 * k}"/></g>`;

  /* 공주의 방: 줄무늬 벽, 커튼 창문, 화장대, 캐노피 침대, 둥근 깔개 */
  SC.bedroom = () => {
    const wall = lg([[0, '#ffe3ee'], [1, '#ffd0e2']]), floor = lg([[0, '#e9c39e'], [1, '#d9a77c']]), win = lg([[0, '#9fd4ff'], [1, '#e2f3ff']]);
    let s = wall.def + floor.def + win.def + `<rect width="720" height="340" fill="${wall.id}"/>`;
    for (let x = 0; x < 720; x += 40) s += `<rect x="${x}" y="0" width="18" height="300" fill="#fff" opacity=".35"/>`;
    for (let x = 20; x < 720; x += 80) s += D.heart(x, 40 + (x % 160 ? 40 : 0), 5, '#ffb3c7');
    s += `<rect y="296" width="720" height="44" fill="#fff"/><path d="M0,300H720" ${S('#f0c6d8', 3)}/><rect y="340" width="720" height="140" fill="${floor.id}"/>`;
    for (let y = 362; y < 480; y += 26) s += `<path d="M0,${y}H720" ${S('#c8916a', 1.4)} opacity=".5"/>`;
    // 창문과 커튼
    s += `<path d="M44,250V120a66,66 0 0 1 132,0V250Z" fill="${win.id}" ${S('#fff', 8)}/><path d="M110,54V250M44,160H176" ${S('#fff', 6)}/>` + cloud(70, 120, .8) + D.sparkle(150, 90, 6, '#fff');
    const curtain = x => `<path d="M${x},40C${x + 10},120 ${x + 6},200 ${x + 22},262Q${x + 40},270 ${x + 44},250C${x + 34},180 ${x + 40},100 ${x + 44},40Z" fill="#ff8fb0" ${S('#e0688f', 2)}/>`;
    s += curtain(24) + `<g transform="translate(220,0) scale(-1,1)">${curtain(24)}</g><path d="M20,40H200" ${S('#c8921d', 6)}/>` + D.bow(46, 214, 8, '#ffd84d') + D.bow(174, 214, 8, '#ffd84d');
    // 화장대와 거울
    s += `<ellipse cx="248" cy="196" rx="34" ry="42" fill="#ffd84d" ${S('#c8921d', 2)}/><ellipse cx="248" cy="196" rx="26" ry="34" fill="#e2f3ff"/><path d="M236,176q8,-10 18,-8" ${S('#fff', 4)} fill="none"/>` +
      `<rect x="200" y="242" width="96" height="70" rx="8" fill="#fff" ${S('#e3c3d4', 2)}/><path d="M200,268H296M248,242V312" ${S('#e3c3d4', 2)}/><circle cx="236" cy="256" r="3" fill="#ffd84d"/><circle cx="260" cy="256" r="3" fill="#ffd84d"/><rect x="206" y="312" width="8" height="26" fill="#fff" ${S('#e3c3d4', 2)}/><rect x="282" y="312" width="8" height="26" fill="#fff" ${S('#e3c3d4', 2)}/>` +
      `<rect x="214" y="226" width="12" height="16" rx="3" fill="#b79cff"/><circle cx="270" cy="234" r="8" fill="#ff8fb0"/>` + D.flower(270, 222, 5, '#fff');
    // 캐노피 침대
    s += `<path d="M500,40Q600,0 700,40L700,60Q600,24 500,60Z" fill="#ff9ec4" ${S('#e0688f', 2)}/>` +
      `<path d="M506,58C496,150 512,250 500,330L526,330C530,240 520,140 530,62Z" fill="#fff" opacity=".85" ${S('#f0c6d8', 2)}/><path d="M694,58C704,150 688,250 700,330L674,330C670,240 680,140 670,62Z" fill="#fff" opacity=".85" ${S('#f0c6d8', 2)}/>` +
      `<path d="M534,330V196Q600,140 666,196V330Z" fill="#ffd0e2" ${S('#e0688f', 2.4)}/>` + D.heart(600, 196, 12, '#ff6f91', '#c23b60') +
      `<rect x="520" y="262" width="160" height="56" rx="14" fill="#fff" ${S('#f0c6d8', 2)}/><ellipse cx="566" cy="262" rx="28" ry="14" fill="#fff" ${S('#f0c6d8', 2)}/><ellipse cx="634" cy="262" rx="28" ry="14" fill="#fff" ${S('#f0c6d8', 2)}/>` +
      `<path d="M516,284H684L692,350Q600,366 508,350Z" fill="#ff8fb0" ${S('#e0688f', 2.4)}/>` + [[548, 316], [600, 326], [652, 316]].map(([x, y]) => D.heart(x, y, 7, '#fff')).join('') + D.sparkle(530, 120, 6, '#fff') + D.sparkle(676, 150, 5, '#fff');
    // 둥근 깔개
    s += `<ellipse cx="400" cy="430" rx="250" ry="46" fill="#ffb3c7" opacity=".9"/><ellipse cx="400" cy="430" rx="226" ry="36" fill="none" ${S('#fff', 3)} stroke-dasharray="2 10"/>`;
    return s;
  };

  /* 무도회장: 대리석 바닥, 기둥, 샹들리에, 붉은 양탄자, 밤 창문 */
  SC.ballroom = () => {
    const wall = lg([[0, '#7a3a6e'], [1, '#c76c95']]), win = lg([[0, '#1f2366'], [1, '#5a4fb0']]), r = rng(11);
    let s = wall.def + win.def + `<rect width="720" height="340" fill="${wall.id}"/>`;
    for (let x = 0; x < 720; x += 60) s += `<path d="M${x + 30},0V300" ${S('#fff', 1.4)} opacity=".12"/>`;
    const window_ = x => { let w = `<path d="M${x},300V110a50,50 0 0 1 100,0V300Z" fill="${win.id}" ${S('#ffd84d', 6)}/><path d="M${x + 50},60V300M${x},190H${x + 100}" ${S('#ffd84d', 4)}/>`; for (let i = 0; i < 6; i++) w += D.sparkle(x + 12 + r() * 76, 80 + r() * 200, 2 + r() * 3, '#fff', .9); return w; };
    s += window_(30) + window_(590);
    const pillar = x => `<rect x="${x}" y="40" width="44" height="300" fill="#fff6f0" ${S('#d9c3cf', 2)}/><rect x="${x + 8}" y="40" width="8" height="300" fill="#fff" opacity=".8"/><path d="M${x + 30},44V336" ${S('#e9dbe2', 2)}/><rect x="${x - 8}" y="28" width="60" height="18" rx="4" fill="#ffd84d" ${S('#c8921d', 2)}/><rect x="${x - 8}" y="322" width="60" height="18" rx="4" fill="#ffd84d" ${S('#c8921d', 2)}/>`;
    s += pillar(160) + pillar(516);
    // 커튼 장식
    for (let i = 0; i < 6; i++) { const x = i * 120; s += `<path d="M${x},0Q${x + 60},54 ${x + 120},0Z" fill="#e8456b" ${S('#b8304e', 2)}/>`; }
    s += `<path d="M0,0H720" ${S('#ffd84d', 8)}/>` + [60, 180, 300, 420, 540, 660].map(x => `<circle cx="${x + 60}" cy="6" r="7" fill="#ffd84d" ${S('#c8921d', 1.6)}/>`).join('');
    // 대리석 바닥 (원근)
    s += `<rect y="340" width="720" height="140" fill="#f6e9ef"/>`;
    const rows = [340, 360, 386, 418, 456, 500], vx = 360, vy = 200;
    for (let i = 0; i < rows.length - 1; i++) for (let c = -9; c < 9; c++) {
      if ((i + c) % 2 === 0) continue;
      const X = (y, k) => vx + (k * 80) * (y - vy) / (340 - vy) / 2.2;
      s += `<path d="M${X(rows[i], c).toFixed(1)},${rows[i]}L${X(rows[i], c + 1).toFixed(1)},${rows[i]}L${X(rows[i + 1], c + 1).toFixed(1)},${rows[i + 1]}L${X(rows[i + 1], c).toFixed(1)},${rows[i + 1]}Z" fill="#e3c6d6"/>`;
    }
    s += `<path d="M330,340L390,340L480,480L240,480Z" fill="#c8213f"/><path d="M336,340L384,340L468,480L252,480Z" fill="none" ${S('#ffd84d', 2.4)}/><path d="M0,340H720" ${S('#c8921d', 3)}/>`;
    // 샹들리에
    const chand = x => { let c = `<path d="M${x},0V46" ${S('#c8921d', 3)}/><path d="M${x - 50},70Q${x},100 ${x + 50},70" fill="none" ${S('#ffd84d', 5)}/><path d="M${x - 30},58Q${x},76 ${x + 30},58" fill="none" ${S('#ffd84d', 4)}/><circle cx="${x}" cy="52" r="8" fill="#ffd84d" ${S('#c8921d', 1.6)}/>`; [-50, -25, 0, 25, 50].forEach(dx => { const y = 70 + Math.abs(dx) * -.12 + 12; c += `<rect x="${x + dx - 3}" y="${y - 16}" width="6" height="14" rx="2" fill="#fff"/><path d="M${x + dx},${y - 24}q-4,6 0,8q4,-2 0,-8Z" fill="#ffd84d"/><path d="M${x + dx},${y}l-4,10l4,8l4,-8Z" fill="#cfefff" opacity=".9"/>`; }); return c + D.sparkle(x - 62, 60, 6, '#fff6c4') + D.sparkle(x + 64, 84, 5, '#fff6c4'); };
    s += chand(110) + chand(610);
    return s;
  };

  /* 장미 정원: 장미 아치, 분수, 생울타리, 꽃밭 */
  SC.garden = () => {
    const sky = lg([[0, '#a8dcff'], [1, '#eaf7ff']]), grass = lg([[0, '#9ee08f'], [1, '#6cc06a']]);
    let s = sky.def + grass.def + `<rect width="720" height="480" fill="${sky.id}"/>` + cloud(80, 70, 1) + cloud(470, 50, .9) + cloud(600, 110, .7);
    s += `<path d="M0,250Q180,220 360,248T720,240V340H0Z" fill="#5aa864"/>`;
    for (let x = 10; x < 720; x += 34) s += `<circle cx="${x}" cy="${248 + Math.sin(x) * 6}" r="22" fill="#5aa864"/>`;
    const rr = rng(5); for (let i = 0; i < 40; i++) s += `<circle cx="${(rr() * 720).toFixed(0)}" cy="${(240 + rr() * 90).toFixed(0)}" r="4" fill="${['#ff8fb0', '#fff', '#ffd84d'][i % 3]}"/>`;
    s += `<rect y="330" width="720" height="150" fill="${grass.id}"/><path d="M290,480Q340,400 360,340H420Q440,400 500,480Z" fill="#f3e2c8"/>`;
    // 장미 아치
    s += `<path d="M40,340V170a90,90 0 0 1 180,0V340" fill="none" ${S('#7a5236', 12)}/><path d="M40,340V170a90,90 0 0 1 180,0V340" fill="none" ${S('#4f9a4f', 6)}/>`;
    for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16, x = 130 - 90 * Math.cos(a), y = 170 - 90 * Math.sin(a); s += D.flower(+x.toFixed(1), +y.toFixed(1), 6, i % 2 ? '#ff6f91' : '#fff'); }
    [200, 240, 280, 320].forEach(y => { s += D.flower(40, y, 6, '#ff6f91') + D.flower(220, y + 10, 6, '#fff'); });
    // 분수
    s += `<ellipse cx="610" cy="340" rx="90" ry="22" fill="#d9e4f0" ${S('#9fb3c8', 2)}/><ellipse cx="610" cy="336" rx="76" ry="14" fill="#8fd0ff"/><rect x="598" y="240" width="24" height="96" fill="#e9eef5" ${S('#9fb3c8', 2)}/><ellipse cx="610" cy="244" rx="42" ry="12" fill="#d9e4f0" ${S('#9fb3c8', 2)}/><ellipse cx="610" cy="242" rx="32" ry="7" fill="#8fd0ff"/>` +
      `<path d="M610,236C600,190 570,200 562,236M610,236C620,190 650,200 658,236M610,236V196" fill="none" ${S('#bfe6ff', 4)}/>` + D.sparkle(586, 214, 4, '#fff') + D.sparkle(640, 206, 5, '#fff');
    // 앞쪽 꽃밭
    for (let x = 20; x < 720; x += 44) { if (x > 250 && x < 520) continue; s += D.leaf(x - 6, 460, 8, -120) + D.flower(x, 448, 8, ['#ff8fb0', '#ffd84d', '#b79cff', '#fff'][(x / 44 | 0) % 4]); }
    return s;
  };

  /* 바닷가: 노을 하늘, 파도, 모래, 야자나무, 모래성 */
  SC.beach = () => {
    const sky = lg([[0, '#ff9eb5'], [.55, '#ffc99a'], [1, '#fff0c4']]), sea = lg([[0, '#4fb3e8'], [1, '#8fe3e8']]), sand = lg([[0, '#ffe4b0'], [1, '#f6cf8e']]);
    let s = sky.def + sea.def + sand.def + `<rect width="720" height="480" fill="${sky.id}"/><circle cx="470" cy="232" r="64" fill="#fff1a8" opacity=".9"/>` + cloud(90, 80, .9, '#fff', .8) + cloud(520, 60, .7, '#fff', .8);
    s += `<path d="M150,90q8,-8 16,0q8,-8 16,0M560,120q6,-6 12,0q6,-6 12,0" fill="none" ${S('#7a5a7a', 2.4)}/>`;
    s += `<rect y="240" width="720" height="110" fill="${sea.id}"/><rect x="430" y="244" width="80" height="6" rx="3" fill="#fff6c4" opacity=".8"/><rect x="446" y="258" width="48" height="5" rx="2.5" fill="#fff6c4" opacity=".6"/>`;
    for (let y = 270; y < 340; y += 22) for (let x = (y % 44) - 20; x < 720; x += 60) s += `<path d="M${x},${y}q10,-8 20,0" fill="none" ${S('#fff', 2.4)} opacity=".6"/>`;
    s += `<path d="M0,336Q90,322 180,336T360,336T540,336T720,336V480H0Z" fill="${sand.id}"/><path d="M0,336Q90,322 180,336T360,336T540,336T720,336" fill="none" ${S('#fff', 5)}/>`;
    // 야자나무
    s += `<path d="M110,470C104,400 120,300 160,200" fill="none" ${S('#a8703f', 18)}/><path d="M110,470C104,400 120,300 160,200" fill="none" ${S('#c98d55', 12)}/>`;
    [[-150, 1], [-110, .9], [-60, 1], [-20, .85], [20, .9]].forEach(([a, k]) => { s += `<g transform="translate(160,200) rotate(${a})"><path d="M0,0C30,-30 80,-26 ${110 * k},10C80,0 40,-4 0,0Z" fill="#5fbf6a" ${S('#3f8a4f', 2)}/></g>`; });
    s += `<circle cx="152" cy="208" r="9" fill="#8a5a3a"/><circle cx="166" cy="212" r="9" fill="#8a5a3a"/>`;
    // 모래성 · 조개 · 불가사리
    s += `<rect x="570" y="370" width="110" height="60" fill="#f2c27a" ${S('#c8914a', 2)}/><rect x="560" y="340" width="34" height="90" fill="#f2c27a" ${S('#c8914a', 2)}/><rect x="656" y="340" width="34" height="90" fill="#f2c27a" ${S('#c8914a', 2)}/><path d="M560,340h34v-10h-8v6h-6v-6h-6v6h-6v-6h-8ZM656,340h34v-10h-8v6h-6v-6h-6v6h-6v-6h-8Z" fill="#f2c27a" ${S('#c8914a', 2)}/><path d="M612,430v-30a13,13 0 0 1 26,0v30Z" fill="#c8914a"/><path d="M577,322V300" ${S('#7a5236', 2)}/><path d="M577,300l18,6l-18,6Z" fill="#ff6f91"/>` +
      D.star(250, 440, 16, '#ff9e6b', '#d9734a') + `<path d="M480,450q14,-24 28,0Z" fill="#ffd0e2" ${S('#e0a0b8', 2)}/><path d="M494,450v-18M486,448l6,-14M502,448l-6,-14" ${S('#e0a0b8', 1.4)}/>` + `<circle cx="60" cy="440" r="6" fill="#fff6f0" ${S('#e3c3d4', 1.6)}/>`;
    return s;
  };

  /* 겨울 마을: 눈 쌓인 언덕, 전나무, 불 켜진 오두막, 눈사람, 내리는 눈 */
  SC.winter = () => {
    const sky = lg([[0, '#b8c8f0'], [1, '#eef0ff']]), r = rng(3);
    let s = sky.def + `<rect width="720" height="480" fill="${sky.id}"/><path d="M0,280Q200,200 420,262T720,230V480H0Z" fill="#e6ecfb"/><path d="M0,340Q240,300 480,336T720,320V480H0Z" fill="#fff"/>`;
    const pine = (x, y, k) => `<rect x="${x - 5 * k}" y="${y}" width="${10 * k}" height="${20 * k}" fill="#8a5a3a"/>` + [0, 1, 2].map(i => `<path d="M${x},${y - (30 + i * 26) * k}L${x - (40 - i * 9) * k},${y - i * 26 * k}H${x + (40 - i * 9) * k}Z" fill="#3f8a6a" ${S('#2f6a50', 1.6)}/><path d="M${x},${y - (30 + i * 26) * k}L${x - (16 - i * 3) * k},${y - (16 + i * 26) * k}Q${x},${y - (10 + i * 26) * k} ${x + (16 - i * 3) * k},${y - (16 + i * 26) * k}Z" fill="#fff"/>`).join('');
    s += pine(60, 300, 1.2) + pine(150, 270, .8) + pine(250, 250, .6) + pine(640, 260, .7);
    // 오두막
    s += `<rect x="520" y="250" width="140" height="96" fill="#c98d55" ${S('#8a5a3a', 2)}/><path d="M506,256L590,190L674,256Z" fill="#fff" ${S('#d9e0f0', 2)}/><path d="M512,258L590,196L668,258" fill="none" ${S('#8a5a3a', 4)}/><rect x="540" y="276" width="34" height="30" fill="#ffd84d" ${S('#8a5a3a', 3)}/><path d="M557,276V306M540,291H574" ${S('#8a5a3a', 2)}/><rect x="602" y="290" width="34" height="56" rx="4" fill="#8a5a3a"/><circle cx="628" cy="320" r="3" fill="#ffd84d"/><rect x="640" y="196" width="16" height="30" fill="#a86a4a"/>` + `<path d="M648,190q-8,-14 4,-24q10,-10 0,-24" fill="none" ${S('#fff', 6)} opacity=".7"/>`;
    // 눈사람
    s += `<circle cx="120" cy="420" r="40" fill="#fff" ${S('#c8d2ea', 2)}/><circle cx="120" cy="362" r="28" fill="#fff" ${S('#c8d2ea', 2)}/><circle cx="111" cy="356" r="3.4" fill="#3a2a3a"/><circle cx="129" cy="356" r="3.4" fill="#3a2a3a"/><path d="M120,364l16,4l-16,3Z" fill="#ff8f4a"/><path d="M96,384Q120,398 144,384" fill="none" ${S('#e8456b', 8)}/><path d="M138,388l6,20" ${S('#e8456b', 7)}/><circle cx="120" cy="410" r="3.4" fill="#3a2a3a"/><circle cx="120" cy="428" r="3.4" fill="#3a2a3a"/><path d="M98,336h44v-8h-8v-20h-28v20h-8Z" fill="#5b56b8"/>`;
    for (let i = 0; i < 60; i++) s += `<circle cx="${(r() * 720).toFixed(0)}" cy="${(r() * 470).toFixed(0)}" r="${(2 + r() * 3).toFixed(1)}" fill="#fff" opacity="${(.6 + r() * .4).toFixed(2)}"/>`;
    return s;
  };

  /* 사탕 나라: 분홍 하늘, 크림 언덕, 막대사탕 나무, 사탕 지팡이, 컵케이크 집 */
  SC.candy = () => {
    const sky = lg([[0, '#ffc6e0'], [1, '#fff0f6']]);
    let s = sky.def + `<rect width="720" height="480" fill="${sky.id}"/>` + cloud(60, 70, 1, '#ffe3f0') + cloud(520, 60, 1.1, '#e8dcff') + cloud(300, 110, .7, '#fff');
    s += `<path d="M0,300Q120,230 260,290T520,280T720,270V480H0Z" fill="#fff6e6"/><path d="M0,300Q120,230 260,290T520,280T720,270" fill="none" ${S('#ffb3c7', 10)} stroke-dasharray="1 22"/><path d="M0,350Q180,320 360,350T720,340V480H0Z" fill="#ffd9e8"/>`;
    const lolli = (x, y, r, c1, c2) => `<path d="M${x},${y}V${y + 130}" ${S('#fff', 8)}/><path d="M${x},${y}V${y + 130}" ${S('#e3c3d4', 1.4)} stroke-dasharray="6 6"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c1}" ${S('#fff', 4)}/>` + [0, 1, 2].map(i => `<path d="M${x},${y}m${-r * (0.75 - i * .25)},0a${r * (0.75 - i * .25)},${r * (0.75 - i * .25)} 0 1 1 ${r * 2 * (0.75 - i * .25)},0" fill="none" ${S(c2, 6)}/>`).join('');
    s += lolli(70, 200, 46, '#ff8fb0', '#fff') + lolli(210, 240, 32, '#8fe3c8', '#fff') + lolli(650, 210, 40, '#b79cff', '#fff6c4');
    // 사탕 지팡이
    s += `<path d="M560,420V290a26,26 0 0 1 52,0" fill="none" ${S('#fff', 14)}/><path d="M560,420V290a26,26 0 0 1 52,0" fill="none" ${S('#e8456b', 14)} stroke-dasharray="12 12"/>`;
    // 컵케이크 집 (오른쪽 뒤)
    s += `<path d="M456,330L470,250H560L574,330Z" fill="#ffb35c" ${S('#d9852a', 2)}/><path d="M470,250Q470,200 515,196Q560,200 560,250Z" fill="#fff" ${S('#f0c6d8', 2)}/><circle cx="515" cy="190" r="10" fill="#e8456b"/><rect x="500" y="290" width="30" height="40" rx="14" fill="#ff8fb0"/><circle cx="485" cy="270" r="8" fill="#fff6c4"/><circle cx="545" cy="270" r="8" fill="#fff6c4"/>` + [[490, 226, '#ff8fb0'], [520, 214, '#7fb8ff'], [540, 232, '#ffd84d']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="10" height="4" rx="2" fill="${c}" transform="rotate(30 ${x} ${y})"/>`).join('');
    // 젤리
    [[300, 440, '#ff6f91'], [440, 450, '#ffd84d'], [160, 452, '#7fd4c9'], [620, 452, '#b79cff']].forEach(([x, y, c]) => { s += `<path d="M${x - 18},${y + 12}Q${x - 18},${y - 18} ${x},${y - 18}Q${x + 18},${y - 18} ${x + 18},${y + 12}Z" fill="${c}" ${S(D.shade(c, -0.3), 2)}/><ellipse cx="${x - 6}" cy="${y - 8}" rx="4" ry="6" fill="#fff" opacity=".6"/>`; });
    return s;
  };

  /* 별빛 언덕: 큰 달, 별자리, 별똥별, 반딧불이 */
  SC.starhill = () => {
    const sky = lg([[0, '#141640'], [.6, '#3b2f7a'], [1, '#7a4f9e']]), r = rng(17);
    let s = sky.def + `<rect width="720" height="480" fill="${sky.id}"/>`;
    for (let i = 0; i < 70; i++) s += `<circle cx="${(r() * 720).toFixed(0)}" cy="${(r() * 300).toFixed(0)}" r="${(0.8 + r() * 1.8).toFixed(1)}" fill="#fff" opacity="${(.4 + r() * .6).toFixed(2)}"/>`;
    s += `<circle cx="130" cy="160" r="74" fill="#fff6c4" opacity=".15"/><circle cx="130" cy="160" r="52" fill="#fff6c4"/><circle cx="112" cy="146" r="9" fill="#efe0a0"/><circle cx="144" cy="176" r="6" fill="#efe0a0"/>`;
    // 별자리 (하트 모양)
    const pts = [[520, 230], [550, 200], [580, 220], [610, 200], [640, 230], [580, 290]];
    s += `<path d="M${pts.map(p => p.join(',')).join('L')}Z" fill="none" ${S('#fff', 1.2)} opacity=".5"/>` + pts.map(([x, y]) => D.sparkle(x, y, 6, '#fff')).join('');
    s += `<path d="M250,70L360,116" ${S('#fff', 2)} opacity=".6"/>` + D.star(246, 68, 10, '#ffd84d');
    s += `<path d="M0,330Q160,250 340,300T720,290V480H0Z" fill="#2c2266"/><path d="M0,370Q200,330 400,366T720,350V480H0Z" fill="#3b2f7a"/>`;
    [[60, 420], [130, 452], [600, 430], [680, 460], [520, 456], [230, 438]].forEach(([x, y], i) => { s += D.leaf(x - 4, y + 8, 7, -110) + D.flower(x, y, 6, ['#ff9ec4', '#bfe6ff', '#fff6c4'][i % 3]); });
    for (let i = 0; i < 16; i++) { const x = (r() * 720).toFixed(0), y = (300 + r() * 160).toFixed(0); s += `<circle cx="${x}" cy="${y}" r="7" fill="#fff6a0" opacity=".25"/><circle cx="${x}" cy="${y}" r="2.6" fill="#fff6a0"/>`; }
    return s;
  };
})(typeof window !== 'undefined' ? window : globalThis);
