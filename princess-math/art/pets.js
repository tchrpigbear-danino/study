/* 펫 그림 — 직접 디자인한 동물·꼬마 몬스터와 꾸미기 소품 (다른 파일 없이 혼자 쓸 수 있다)
   Pets.draw(kind, { color, sub, acc: ['bow', 'crown', …], accColor }, size) → SVG 글
   좌표: viewBox 0 0 200 200, 땅은 y≈184 */
(function (root) {
  const f1 = v => Math.round(v * 10) / 10;
  const hex = c => c.replace('#', '').match(/../g).map(h => parseInt(h, 16));
  const shade = (c, k) => '#' + hex(c).map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)).map(v => v.toString(16).padStart(2, '0')).join('');
  const S = (c, w = 2.6) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const ln = (c, w) => `fill="none" ${S(c, w)}`;
  const INK = '#3a2a3a', BLUSH = '#ff9eb5';

  /* ---------- 얼굴 ---------- */
  const eye = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${f1(7.6 * s)}" ry="${f1(9.6 * s)}" fill="${INK}"/><circle cx="${f1(x + 2.6 * s)}" cy="${f1(y - 3.6 * s)}" r="${f1(3.1 * s)}" fill="#fff"/><circle cx="${f1(x - 2.4 * s)}" cy="${f1(y + 3.8 * s)}" r="${f1(1.4 * s)}" fill="#fff"/>`;
  const MOUTH = {
    w: (x, y) => `<path d="M${x - 7},${y}q3.5,4.5 7,0q3.5,4.5 7,0" ${ln(INK, 2.2)}/>`,
    smile: (x, y) => `<path d="M${x - 6},${y}q6,6 12,0" ${ln(INK, 2.2)}/>`,
    open: (x, y) => `<path d="M${x - 6},${y - 1}q6,0 12,0q-1,9 -6,9q-5,0 -6,-9Z" fill="#c2405f" ${S(INK, 1.8)}/><path d="M${x - 3},${y + 5}q3,-2.4 6,0" fill="#ff8fa6"/>`,
    fang: (x, y) => `<path d="M${x - 7},${y}q7,6 14,0" ${ln(INK, 2.2)}/><path d="M${x + 2},${y + 2.4}l1.6,4l1.6,-4.6" fill="#fff" ${S(INK, 1.2)}/>`,
  };
  // o: { dx: 눈 사이 반, s: 눈 크기, mouth, my: 입 높이, blush }
  const face = (x, y, o = {}) => {
    const dx = o.dx || 20, s = o.s || 1, my = o.my || 18;
    return (o.blush === false ? '' : `<ellipse cx="${x - dx - 10}" cy="${y + 14}" rx="8.5" ry="5" fill="${BLUSH}" opacity=".6"/><ellipse cx="${x + dx + 10}" cy="${y + 14}" rx="8.5" ry="5" fill="${BLUSH}" opacity=".6"/>`) +
      eye(x - dx, y, s) + eye(x + dx, y, s) + (o.mouth === 'none' ? '' : MOUTH[o.mouth || 'w'](x, y + my));
  };
  // 기본 몸: 앉아 있는 작은 몸과 두 발
  const sitBody = (c, belly) => {
    const dk = shade(c, -0.34);
    return `<ellipse cx="100" cy="148" rx="36" ry="31" fill="${c}" ${S(dk)}/>` + (belly ? `<ellipse cx="100" cy="154" rx="21" ry="18" fill="${belly}"/>` : '') +
      `<ellipse cx="80" cy="177" rx="14" ry="8.5" fill="${c}" ${S(dk)}/><ellipse cx="120" cy="177" rx="14" ry="8.5" fill="${c}" ${S(dk)}/>`;
  };
  const head = (c, r = 48, y = 88) => `<circle cx="100" cy="${y}" r="${r}" fill="${c}" ${S(shade(c, -0.34))}/>`;
  const tri = (pts, c, dk) => `<path d="M${pts.map(p => p.join(',')).join('L')}Z" fill="${c}" ${S(dk, 2.6)}/>`;
  const STD = { top: [100, 42], hw: 1, bow: [64, 52], neck: [127, 62], eyes: [100, 88, 20], hc: [100, 88, 48] };
  const A = o => Object.assign({}, STD, o);

  /* ---------- 펫 14종 ---------- */
  const KINDS = {
    puppy: {
      name: '강아지', group: 'animal', color: '#f6d7a7', sub: '#b98552', colors: ['#f6d7a7', '#ffffff', '#c9a27e', '#fbe7ef'],
      draw(c, sub) {
        const dk = shade(c, -0.34), sd = shade(sub, -0.3);
        return `<path d="M132,156q26,-2 24,-30" ${ln(dk, 13)}/><path d="M132,156q26,-2 24,-30" ${ln(c, 8)}/>` + sitBody(c, shade(c, 0.55)) +
          `<ellipse cx="56" cy="96" rx="15" ry="31" fill="${sub}" ${S(sd)} transform="rotate(20 56 96)"/><ellipse cx="144" cy="96" rx="15" ry="31" fill="${sub}" ${S(sd)} transform="rotate(-20 144 96)"/>` +
          head(c) + `<ellipse cx="122" cy="72" rx="13" ry="11" fill="${sub}" opacity=".55"/><ellipse cx="100" cy="108" rx="21" ry="15" fill="${shade(c, 0.6)}"/><ellipse cx="100" cy="100" rx="6.5" ry="4.8" fill="${INK}"/>` +
          face(100, 86, { mouth: 'w', my: 22 });
      },
      at: A({ bow: [70, 50] }),
    },
    kitty: {
      name: '고양이', group: 'animal', color: '#c9c3d6', sub: '#ffb3c6', colors: ['#c9c3d6', '#ffb35c', '#ffffff', '#5b5266'],
      draw(c, sub) {
        const dk = shade(c, -0.34);
        return `<path d="M130,162q32,4 28,-26q-2,-14 -13,-11" ${ln(dk, 13)}/><path d="M130,162q32,4 28,-26q-2,-14 -13,-11" ${ln(c, 8)}/>` + sitBody(c, shade(c, 0.5)) +
          tri([[56, 70], [60, 28], [90, 48]], c, dk) + tri([[144, 70], [140, 28], [110, 48]], c, dk) +
          `<path d="M63,60L65,40L80,50Z" fill="${sub}"/><path d="M137,60L135,40L120,50Z" fill="${sub}"/>` + head(c) +
          `<path d="M96,101h8l-4,4.4Z" fill="#ff7f9e" ${S('#d95c7c', 1.4)}/>` + face(100, 88, { mouth: 'w', my: 20 }) +
          `<path d="M50,100h-18M51,108l-17,4M150,100h18M149,108l17,4" ${ln(dk, 2)}/>`;
      },
      at: A({ bow: [72, 44] }),
    },
    bunny: {
      name: '토끼', group: 'animal', color: '#ffffff', sub: '#ffb3c6', colors: ['#ffffff', '#f3d9c2', '#e6dcf7', '#c8b6a6'],
      draw(c, sub) {
        const dk = shade(c, -0.3) === '#b3b3b3' ? '#c9b6c4' : shade(c, -0.3);
        return `<circle cx="136" cy="164" r="11" fill="#fff" ${S(dk)}/>` + sitBody(c) +
          `<ellipse cx="78" cy="34" rx="13" ry="33" fill="${c}" ${S(dk)} transform="rotate(-10 78 34)"/><ellipse cx="122" cy="34" rx="13" ry="33" fill="${c}" ${S(dk)} transform="rotate(10 122 34)"/>` +
          `<ellipse cx="78" cy="36" rx="6" ry="24" fill="${sub}" transform="rotate(-10 78 36)"/><ellipse cx="122" cy="36" rx="6" ry="24" fill="${sub}" transform="rotate(10 122 36)"/>` +
          `<circle cx="100" cy="90" r="46" fill="${c}" ${S(dk)}/>` + `<path d="M97,104h6l-3,3.4Z" fill="#ff7f9e"/>` + face(100, 90, { mouth: 'w', my: 20 });
      },
      at: A({ top: [100, 50], hw: .8, bow: [114, 56], eyes: [100, 90, 20], hc: [100, 90, 46] }),
    },
    bear: {
      name: '아기 곰', group: 'animal', color: '#c99a6e', sub: '#ffe2c4', colors: ['#c99a6e', '#fff1dd', '#8a6750', '#ffc6d9'],
      draw(c, sub) {
        const dk = shade(c, -0.34);
        return sitBody(c, sub) + `<circle cx="62" cy="50" r="16" fill="${c}" ${S(dk)}/><circle cx="138" cy="50" r="16" fill="${c}" ${S(dk)}/><circle cx="62" cy="50" r="8" fill="${sub}"/><circle cx="138" cy="50" r="8" fill="${sub}"/>` +
          head(c) + `<ellipse cx="100" cy="108" rx="19" ry="14" fill="${sub}"/><ellipse cx="100" cy="101" rx="6.5" ry="4.8" fill="${INK}"/>` + face(100, 86, { mouth: 'w', my: 22 });
      },
      at: A({ bow: [140, 40] }),
    },
    fox: {
      name: '아기 여우', group: 'animal', color: '#ffa94d', sub: '#ffffff', colors: ['#ffa94d', '#f5f0e6', '#ff8fb0', '#a7d8ff'],
      draw(c, sub) {
        const dk = shade(c, -0.34);
        return `<path d="M126,166C170,170 178,120 150,104C152,130 140,146 120,150Z" fill="${c}" ${S(dk)}/><path d="M154,108C168,120 166,140 156,152C152,138 152,122 148,108Z" fill="${sub}"/>` + sitBody(c, sub) +
          tri([[56, 74], [56, 26], [92, 48]], c, dk) + tri([[144, 74], [144, 26], [108, 48]], c, dk) + `<path d="M62,62L62,38L82,50Z" fill="${INK}" opacity=".75"/><path d="M138,62L138,38L118,50Z" fill="${INK}" opacity=".75"/>` +
          head(c) + `<path d="M54,98Q78,92 100,112Q122,92 146,98Q140,134 100,136Q60,134 54,98Z" fill="${sub}"/><ellipse cx="100" cy="106" rx="6" ry="4.4" fill="${INK}"/>` + face(100, 88, { mouth: 'smile', my: 24 });
      },
      at: A({ bow: [72, 44] }),
    },
    lamb: {
      name: '아기 양', group: 'animal', color: '#fff8ec', sub: '#ffe0cc', colors: ['#fff8ec', '#ffe3ef', '#e8e2ff', '#e2f3ff'],
      draw(c, sub) {
        const dk = '#d8c6b4', puff = (cx, cy, R, n, r) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [f1(cx + R * Math.cos(a)), f1(cy + R * Math.sin(a)), r]; });
        const cloud = list => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${dk}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 2.6}" fill="${c}"/>`).join('');
        return cloud([...puff(100, 148, 26, 10, 14), [100, 148, 30]]) + `<ellipse cx="82" cy="178" rx="11" ry="8" fill="${sub}" ${S(shade(sub, -0.3))}/><ellipse cx="118" cy="178" rx="11" ry="8" fill="${sub}" ${S(shade(sub, -0.3))}/>` +
          `<ellipse cx="50" cy="96" rx="17" ry="9" fill="${sub}" ${S(shade(sub, -0.3))} transform="rotate(18 50 96)"/><ellipse cx="150" cy="96" rx="17" ry="9" fill="${sub}" ${S(shade(sub, -0.3))} transform="rotate(-18 150 96)"/>` +
          cloud([...puff(100, 82, 38, 13, 15), [100, 84, 44]]) + `<ellipse cx="100" cy="102" rx="33" ry="28" fill="${sub}" ${S(shade(sub, -0.25), 2)}/>` + face(100, 98, { dx: 15, s: .9, mouth: 'smile', my: 16 });
      },
      at: A({ top: [100, 36], bow: [66, 56], neck: [130, 58], eyes: [100, 98, 15], hc: [100, 84, 52] }),
    },
    unicorn: {
      name: '아기 유니콘', group: 'animal', color: '#fff7fb', sub: '#c7a6ff', colors: ['#fff7fb', '#ffe3ef', '#e2f3ff', '#fff3c4'],
      draw(c, sub) {
        const dk = '#d9bfd0', s2 = shade(sub, 0.35);
        return `<path d="M130,156q34,6 30,-30q-14,10 -16,22" fill="${sub}" ${S(shade(sub, -0.3))}/>` + sitBody(c) +
          tri([[66, 64], [64, 36], [86, 48]], c, dk) + tri([[134, 64], [136, 36], [114, 48]], c, dk) + head(c) +
          `<path d="M100,4L91,44H109Z" fill="#ffe27a" ${S('#d9a520', 2.2)}/><path d="M94,32L106,26M93,40L107,34M96,22L104,18" ${ln('#d9a520', 2)}/>` +
          `<path d="M108,42C128,34 152,48 150,72C142,62 134,60 128,62C134,72 132,84 124,90C120,76 114,64 104,58C98,64 86,64 80,58C86,46 96,42 108,42Z" fill="${sub}" ${S(shade(sub, -0.3), 2.2)}/>` +
          `<path d="M112,50C126,48 138,56 142,66" ${ln(s2, 4)}/>` + face(100, 90, { mouth: 'smile', my: 20 });
      },
      at: A({ top: [100, 46], hw: .8, bow: [72, 52] }),
    },
    slime: {
      name: '말랑 슬라임', group: 'monster', color: '#8fe3c8', sub: '#6cc96a', colors: ['#8fe3c8', '#ffb3c6', '#a7c8ff', '#ffe27a'],
      draw(c, sub) {
        const dk = shade(c, -0.34);
        return `<ellipse cx="100" cy="182" rx="58" ry="7" fill="${dk}" opacity=".25"/>` +
          `<path d="M100,62C70,62 40,108 40,160C40,184 160,184 160,160C160,108 130,62 100,62Z" fill="${c}" ${S(dk)}/>` +
          `<ellipse cx="72" cy="100" rx="11" ry="17" fill="#fff" opacity=".6" transform="rotate(24 72 100)"/><circle cx="66" cy="124" r="4" fill="#fff" opacity=".6"/>` +
          `<path d="M100,62q-2,-14 4,-22" ${ln(shade(sub, -0.3), 4)}/><path d="M104,42C110,30 126,30 128,36C120,44 110,46 104,42Z" fill="${sub}" ${S(shade(sub, -0.3), 2)}/><path d="M102,46C96,36 82,36 80,42C86,48 96,50 102,46Z" fill="${sub}" ${S(shade(sub, -0.3), 2)}/>` +
          face(100, 124, { mouth: 'open', my: 18 });
      },
      at: A({ top: [100, 64], hw: .8, bow: [130, 82], neck: [158, 104], eyes: [100, 124, 20], hc: [100, 118, 56] }),
    },
    dragon: {
      name: '아기 용', group: 'monster', color: '#9fd98a', sub: '#fff1b8', colors: ['#9fd98a', '#c7a6ff', '#ff9e9e', '#8ec8ff'],
      draw(c, sub) {
        const dk = shade(c, -0.34), w = shade(c, 0.35);
        const wing = s => `<path d="M${100 + s * 28},${136}C${100 + s * 56},${106} ${100 + s * 78},${108} ${100 + s * 76},${126}C${100 + s * 66},${122} ${100 + s * 64},${134} ${100 + s * 56},${132}C${100 + s * 52},${142} ${100 + s * 42},${146} ${100 + s * 32},${150}Z" fill="${w}" ${S(dk)}/>`;
        return wing(-1) + wing(1) + `<path d="M128,162C150,170 166,160 168,146" ${ln(dk, 13)}/><path d="M128,162C150,170 166,160 168,146" ${ln(c, 8)}/><path d="M160,146L176,132L174,154Z" fill="${c}" ${S(dk, 2.2)}/>` +
          sitBody(c, sub) + `<path d="M88,140h24M86,150h28M90,160h20" ${ln(shade(sub, -0.18), 2)}/>` +
          tri([[72, 50], [64, 22], [88, 44]], '#fff1d6', '#c9a96e') + tri([[128, 50], [136, 22], [112, 44]], '#fff1d6', '#c9a96e') +
          `<path d="M54,80L36,70L48,92Z" fill="${w}" ${S(dk, 2.2)}/><path d="M146,80L164,70L152,92Z" fill="${w}" ${S(dk, 2.2)}/>` + head(c) +
          `<circle cx="94" cy="104" r="1.8" fill="${dk}"/><circle cx="106" cy="104" r="1.8" fill="${dk}"/>` + face(100, 86, { mouth: 'fang', my: 24 });
      },
      at: A({ bow: [140, 52] }),
    },
    ghost: {
      name: '꼬마 유령', group: 'monster', color: '#f4f1ff', sub: '#c7b8ff', colors: ['#f4f1ff', '#e2f3ff', '#ffe3ef', '#fff7cc'],
      draw(c, sub) {
        const dk = shade(sub, -0.2);
        return `<ellipse cx="100" cy="184" rx="40" ry="6" fill="${sub}" opacity=".35"/>` +
          `<path d="M52,98A48,48 0 0 1 148,98V156q-8,15 -16,0q-8,15 -16,0q-8,15 -16,0q-8,15 -16,0q-8,15 -16,0q-8,15 -16,0Z" fill="${c}" ${S(dk)}/>` +
          `<path d="M54,118q-16,2 -18,-12q12,-4 18,2" fill="${c}" ${S(dk)}/><path d="M146,118q16,2 18,-12q-12,-4 -18,2" fill="${c}" ${S(dk)}/>` +
          `<ellipse cx="76" cy="72" rx="8" ry="12" fill="#fff" opacity=".8" transform="rotate(30 76 72)"/>` + face(100, 98, { mouth: 'open', my: 18 });
      },
      at: A({ top: [100, 52], bow: [130, 64], neck: [134, 86], eyes: [100, 98, 20], hc: [100, 98, 48] }),
    },
    fluffy: {
      name: '털뭉치 몬스터', group: 'monster', color: '#b79cff', sub: '#ffe27a', colors: ['#b79cff', '#ff9ec4', '#7fd4c9', '#ffb35c'],
      draw(c, sub) {
        const dk = shade(c, -0.34), n = 30, pts = Array.from({ length: n * 2 }, (_, i) => { const a = i / (n * 2) * Math.PI * 2, r = i % 2 ? 50 : 58; return `${f1(100 + r * Math.cos(a))},${f1(112 + r * 0.94 * Math.sin(a))}`; });
        return `<ellipse cx="80" cy="176" rx="13" ry="9" fill="${dk}"/><ellipse cx="120" cy="176" rx="13" ry="9" fill="${dk}"/>` +
          tri([[70, 66], [62, 34], [84, 58]], sub, shade(sub, -0.35)) + tri([[130, 66], [138, 34], [116, 58]], sub, shade(sub, -0.35)) +
          `<polygon points="${pts.join(' ')}" fill="${c}" ${S(dk)}/><ellipse cx="100" cy="116" rx="40" ry="36" fill="${shade(c, 0.22)}"/>` +
          face(100, 108, { dx: 18, s: 1.15, mouth: 'open', my: 22 });
      },
      at: A({ top: [100, 58], hw: .9, bow: [136, 62], neck: [150, 96], eyes: [100, 108, 18], hc: [100, 112, 56] }),
    },
    cloud: {
      name: '구름 몬스터', group: 'monster', color: '#eef6ff', sub: '#8ec8ff', colors: ['#eef6ff', '#ffe3ef', '#fff3c4', '#e8e2ff'],
      draw(c, sub) {
        const dk = shade(sub, -0.15), cs = [[66, 112, 32], [100, 90, 40], [134, 112, 32], [100, 128, 34], [80, 132, 24], [120, 132, 24]];
        const drop = (x, y) => `<path d="M${x},${y}q7,10 0,14q-7,-4 0,-14Z" fill="${sub}" ${S(dk, 1.6)}/>`;
        return drop(76, 166) + drop(100, 172) + drop(124, 166) +
          cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 1.4}" fill="${dk}"/>`).join('') + cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 1.4}" fill="${c}"/>`).join('') +
          `<ellipse cx="82" cy="78" rx="12" ry="7" fill="#fff" opacity=".9"/>` + face(100, 106, { mouth: 'smile', my: 18 });
      },
      at: A({ top: [100, 52], hw: .9, bow: [132, 76], neck: [150, 90], eyes: [100, 106, 20], hc: [100, 100, 46] }),
    },
    mushroom: {
      name: '버섯 몬스터', group: 'monster', color: '#ff8fa3', sub: '#fff4e2', colors: ['#ff8fa3', '#a7c8ff', '#c7a6ff', '#ffc25c'],
      draw(c, sub) {
        const dk = shade(c, -0.34), sd = shade(sub, -0.22);
        return `<ellipse cx="82" cy="178" rx="13" ry="8" fill="${sub}" ${S(sd)}/><ellipse cx="118" cy="178" rx="13" ry="8" fill="${sub}" ${S(sd)}/>` +
          `<rect x="64" y="86" width="72" height="90" rx="32" fill="${sub}" ${S(sd)}/>` +
          `<path d="M34,100C34,52 68,30 100,30C132,30 166,52 166,100C150,110 50,110 34,100Z" fill="${c}" ${S(dk)}/>` +
          `<circle cx="72" cy="66" r="10" fill="#fff"/><circle cx="112" cy="52" r="8" fill="#fff"/><circle cx="140" cy="80" r="9" fill="#fff"/><circle cx="98" cy="84" r="6" fill="#fff"/><circle cx="52" cy="90" r="5" fill="#fff"/>` +
          face(100, 130, { dx: 16, s: .9, mouth: 'w', my: 16 });
      },
      at: A({ top: [100, 32], hw: .9, bow: [140, 58], neck: [160, 46], eyes: [100, 130, 16], hc: [100, 78, 60] }),
    },
    octo: {
      name: '꼬마 문어', group: 'monster', color: '#ffa3b8', sub: '#ffe0e8', colors: ['#ffa3b8', '#b79cff', '#7fd4c9', '#ffb35c'],
      draw(c, sub) {
        const dk = shade(c, -0.34);
        const leg = (x, d) => `<path d="M${x},132q${d * 6},30 ${d * 22},${36}q${d * 10},2 ${d * 8},-8" ${ln(dk, 17)}/><path d="M${x},132q${d * 6},30 ${d * 22},${36}q${d * 10},2 ${d * 8},-8" ${ln(c, 12)}/>`;
        return leg(62, -1) + leg(84, -0.5) + leg(116, 0.5) + leg(138, 1) + `<path d="M100,134v40q0,8 8,6" ${ln(dk, 17)}/><path d="M100,134v40q0,8 8,6" ${ln(c, 12)}/>` +
          `<ellipse cx="100" cy="88" rx="56" ry="52" fill="${c}" ${S(dk)}/><ellipse cx="100" cy="122" rx="40" ry="16" fill="${c}"/>` +
          `<ellipse cx="74" cy="58" rx="10" ry="14" fill="#fff" opacity=".55" transform="rotate(30 74 58)"/><circle cx="132" cy="60" r="5" fill="${sub}"/><circle cx="144" cy="76" r="3.6" fill="${sub}"/>` +
          face(100, 96, { mouth: 'smile', my: 18 });
      },
      at: A({ top: [100, 38], bow: [140, 50], neck: [138, 74], eyes: [100, 96, 20], hc: [100, 88, 54] }),
    },
  };

  /* ---------- 꾸미기 소품 ---------- */
  const flower = (x, y, r, c) => [0, 72, 144, 216, 288].map(d => { const a = d * Math.PI / 180; return `<circle cx="${f1(x + r * Math.cos(a))}" cy="${f1(y + r * Math.sin(a))}" r="${f1(r * .78)}" fill="${c}" ${S(shade(c, -0.28), 1.2)}/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="${f1(r * .62)}" fill="#ffe27a"/>`;
  const sparkle = (x, y, r, c) => `<path d="M${x},${y - r}Q${x},${y} ${x + r},${y}Q${x},${y} ${x},${y + r}Q${x},${y} ${x - r},${y}Q${x},${y} ${x},${y - r}Z" fill="${c}"/>`;
  const star = (x, y, R, c) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * .45 : R; d += (i ? 'L' : 'M') + f1(x + r * Math.cos(a)) + ',' + f1(y + r * Math.sin(a)); } return `<path d="${d}Z" fill="${c}" ${S(shade(c, -0.3), 1.4)}/>`; };
  const ACC = {
    bow: { name: '리본', color: '#ff6f91', front: (a, c) => { const [x, y] = a.bow, dk = shade(c, -0.3); return `<path d="M${x},${y}C${x - 22},${y - 16} ${x - 24},${y + 14} ${x},${y}Z" fill="${c}" ${S(dk, 2)}/><path d="M${x},${y}C${x + 22},${y - 16} ${x + 24},${y + 14} ${x},${y}Z" fill="${c}" ${S(dk, 2)}/><circle cx="${x}" cy="${y}" r="5.5" fill="${shade(c, 0.25)}" ${S(dk, 2)}/>`; } },
    crown: { name: '왕관', color: '#ffd84d', front: (a, c) => { const [x, y] = a.top, k = a.hw, w = 24 * k, h = 26 * k, dk = shade(c, -0.35); return `<path d="M${f1(x - w)},${y}L${f1(x - w)},${f1(y - h * .8)}L${f1(x - w / 2)},${f1(y - h * .45)}L${x},${f1(y - h)}L${f1(x + w / 2)},${f1(y - h * .45)}L${f1(x + w)},${f1(y - h * .8)}L${f1(x + w)},${y}Z" fill="${c}" ${S(dk, 2.2)}/><circle cx="${x}" cy="${f1(y - h * .35)}" r="${f1(4.6 * k)}" fill="#ff6f91" ${S(dk, 1.4)}/><circle cx="${f1(x - w * .62)}" cy="${f1(y - h * .28)}" r="${f1(3 * k)}" fill="#7fb8ff"/><circle cx="${f1(x + w * .62)}" cy="${f1(y - h * .28)}" r="${f1(3 * k)}" fill="#7fb8ff"/>`; } },
    flowers: { name: '꽃 화관', color: '#ff9ec4', front: (a, c) => { const [x, y, r] = a.hc, cs = [c, '#fff', '#ffd84d', c, '#b79cff', c, '#fff']; return [-62, -42, -21, 0, 21, 42, 62].map((d, i) => { const t = (d - 90) * Math.PI / 180; return flower(f1(x + r * .92 * Math.cos(t)), f1(y + r * .92 * Math.sin(t)), 6.4, cs[i]); }).join(''); } },
    party: { name: '고깔모자', color: '#7fb8ff', front: (a, c) => { const [x, y] = a.top, k = a.hw, dk = shade(c, -0.32); return `<path d="M${f1(x - 18 * k)},${y + 2}L${x},${f1(y - 46 * k)}L${f1(x + 18 * k)},${y + 2}Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 11 * k)},${f1(y - 14 * k)}L${f1(x + 13 * k)},${f1(y - 8 * k)}M${f1(x - 6 * k)},${f1(y - 30 * k)}L${f1(x + 8 * k)},${f1(y - 26 * k)}" ${ln('#fff', 4)}/><circle cx="${x}" cy="${f1(y - 48 * k)}" r="${f1(7 * k)}" fill="#ffd84d" ${S('#d9a520', 1.6)}/>`; } },
    witch: { name: '마법사 모자', color: '#9a7be0', front: (a, c) => { const [x, y] = a.top, k = a.hw, dk = shade(c, -0.35); return `<ellipse cx="${x}" cy="${y}" rx="${f1(36 * k)}" ry="${f1(9 * k)}" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 20 * k)},${y - 2}C${f1(x - 14 * k)},${f1(y - 30 * k)} ${f1(x + 4 * k)},${f1(y - 50 * k)} ${f1(x + 26 * k)},${f1(y - 54 * k)}C${f1(x + 14 * k)},${f1(y - 40 * k)} ${f1(x + 18 * k)},${f1(y - 20 * k)} ${f1(x + 20 * k)},${y - 2}Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 19 * k)},${f1(y - 6 * k)}Q${x},${f1(y - 1 * k)} ${f1(x + 20 * k)},${f1(y - 6 * k)}" ${ln('#ffd84d', 5 * k)}/>` + star(f1(x + 2 * k), f1(y - 24 * k), 7 * k, '#ffd84d'); } },
    scarf: { name: '목도리', color: '#ff6f61', front: (a, c) => { const [y, w] = a.neck, dk = shade(c, -0.3), x = 100; return `<path d="M${x - w / 2},${y - 6}Q${x},${y + 6} ${x + w / 2},${y - 6}L${x + w / 2},${y + 6}Q${x},${y + 18} ${x - w / 2},${y + 6}Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${x + w / 4},${y + 6}l2,26h14l-4,-28Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${x - w / 3},${y + 2}v8M${x - w / 6},${y + 5}v8M${x},${y + 6}v8" ${ln('#fff', 3)}/>`; } },
    necklace: { name: '별 목걸이', color: '#ffd84d', front: (a, c) => { const [y, w] = a.neck, x = 100; return `<path d="M${x - w / 2 + 6},${y - 2}Q${x},${y + 14} ${x + w / 2 - 6},${y - 2}" ${ln('#d9a520', 2)}/>` + star(x, y + 14, 9, c); } },
    glasses: { name: '동그란 안경', color: '#e8456b', front: (a, c) => { const [x, y, d] = a.eyes; return `<circle cx="${x - d}" cy="${y}" r="15" fill="#fff" fill-opacity=".25" ${S(c, 3.2)}/><circle cx="${x + d}" cy="${y}" r="15" fill="#fff" fill-opacity=".25" ${S(c, 3.2)}/><path d="M${x - d + 15},${y - 2}q${d - 15},-6 ${2 * d - 30},0" ${ln(c, 3.2)}/>`; } },
    wings: { name: '요정 날개', color: '#8fd0ff', back: (a, c) => { const dk = shade(c, -0.3), w = s => `<path d="M100,130C${100 + s * 40},${84} ${100 + s * 84},${92} ${100 + s * 72},${124}C${100 + s * 66},${140} ${100 + s * 36},${142} 100,132Z" fill="${c}" fill-opacity=".85" ${S(dk, 2.2)}/><path d="M100,136C${100 + s * 30},${150} ${100 + s * 62},${166} ${100 + s * 50},${178}C${100 + s * 34},${180} ${100 + s * 14},${160} 100,138Z" fill="${shade(c, 0.4)}" fill-opacity=".9" ${S(dk, 2.2)}/>`; return w(-1) + w(1); } },
    // ---- 더한 소품 ----
    beret: { name: '베레모', color: '#e8456b', front: (a, c) => { const [x, y] = a.top, k = a.hw, dk = shade(c, -0.3); return `<ellipse cx="${f1(x - 4 * k)}" cy="${f1(y - 4 * k)}" rx="${f1(30 * k)}" ry="${f1(11 * k)}" fill="${c}" ${S(dk, 2.2)} transform="rotate(-12 ${x} ${y})"/><path d="M${f1(x - 6 * k)},${f1(y - 14 * k)}q2,-8 6,-8" ${ln(dk, 3.4)}/>`; } },
    tophat: { name: '꼬마 신사 모자', color: '#4a3f5c', front: (a, c) => { const [x, y] = a.top, k = a.hw, dk = shade(c, -0.35); return `<g transform="rotate(-10 ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${f1(26 * k)}" ry="${f1(7 * k)}" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 16 * k)},${y}V${f1(y - 34 * k)}Q${x},${f1(y - 40 * k)} ${f1(x + 16 * k)},${f1(y - 34 * k)}V${y}Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 16 * k)},${f1(y - 8 * k)}H${f1(x + 16 * k)}V${f1(y - 14 * k)}H${f1(x - 16 * k)}Z" fill="#ff6f91"/></g>` + flower(f1(x + 12 * k), f1(y - 14 * k), 4 * k, '#fff'); } },
    straw: { name: '밀짚모자', color: '#f6d58e', front: (a, c) => { const [x, y] = a.top, k = a.hw, dk = shade(c, -0.35); return `<ellipse cx="${x}" cy="${f1(y - 2 * k)}" rx="${f1(44 * k)}" ry="${f1(11 * k)}" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 22 * k)},${f1(y - 4 * k)}Q${f1(x - 22 * k)},${f1(y - 30 * k)} ${x},${f1(y - 30 * k)}Q${f1(x + 22 * k)},${f1(y - 30 * k)} ${f1(x + 22 * k)},${f1(y - 4 * k)}Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 22 * k)},${f1(y - 10 * k)}Q${x},${f1(y - 4 * k)} ${f1(x + 22 * k)},${f1(y - 10 * k)}" ${ln('#7fb8ff', 5 * k)}/>` + flower(f1(x + 18 * k), f1(y - 12 * k), 5 * k, '#ff9ec4'); } },
    santa: { name: '산타 모자', color: '#e8384f', front: (a, c) => { const [x, y] = a.top, k = a.hw, dk = shade(c, -0.3); return `<path d="M${f1(x - 26 * k)},${f1(y + 2)}C${f1(x - 20 * k)},${f1(y - 38 * k)} ${f1(x + 14 * k)},${f1(y - 52 * k)} ${f1(x + 40 * k)},${f1(y - 28 * k)}C${f1(x + 24 * k)},${f1(y - 30 * k)} ${f1(x + 18 * k)},${f1(y - 14 * k)} ${f1(x + 26 * k)},${f1(y + 2)}Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 28 * k)},${f1(y + 4)}Q${x},${f1(y - 6 * k)} ${f1(x + 28 * k)},${f1(y + 4)}" ${ln('#e7e1ea', 12 * k)}/><path d="M${f1(x - 28 * k)},${f1(y + 4)}Q${x},${f1(y - 6 * k)} ${f1(x + 28 * k)},${f1(y + 4)}" ${ln('#fff', 9 * k)}/><circle cx="${f1(x + 41 * k)}" cy="${f1(y - 26 * k)}" r="${f1(8 * k)}" fill="#fff" ${S('#e7e1ea', 2)}/>`; } },
    halo: { name: '천사 고리', color: '#ffd84d', front: (a, c) => { const [x, y] = a.top, k = a.hw; return `<ellipse cx="${x}" cy="${f1(y - 18 * k)}" rx="${f1(24 * k)}" ry="${f1(7 * k)}" fill="none" stroke="${shade(c, -0.25)}" stroke-width="${f1(7 * k)}"/><ellipse cx="${x}" cy="${f1(y - 18 * k)}" rx="${f1(24 * k)}" ry="${f1(7 * k)}" fill="none" stroke="${c}" stroke-width="${f1(4.4 * k)}"/>` + sparkle(f1(x + 30 * k), f1(y - 30 * k), 5, '#fff7c4'); } },
    chef: { name: '요리사 모자', color: '#ffffff', front: (a, c) => { const [x, y] = a.top, k = a.hw, dk = '#d9cfe0'; return [[-14, -26, 13], [0, -34, 15], [14, -26, 13]].map(([dx, dy, r]) => `<circle cx="${f1(x + dx * k)}" cy="${f1(y + dy * k)}" r="${f1(r * k)}" fill="${c}" ${S(dk, 2.2)}/>`).join('') + `<path d="M${f1(x - 18 * k)},${f1(y - 22 * k)}H${f1(x + 18 * k)}L${f1(x + 16 * k)},${y}H${f1(x - 16 * k)}Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${f1(x - 6 * k)},${f1(y - 6 * k)}v-10M${f1(x + 6 * k)},${f1(y - 6 * k)}v-10" ${ln(dk, 2)}/>`; } },
    starclip: { name: '별 핀', color: '#ffd84d', front: (a, c) => { const [x, y] = a.bow; return star(x, y, 11, c) + star(x + 12, y + 8, 5.5, '#ff9ec4'); } },
    cherry: { name: '체리 핀', color: '#e8384f', front: (a, c) => { const [x, y] = a.bow; return `<path d="M${x - 6},${y + 6}Q${x - 4},${y - 10} ${x + 4},${y - 14}M${x + 8},${y + 4}Q${x + 6},${y - 8} ${x + 4},${y - 14}" ${ln('#4f9a4f', 2.4)}/><ellipse cx="${x + 9}" cy="${y - 14}" rx="7" ry="3.6" fill="#7ccf8a" transform="rotate(-24 ${x + 9} ${y - 14})"/><circle cx="${x - 6}" cy="${y + 8}" r="7" fill="${c}" ${S(shade(c, -0.3), 1.6)}/><circle cx="${x + 8}" cy="${y + 6}" r="7" fill="${c}" ${S(shade(c, -0.3), 1.6)}/><circle cx="${x - 8}" cy="${y + 5}" r="2" fill="#fff"/><circle cx="${x + 6}" cy="${y + 3}" r="2" fill="#fff"/>`; } },
    shades: { name: '하트 선글라스', color: '#ff6f91', front: (a, c) => { const [x, y, d] = a.eyes, h = cx => `<path d="M${cx},${y + 11}C${cx - 20},${y} ${cx - 15},${y - 16} ${cx},${y - 6}C${cx + 15},${y - 16} ${cx + 20},${y} ${cx},${y + 11}Z" fill="${c}" fill-opacity=".88" ${S(shade(c, -0.35), 2.4)}/><path d="M${cx - 8},${y - 6}q3,-3 6,-1" ${ln('#fff', 2.2)}/>`; return h(x - d) + h(x + d) + `<path d="M${x - d + 12},${y - 4}q${d - 12},-6 ${2 * d - 24},0" ${ln(shade(c, -0.35), 3)}/>`; } },
    cheek: { name: '볼 스티커', color: '#ff6f91', front: (a, c) => { const [x, y, d] = a.eyes, h = (cx, cy, s, col) => `<path d="M${cx},${cy + s * .9}C${cx - s * 1.7},${cy - s * .2} ${cx - s * .7},${cy - s * 1.3} ${cx},${cy - s * .35}C${cx + s * .7},${cy - s * 1.3} ${cx + s * 1.7},${cy - s * .2} ${cx},${cy + s * .9}Z" fill="${col}" ${S('#fff', 1.4)}/>`; return h(x - d - 12, y + 16, 5.5, c) + star(x + d + 12, y + 16, 6.5, '#ffd84d') + h(x - d - 4, y + 25, 3, '#b79cff'); } },
    bowtie: { name: '나비넥타이', color: '#7fb8ff', front: (a, c) => { const [y] = a.neck, x = 100, dk = shade(c, -0.3); return `<path d="M${x},${y + 4}L${x - 18},${y - 6}Q${x - 22},${y + 4} ${x - 18},${y + 14}Z" fill="${c}" ${S(dk, 2)}/><path d="M${x},${y + 4}L${x + 18},${y - 6}Q${x + 22},${y + 4} ${x + 18},${y + 14}Z" fill="${c}" ${S(dk, 2)}/><circle cx="${x}" cy="${y + 4}" r="5" fill="${shade(c, 0.25)}" ${S(dk, 2)}/><circle cx="${x - 11}" cy="${y + 4}" r="1.8" fill="#fff"/><circle cx="${x + 11}" cy="${y + 4}" r="1.8" fill="#fff"/>`; } },
    bell: { name: '방울 목걸이', color: '#ff6f91', front: (a, c) => { const [y, w] = a.neck, x = 100; return `<path d="M${x - w / 2},${y - 4}Q${x},${y + 8} ${x + w / 2},${y - 4}" ${ln(shade(c, -0.3), 8.4)}/><path d="M${x - w / 2},${y - 4}Q${x},${y + 8} ${x + w / 2},${y - 4}" ${ln(c, 6)}/><circle cx="${x}" cy="${y + 12}" r="7.6" fill="#ffd84d" ${S('#c8921d', 2)}/><path d="M${x - 7},${y + 12}h14M${x},${y + 13}v5" ${ln('#c8921d', 1.6)}/><circle cx="${x - 2.4}" cy="${y + 9}" r="1.8" fill="#fff"/>`; } },
    lei: { name: '꽃 목걸이', color: '#ff9ec4', front: (a, c) => { const [y, w] = a.neck, x = 100, cs = [c, '#ffd84d', '#fff', c, '#b79cff', '#fff', c]; return cs.map((col, i) => { const t = i / (cs.length - 1), px = x - w / 2 + 4 + (w - 8) * t, py = y - 2 + Math.sin(t * Math.PI) * 10; return flower(f1(px), f1(py), 5, col); }).join(''); } },
    angel: { name: '천사 날개', color: '#ffffff', back: (a, c) => { const dk = '#b9a8c8', w = s => `<path d="M100,126C${100 + s * 30},${86} ${100 + s * 70},${78} ${100 + s * 84},${96}C${100 + s * 78},${100} ${100 + s * 80},${108} ${100 + s * 74},${112}C${100 + s * 78},${118} ${100 + s * 72},${126} ${100 + s * 64},${128}C${100 + s * 64},${136} ${100 + s * 54},${142} ${100 + s * 44},${140}C${100 + s * 30},${148} 100,140 100,134Z" fill="${c}" ${S(dk, 2.2)}/><path d="M${100 + s * 40},${108}q${s * 14},-6 ${s * 30},-6M${100 + s * 38},${120}q${s * 12},-2 ${s * 24},0" ${ln(dk, 1.6)}/>`; return w(-1) + w(1); } },
    cape: { name: '영웅 망토', color: '#e8384f', back: (a, c) => { const [y, w] = a.neck, dk = shade(c, -0.3); return `<path d="M${100 - w / 2 + 4},${y - 2}C${100 - w / 2 - 14},${y + 30} ${54},${158} ${48},${182}Q100,194 152,182C${146},${158} ${100 + w / 2 + 14},${y + 30} ${100 + w / 2 - 4},${y - 2}Z" fill="${c}" ${S(dk, 2.4)}/>`; }, front: (a, c) => { const [y] = a.neck; return star(100, y + 4, 8, '#ffd84d', '#c8921d'); } },
    balloon: { name: '하트 풍선', color: '#ff6f91', back: (a, c) => { const dk = shade(c, -0.3); return `<path d="M132,156C150,120 146,80 164,52" ${ln('#b9a4c4', 1.8)}/><path d="M164,54C144,40 140,10 158,4Q166,2 168,12Q172,2 180,6C196,14 184,42 164,54Z" fill="${c}" ${S(dk, 2.2)}/><path d="M156,14q4,-6 8,-4" ${ln('#fff', 2.6)}/>`; } },
  };

  // cfg = { color, sub, acc: [이름…], accColor: { 이름: 색 } }
  function draw(kind, cfg = {}, size = 160, attrs = '') {
    const K = KINDS[kind], c = cfg.color || K.color, sub = cfg.sub || K.sub, acc = cfg.acc || [], col = n => (cfg.accColor && cfg.accColor[n]) || ACC[n].color;
    const back = acc.filter(n => ACC[n] && ACC[n].back).map(n => ACC[n].back(K.at, col(n))).join('');
    const front = acc.filter(n => ACC[n] && ACC[n].front).map(n => ACC[n].front(K.at, col(n))).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -14 200 214" width="${size}" height="${f1(size * 1.07)}" ${attrs}>${back}${K.draw(c, sub)}${front}</svg>`;
  }
  root.Pets = { KINDS, ACC, draw, shade };
})(typeof window !== 'undefined' ? window : globalThis);
