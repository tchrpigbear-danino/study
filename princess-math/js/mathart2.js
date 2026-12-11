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
  Object.assign(M, X);
})(typeof window !== 'undefined' ? window : globalThis);
