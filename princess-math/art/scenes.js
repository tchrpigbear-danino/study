/* 동화 배경 3종 (가로 태블릿용, viewBox 0 0 720 480) — 직접 그린 오리지널 SVG */
(function (root) {
  const D = (typeof module !== 'undefined' && module.exports) ? require('./doll4.js') : (root.Doll4 || root.Doll3 || root.Doll2);
  let uid = 0;
  const lg = (stops, v = true) => { const id = 's' + (uid++); return { id: `url(#${id})`, def: `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}"/>`).join('')}</linearGradient></defs>` }; };
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* 신데렐라: 자정의 궁전 계단과 호박 마차 */
  function palace() {
    const sky = lg([[0, '#1a1c58'], [.55, '#4a3f9e'], [1, '#c98ad0']]), r = rng(7);
    let s = sky.def + `<rect width="720" height="480" fill="${sky.id}"/>`;
    for (let i = 0; i < 34; i++) s += D.sparkle(Math.round(r() * 720), Math.round(r() * 230), 2 + Math.round(r() * 5), '#fff', .5 + r() * .5);
    s += `<circle cx="92" cy="78" r="58" fill="#fff6c4" opacity=".18"/><circle cx="92" cy="78" r="40" fill="#fff6c4"/><circle cx="106" cy="68" r="34" fill="#252766" opacity=".0"/>`;
    // 궁전
    const tower = (x, y, w, roof) => `<rect x="${x}" y="${y}" width="${w}" height="${330 - y}" fill="#5b56b8"/><rect x="${x}" y="${y}" width="${w * .35}" height="${330 - y}" fill="#6f6ad0"/><path d="M${x - 8},${y}L${x + w / 2},${y - w * 1.5}L${x + w + 8},${y}Z" fill="${roof}"/><path d="M${x + w / 2},${y - w * 1.5}v-16" stroke="#ffd84d" stroke-width="3"/><path d="M${x + w / 2},${y - w * 1.5 - 16}l12,5l-12,5Z" fill="#ff8fb0"/>`;
    const win = (x, y, w = 12, h = 22) => `<path d="M${x},${y + h}V${y + w / 2}a${w / 2},${w / 2} 0 0 1 ${w},0V${y + h}Z" fill="#ffe27a"/><path d="M${x},${y + h}V${y + w / 2}a${w / 2},${w / 2} 0 0 1 ${w},0V${y + h}Z" fill="#fff" opacity=".25"/>`;
    s += `<rect x="372" y="210" width="330" height="130" fill="#4c479f"/>` + tower(384, 170, 40, '#e58ac0') + tower(446, 130, 46, '#c77fdc') + tower(520, 92, 70, '#e58ac0') + tower(612, 140, 46, '#c77fdc') + tower(668, 180, 36, '#e58ac0');
    [[398, 196], [463, 160], [463, 210], [629, 170], [629, 220], [680, 206], [398, 250], [420, 290], [590, 270], [660, 270], [476, 270]].forEach(p => s += win(p[0], p[1]));
    // 시계 (자정 직전)
    s += `<circle cx="555" cy="146" r="27" fill="#ffd84d"/><circle cx="555" cy="146" r="22" fill="#fffbe8"/>`;
    for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; s += `<circle cx="${(555 + 17.5 * Math.sin(a)).toFixed(1)}" cy="${(146 - 17.5 * Math.cos(a)).toFixed(1)}" r="${i % 3 ? 1 : 1.8}" fill="#5a3d4a"/>`; }
    s += `<path d="M555,146L555,131M555,146L548,133" stroke="#5a3d4a" stroke-width="2.6" stroke-linecap="round"/><circle cx="555" cy="146" r="2.5" fill="#e23b4e"/>`;
    // 정원과 바닥
    s += `<path d="M0,330H720V480H0Z" fill="#2c2f74"/><path d="M0,330Q60,300 120,326Q170,296 230,328Q290,304 340,330V352H0Z" fill="#263e63"/>`;
    [[30, 318], [70, 310], [150, 314], [200, 320], [270, 316], [320, 324], [110, 322]].forEach((p, i) => s += `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${i % 2 ? '#ff8fb0' : '#fff'}"/>`);
    // 계단 + 양탄자
    for (let i = 0; i < 8; i++) { const y = 330 + i * 19, hw = 54 + i * 30; s += `<path d="M${555 - hw},${y}H${555 + hw}V${y + 19}H${555 - hw}Z" fill="${i % 2 ? '#b7b9ec' : '#cfd1f7'}"/><path d="M${555 - hw},${y}H${555 + hw}" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M${555 - 16 - i * 7},${y}H${555 + 16 + i * 7}V${y + 19}H${555 - 16 - i * 7}Z" fill="${i % 2 ? '#e8456b' : '#f25f82'}"/>`; }
    s += `<path d="M531,330V284a24,24 0 0 1 48,0V330Z" fill="#ffe9a8"/><path d="M555,262V330" stroke="#d9b65a" stroke-width="2"/>`;
    // 호박 마차
    const wheel = (x, y) => { let w = `<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#c8921d" stroke-width="9"/><circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#ffd84d" stroke-width="5"/>`; for (let i = 0; i < 8; i++) { const a = i * 45 * Math.PI / 180; w += `<path d="M${x},${y}L${(x + 32 * Math.cos(a)).toFixed(1)},${(y + 32 * Math.sin(a)).toFixed(1)}" stroke="#ffd84d" stroke-width="3.5"/>`; } return w + `<circle cx="${x}" cy="${y}" r="7" fill="#ffd84d" stroke="#c8921d" stroke-width="2"/>`; };
    const pg = lg([[0, '#ffb24d'], [1, '#f07a2a']]);
    s += pg.def + `<path d="M132,300C120,270 150,262 146,246C160,256 158,280 150,300" fill="none" stroke="#6dbf73" stroke-width="6" stroke-linecap="round"/><path d="M146,252q-20,-18 -36,-4q20,14 36,4Z" fill="#6dbf73"/>` +
      `<ellipse cx="140" cy="366" rx="92" ry="70" fill="${pg.id}" stroke="#c75a16" stroke-width="3"/>` +
      `<ellipse cx="140" cy="366" rx="56" ry="70" fill="none" stroke="#c75a16" stroke-width="2.4" opacity=".6"/><ellipse cx="140" cy="366" rx="22" ry="70" fill="none" stroke="#c75a16" stroke-width="2.4" opacity=".6"/>` +
      `<path d="M112,392V352a28,30 0 0 1 56,0V392Z" fill="#fff6c4" stroke="#ffd84d" stroke-width="5"/><path d="M112,352a28,30 0 0 1 56,0q-28,16 -56,0Z" fill="#ff8fb0" opacity=".85"/>` +
      `<path d="M120,298Q140,286 160,298L156,306H124Z" fill="#ffd84d" stroke="#c8921d" stroke-width="2"/>` + D.sparkle(140, 282, 8, '#fff') +
      wheel(78, 434) + wheel(204, 434) + D.sparkle(40, 300, 7, '#fff6c4') + D.sparkle(250, 286, 9, '#fff6c4') + D.sparkle(228, 344, 5, '#fff');
    return s;
  }

  /* 백설공주: 숲속 일곱 난쟁이의 오두막과 사과나무 */
  function forest() {
    const sky = lg([[0, '#bfe6ff'], [.6, '#e6f8e2'], [1, '#bfe6a8']]);
    let s = sky.def + `<rect width="720" height="480" fill="${sky.id}"/>` + `<circle cx="380" cy="70" r="90" fill="#fffbe0" opacity=".7"/>`;
    const pine = (x, h, c) => `<path d="M${x},${330 - h}L${x + h * .28},${330 - h * .45}H${x + h * .14}L${x + h * .36},330H${x - h * .36}L${x - h * .14},${330 - h * .45}H${x - h * .28}Z" fill="${c}"/>`;
    [[30, 250], [110, 300], [200, 240], [300, 290], [390, 250], [470, 300], [560, 260], [650, 300], [705, 240]].forEach((p, i) => s += pine(p[0], p[1], i % 2 ? '#4f9a78' : '#3f8a6e'));
    s += `<path d="M0,330Q180,300 360,326T720,318V480H0Z" fill="#8fd07a"/><path d="M0,390Q200,360 420,392T720,380V480H0Z" fill="#7cc468"/>`;
    // 오두막
    s += `<path d="M560,180h22v-46h-22Z" fill="#c98a6a"/><path d="M556,134h30v10h-30Z" fill="#a86a4c"/><circle cx="574" cy="112" r="10" fill="#fff" opacity=".8"/><circle cx="588" cy="92" r="14" fill="#fff" opacity=".7"/><circle cx="606" cy="66" r="18" fill="#fff" opacity=".6"/>` +
      `<path d="M478,220H694V372H478Z" fill="#fff4dc" stroke="#b9805a" stroke-width="4"/>` +
      `<path d="M478,268H694M540,220V372M632,220V372M478,220L540,268M694,220L632,268" stroke="#b9805a" stroke-width="5" fill="none"/>` +
      `<path d="M452,232Q586,96 720,232L704,246Q586,150 468,246Z" fill="#d9a05b" stroke="#a8743a" stroke-width="4" stroke-linejoin="round"/>` +
      `<path d="M490,214Q586,128 682,214M506,226Q586,150 666,226" fill="none" stroke="#a8743a" stroke-width="2" opacity=".5"/>` +
      `<path d="M562,372V318a24,26 0 0 1 48,0V372Z" fill="#a86a4c" stroke="#7a4a30" stroke-width="3"/>` + D.heart(586, 322, 7, '#fff4dc') + `<circle cx="602" cy="346" r="3" fill="#ffd84d"/>` +
      `<rect x="492" y="290" width="36" height="36" rx="6" fill="#bfe6ff" stroke="#b9805a" stroke-width="4"/><path d="M510,290V326M492,308H528" stroke="#b9805a" stroke-width="3"/><rect x="488" y="326" width="44" height="10" rx="3" fill="#b9805a"/>` + D.flower(498, 322, 5, '#ff8fb0') + D.flower(512, 320, 5, '#fff') + D.flower(524, 322, 5, '#ffd84d', '#ff8fb0') +
      `<rect x="644" y="290" width="36" height="36" rx="6" fill="#bfe6ff" stroke="#b9805a" stroke-width="4"/><path d="M662,290V326M644,308H680" stroke="#b9805a" stroke-width="3"/>`;
    // 일곱 난쟁이의 모자가 걸린 빨랫줄
    s += `<path d="M236,236Q350,262 470,240" fill="none" stroke="#8a6f5c" stroke-width="2"/>`;
    ['#e8456b', '#f4a340', '#f4d03f', '#6cc47a', '#59b8e6', '#6f7fd8', '#b07fe0'].forEach((c, i) => { const t = [.03, .11, .19, .27, .74, .83, .92][i], x = 236 + 234 * t, y = 236 + 2 * 26 * t * (1 - t) + 4 * t; s += `<path d="M${x.toFixed(1)},${(y + 1).toFixed(1)}l-9,22q9,5 18,0Z" fill="${c}" stroke="${D.shade(c, -0.3)}" stroke-width="1.4" stroke-linejoin="round"/>`; });
    // 사과나무
    s += `<path d="M96,400C104,340 100,300 92,260L128,260C122,300 120,340 130,400Z" fill="#a86a4c" stroke="#7a4a30" stroke-width="3"/><path d="M110,290l-34,-30M112,282l36,-34" stroke="#a86a4c" stroke-width="10" stroke-linecap="round"/>`;
    [[60, 200, 56], [130, 160, 64], [190, 214, 52], [110, 226, 60], [30, 240, 40], [226, 250, 36]].forEach(c => s += `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#5fae62"/>`);
    [[70, 180, 44], [140, 140, 48], [186, 200, 36]].forEach(c => s += `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#74c274"/>`);
    [[50, 212], [96, 170], [150, 196], [196, 232], [124, 240], [172, 152], [30, 250], [228, 262], [80, 250]].forEach(p => s += D.apple(p[0], p[1], 10));
    // 돌길, 버섯, 꽃, 사과 바구니
    [[560, 400, 30], [520, 430, 34], [470, 456, 38], [600, 384, 22]].forEach(p => s += `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="${p[2] * .32}" fill="#e6dccb" stroke="#c9bba6" stroke-width="2"/>`);
    const mush = (x, y, k) => `<path d="M${x - 5 * k},${y}h${10 * k}v${-12 * k}h${-10 * k}Z" fill="#fff4dc" stroke="#c9bba6" stroke-width="1.5"/><path d="M${x - 16 * k},${y - 10 * k}a${16 * k},${14 * k} 0 0 1 ${32 * k},0Z" fill="#e8456b" stroke="#a82a45" stroke-width="2"/><circle cx="${x - 6 * k}" cy="${y - 17 * k}" r="${3 * k}" fill="#fff"/><circle cx="${x + 6 * k}" cy="${y - 15 * k}" r="${2.4 * k}" fill="#fff"/>`;
    s += mush(40, 440, 1.3) + mush(68, 452, .8) + mush(690, 440, 1.1);
    [[20, 380], [250, 420], [420, 416], [650, 420], [300, 462], [160, 446]].forEach((p, i) => s += `<path d="M${p[0]},${p[1] + 14}V${p[1]}" stroke="#4f9a4f" stroke-width="2.5"/>` + D.flower(p[0], p[1], 6, ['#fff', '#ffd84d', '#ff8fb0'][i % 3], i % 3 == 1 ? '#ff8fb0' : '#ffd84d'));
    s += `<path d="M186,428h64l-8,34h-48Z" fill="#d9a05b" stroke="#a8743a" stroke-width="3" stroke-linejoin="round"/><path d="M190,428q28,-44 56,0" fill="none" stroke="#a8743a" stroke-width="4"/>` + D.apple(204, 424, 10) + D.apple(222, 420, 11) + D.apple(238, 425, 9);
    return s;
  }

  /* 라푼젤: 들판 위의 높은 탑과 라푼젤(들상추) 꽃밭 */
  function tower() {
    const sky = lg([[0, '#9fd8ff'], [.5, '#ffe9c4'], [1, '#ffd0a0']]);
    let s = sky.def + `<rect width="720" height="480" fill="${sky.id}"/>` + `<circle cx="600" cy="150" r="110" fill="#fff6c4" opacity=".5"/><circle cx="600" cy="150" r="52" fill="#fff0a8"/>`;
    const cloud = (x, y, k) => `<g fill="#fff" opacity=".9"><circle cx="${x}" cy="${y}" r="${18 * k}"/><circle cx="${x + 22 * k}" cy="${y - 8 * k}" r="${22 * k}"/><circle cx="${x + 48 * k}" cy="${y}" r="${17 * k}"/><rect x="${x}" y="${y}" width="${48 * k}" height="${17 * k}" rx="${8 * k}"/></g>`;
    s += cloud(300, 70, 1) + cloud(440, 120, .7) + cloud(250, 150, .55);
    s += `<path d="M330,90q8,-8 16,0q8,-8 16,0M400,60q6,-6 12,0q6,-6 12,0M500,84q5,-5 10,0q5,-5 10,0" fill="none" stroke="#5a6a8a" stroke-width="2.4" stroke-linecap="round"/>`;
    s += `<path d="M0,330Q160,250 330,320T720,290V480H0Z" fill="#a9dc8a"/><path d="M0,380Q220,320 420,372T720,350V480H0Z" fill="#8fd07a"/><path d="M0,430Q240,396 460,426T720,414V480H0Z" fill="#7cc468"/>`;
    // 탑
    const st = lg([[0, '#d9cfc4'], [.5, '#f0e8de'], [1, '#c9bdb0']], false);
    s += st.def + `<path d="M82,170H178L188,440H72Z" fill="${st.id}" stroke="#9a8c7e" stroke-width="3"/>`;
    const r = rng(11);
    for (let i = 0; i < 26; i++) { const y = 186 + Math.floor(i / 2) * 19, x = 84 + r() * 70; s += `<rect x="${x.toFixed(0)}" y="${y}" width="${(16 + r() * 10).toFixed(0)}" height="9" rx="4" fill="#b8ab9c" opacity=".55"/>`; }
    s += `<path d="M62,96H198V172Q130,186 62,172Z" fill="${st.id}" stroke="#9a8c7e" stroke-width="3"/><path d="M62,160Q130,176 198,160" fill="none" stroke="#9a8c7e" stroke-width="2"/>` +
      `<path d="M46,100L130,6L214,100Z" fill="#d9634a" stroke="#a8402e" stroke-width="3" stroke-linejoin="round"/><path d="M74,70Q130,84 186,70M98,42Q130,52 162,42" fill="none" stroke="#a8402e" stroke-width="2" opacity=".6"/>` +
      `<path d="M130,6V-12" stroke="#ffd84d" stroke-width="3"/>` + D.star(130, 2, 8, '#ffd84d', '#c8921d') +
      `<path d="M110,160V126a20,22 0 0 1 40,0V160Z" fill="#5a4a6a" stroke="#9a8c7e" stroke-width="4"/><path d="M110,160V126a20,22 0 0 1 40,0V160Z" fill="#ffe9a8" opacity=".5"/>` +
      `<path d="M104,160V118h-10v42ZM156,160V118h10v42Z" fill="#b9805a" stroke="#7a4a30" stroke-width="2"/><rect x="104" y="158" width="52" height="8" rx="3" fill="#9a8c7e"/>` + D.flower(116, 156, 5, '#ff8fb0') + D.flower(130, 155, 5, '#fff') + D.flower(144, 156, 5, '#8f9cf5');
    // 담쟁이
    s += `<path d="M176,440C150,400 186,360 160,320C140,290 176,250 164,200" fill="none" stroke="#4f9a4f" stroke-width="4" stroke-linecap="round"/>`;
    [[170, 420, 20], [158, 392, 200], [176, 366, 0], [160, 336, 190], [154, 304, 210], [168, 274, 10], [162, 240, 190], [168, 214, 0]].forEach(p => s += D.leaf(p[0], p[1], 8, p[2], '#6dbf73'));
    // 울타리와 라푼젤 꽃밭
    for (let x = 250; x < 720; x += 34) s += `<path d="M${x},400V352l8,-10l8,10V400Z" fill="#f4e4c8" stroke="#b9805a" stroke-width="2"/>`;
    s += `<path d="M244,366H720M244,386H720" stroke="#b9805a" stroke-width="4"/>`;
    for (let i = 0; i < 12; i++) { const x = 262 + i * 40, y = 440 + (i % 2) * 14; s += D.leaf(x, y + 6, 10, -130, '#5fae62') + D.leaf(x, y + 6, 10, -50, '#74c274') + `<path d="M${x},${y + 6}V${y - 16}" stroke="#4f9a4f" stroke-width="2.4"/>` + D.bell(x, y - 18, 7, i % 3 ? '#8f9cf5' : '#b79cff') + D.bell(x - 6, y - 6, 5, '#a8b2ff'); }
    return s;
  }

  const SCENES = { palace, forest, tower };
  function draw(name, attrs = '') { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" preserveAspectRatio="xMidYMid slice" ${attrs}>${SCENES[name]()}</svg>`; }
  const api = { draw, SCENES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Scenes = api;
})(typeof window !== 'undefined' ? window : globalThis);
