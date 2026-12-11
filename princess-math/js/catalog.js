/* 옷가게·미용실 물건 목록과, 공주의 차림(look)을 그림 엔진 설정으로 바꾸는 함수 */
(function (root) {
  const P = root.Presets4.PRINCESSES;
  const dressOf = (k, i) => P[k].outfits[i].dress;
  // slot: 몸의 어느 자리에 쓰는 물건인지. price 0 = 처음부터 있음. need = 그 단계(1~5)를 모두 끝내야 열림
  const ITEMS = [
    // 드레스
    { id: 'd_cin0', slot: 'dress', name: '재투성이 앞치마 옷', price: 0, dress: dressOf('cinderella', 0) },
    { id: 'd_snow0', slot: 'dress', name: '숲속 나들이 옷', price: 0, dress: dressOf('snowwhite', 0) },
    { id: 'd_rap0', slot: 'dress', name: '탑 속 평상복', price: 0, dress: dressOf('rapunzel', 0) },
    { id: 'd_sky', slot: 'dress', name: '하늘 하트 원피스', price: 80, dress: { type: 'aline', main: '#7fb8ff', sub: '#ffffff', accent: '#ff8fb0', motif: 'heart' } },
    { id: 'd_tutu', slot: 'dress', name: '분홍 발레복', price: 120, dress: { type: 'tutu', main: '#ff8fb0', sub: '#ffe1ec', accent: '#ffd84d' }, tights: '#ffffff' },
    { id: 'd_berry', slot: 'dress', name: '딸기 프릴 드레스', price: 140, dress: { type: 'frill', main: '#ff6f91', sub: '#ffe3ea', accent: '#ffffff', motif: 'heart', motifColor: '#ffffff' } },
    { id: 'd_hanbok', slot: 'dress', name: '꽃분홍 한복', price: 150, dress: { type: 'hanbok', main: '#e8456b', sub: '#fff3a8', accent: '#ffd84d', ribbon: '#4b7fd6' } },
    { id: 'd_cin2', slot: 'dress', name: '달빛 프릴 드레스', price: 160, dress: dressOf('cinderella', 2) },
    { id: 'd_snow2', slot: 'dress', name: '눈꽃 프릴 드레스', price: 180, dress: dressOf('snowwhite', 2) },
    { id: 'd_rap2', slot: 'dress', name: '햇살 무도회 드레스', price: 180, dress: dressOf('rapunzel', 2) },
    { id: 'd_cin1', slot: 'dress', name: '금빛 무도회 드레스', price: 200, dress: dressOf('cinderella', 1) },
    { id: 'd_snow1', slot: 'dress', name: '붉은 벨벳 드레스', price: 200, dress: dressOf('snowwhite', 1) },
    { id: 'd_rap1', slot: 'dress', name: '초록 들꽃 드레스', price: 200, dress: dressOf('rapunzel', 1) },
    { id: 'd_violet', slot: 'dress', name: '보라 별빛 드레스', price: 220, need: 5, dress: { type: 'ballgown', main: '#9a7be0', sub: '#f3ecff', accent: '#ffd84d', motif: 'star', motifColor: '#fff6c4', gloves: '#ffffff' } },
    // 신발
    { id: 's_brown', slot: 'shoes', name: '갈색 단화', price: 0, shoes: { type: 'flat', color: '#8a6f5c' } },
    { id: 's_boots', slot: 'shoes', name: '숲속 장화', price: 0, shoes: { type: 'boots', color: '#8a5a3c' } },
    { id: 's_tan', slot: 'shoes', name: '밤색 단화', price: 0, shoes: { type: 'flat', color: '#b8743a' } },
    { id: 's_red', slot: 'shoes', name: '빨간 구두', price: 40, shoes: { type: 'flat', color: '#e23b4e' } },
    { id: 's_white', slot: 'shoes', name: '하얀 구두', price: 40, shoes: { type: 'flat', color: '#ffffff' } },
    { id: 's_ballet', slot: 'shoes', name: '분홍 발레 신발', price: 50, shoes: { type: 'ballet', color: '#ff9ec4' } },
    { id: 's_gold', slot: 'shoes', name: '금빛 구두', price: 60, shoes: { type: 'flat', color: '#f2b632' } },
    { id: 's_purple', slot: 'shoes', name: '보라 장화', price: 60, shoes: { type: 'boots', color: '#8d6be0' } },
    { id: 's_glass', slot: 'shoes', name: '유리 구두', price: 80, shoes: { type: 'glass', color: '#cfefff' } },
    // 머리 장식
    { id: 'a_bow', slot: 'head', name: '빨간 왕리본', price: 50, acc: ['bigbow'], accColor: '#e23b4e' },
    { id: 'a_band', slot: 'head', name: '분홍 리본 머리띠', price: 50, acc: ['hairband'], accColor: '#ff7fa8' },
    { id: 'a_band2', slot: 'head', name: '노랑 리본 머리띠', price: 50, acc: ['hairband'], accColor: '#ffd84d' },
    { id: 'a_flower', slot: 'head', name: '꽃 화관', price: 70, acc: ['flowercrown'] },
    { id: 'a_leaf', slot: 'head', name: '들꽃 화관', price: 70, acc: ['leafcrown'] },
    { id: 'a_circlet', slot: 'head', name: '눈꽃 머리띠', price: 80, acc: ['circlet'] },
    { id: 'a_tiara', slot: 'head', name: '금빛 왕관', price: 100, acc: ['tiara'] },
    { id: 'a_starpin', slot: 'pin', name: '별 머리핀', price: 40, acc: ['starpin'] },
    { id: 'a_rosepin', slot: 'pin', name: '장미 머리핀', price: 40, acc: ['rosepin'] },
    // 목걸이·귀걸이
    { id: 'a_necklace', slot: 'neck', name: '보석 목걸이', price: 60, acc: ['necklace'] },
    { id: 'a_pearls', slot: 'neck', name: '진주 목걸이', price: 60, acc: ['pearls'] },
    { id: 'a_earrings', slot: 'ear', name: '금 귀걸이', price: 40, acc: ['earrings'] },
    // 날개·망토
    { id: 'a_cape', slot: 'back', name: '빨간 망토', price: 100, acc: ['cape', 'capeclasp'], capeColor: '#e23b4e' },
    { id: 'a_cape2', slot: 'back', name: '밤하늘 망토', price: 100, acc: ['cape', 'capeclasp'], capeColor: '#4a4fa8' },
    { id: 'a_wings', slot: 'back', name: '요정 날개', price: 150, need: 3, acc: ['wings'] },
    // 손에 드는 것
    { id: 'p_apple', slot: 'hand', name: '빨간 사과', price: 30, prop: 'apple' },
    { id: 'p_flowers', slot: 'hand', name: '들꽃 다발', price: 40, prop: 'flowers' },
    { id: 'p_slipper', slot: 'hand', name: '유리 구두 한 짝', price: 60, prop: 'slipper' },
    { id: 'p_wand', slot: 'hand', name: '별 요술봉', price: 80, need: 1, prop: 'wand' },
    // 머리 모양
    { id: 'h_sidepony', slot: 'hair', name: '옆 묶음 머리', price: 0, style: 'sidepony' },
    { id: 'h_long', slot: 'hair', name: '긴 생머리', price: 0, style: 'long' },
    { id: 'h_longbraid', slot: 'hair', name: '긴 땋은 머리', price: 0, style: 'longbraid' },
    { id: 'h_bob', slot: 'hair', name: '단발머리', price: 60, style: 'bob' },
    { id: 'h_twin', slot: 'hair', name: '양갈래 머리', price: 60, style: 'twin' },
    { id: 'h_wavy', slot: 'hair', name: '물결 머리', price: 60, style: 'wavy' },
    { id: 'h_buns', slot: 'hair', name: '만두 머리', price: 60, style: 'buns' },
    { id: 'h_updo', slot: 'hair', name: '올림 머리', price: 60, style: 'updo' },
    { id: 'h_twinbraid', slot: 'hair', name: '양 갈래 땋기', price: 60, style: 'twinbraid' },
    // 앞머리 (모두 무료)
    { id: 'b_full', slot: 'bangs', name: '일자 앞머리', price: 0, bangs: 'full' },
    { id: 'b_sweep', slot: 'bangs', name: '넘긴 앞머리', price: 0, bangs: 'sweep' },
    { id: 'b_side', slot: 'bangs', name: '옆 가르마', price: 0, bangs: 'side' },
    { id: 'b_center', slot: 'bangs', name: '가운데 가르마', price: 0, bangs: 'center' },
    { id: 'b_curtain', slot: 'bangs', name: '긴 가르마', price: 0, bangs: 'curtain' },
    // 염색
    { id: 'c_black', slot: 'color', name: '까망', price: 0, color: '#2a2433' },
    { id: 'c_chest', slot: 'color', name: '밤색', price: 0, color: '#a8683f' },
    { id: 'c_gold', slot: 'color', name: '금빛', price: 0, color: '#f4c542' },
    { id: 'c_choco', slot: 'color', name: '초코', price: 40, color: '#6b3f2e' },
    { id: 'c_orange', slot: 'color', name: '귤색', price: 40, color: '#e8894a' },
    { id: 'c_pink', slot: 'color', name: '분홍', price: 40, color: '#ff9ec4' },
    { id: 'c_purple', slot: 'color', name: '보라', price: 40, color: '#b79cff' },
    { id: 'c_mint', slot: 'color', name: '민트', price: 40, color: '#7fd6c2' },
    { id: 'c_sky', slot: 'color', name: '하늘', price: 40, color: '#7fb8ff' },
    // 화장
    { id: 'l_pink', slot: 'lips', name: '분홍 입술', price: 0, color: '#f0879b' },
    { id: 'l_red', slot: 'lips', name: '빨간 입술', price: 0, color: '#d9263f' },
    { id: 'l_coral', slot: 'lips', name: '살구 입술', price: 0, color: '#f58aa0' },
    { id: 'l_rose', slot: 'lips', name: '장미 입술', price: 20, color: '#e84f8a' },
    { id: 'l_orange', slot: 'lips', name: '귤빛 입술', price: 20, color: '#ff8a5c' },
    { id: 'l_plum', slot: 'lips', name: '자두 입술', price: 20, color: '#b0457a' },
    { id: 'k_pink', slot: 'blush', name: '분홍 볼터치', price: 20, color: '#ff8fb0' },
    { id: 'k_peach', slot: 'blush', name: '복숭아 볼터치', price: 20, color: '#ffa97a' },
    { id: 'e_pink', slot: 'shadow', name: '분홍 눈화장', price: 20, color: '#ff9ec4' },
    { id: 'e_purple', slot: 'shadow', name: '보라 눈화장', price: 20, color: '#b79cff' },
    { id: 'e_blue', slot: 'shadow', name: '하늘 눈화장', price: 20, color: '#7fb8ff' },
    { id: 'e_gold', slot: 'shadow', name: '금빛 눈화장', price: 20, color: '#f2cf5b' },
    { id: 't_star', slot: 'sticker', name: '반짝이 스티커', price: 30, sticker: true },
  ];
  const BY = {}; ITEMS.forEach(i => BY[i.id] = i);
  const REQUIRED = { dress: 1, shoes: 1, hair: 1, bangs: 1, color: 1, lips: 1 }; // 벗을 수 없는 자리
  const DEFAULT_LOOK = {
    cinderella: { dress: 'd_cin0', shoes: 's_brown', hair: 'h_sidepony', bangs: 'b_sweep', color: 'c_chest', lips: 'l_pink' },
    snowwhite: { dress: 'd_snow0', shoes: 's_boots', hair: 'h_long', bangs: 'b_full', color: 'c_black', lips: 'l_red' },
    rapunzel: { dress: 'd_rap0', shoes: 's_tan', hair: 'h_longbraid', bangs: 'b_curtain', color: 'c_gold', lips: 'l_coral' },
  };
  const HOME = { // 공주별 홈 배경과 인형 위치(배경 너비에 대한 비율)
    cinderella: { scene: 'palace', place: '자정의 궁전 계단', x: .525, say: 'left:18px;top:270px', color: '#e0a52a', soft: '#fff6dc' },
    snowwhite: { scene: 'forest', place: '숲속 오두막', x: .5, say: 'right:16px;top:92px', color: '#c22b45', soft: '#ffecef' },
    rapunzel: { scene: 'tower', place: '들판의 높은 탑', x: .56, say: 'right:14px;top:236px;width:212px', color: '#4fae7a', soft: '#ebf9ea' },
  };
  function defaultLook(key) { return Object.assign({}, DEFAULT_LOOK[key]); }
  // 차림(look: 자리 → 물건 id)을 그림 엔진(Doll4)의 설정으로 바꾼다
  function cfgFor(key, look) {
    const p = P[key], g = slot => BY[look[slot]] || null;
    const acc = []; let accColor, capeColor;
    ['head', 'pin', 'neck', 'ear', 'back'].forEach(sl => { const it = g(sl); if (it) { acc.push(...it.acc); if (it.accColor) accColor = it.accColor; if (it.capeColor) capeColor = it.capeColor; } });
    const d = g('dress') || BY[DEFAULT_LOOK[key].dress], hand = g('hand');
    return {
      skin: p.skin, eyes: p.eyes, gem: p.gem, face: p.face,
      hair: { style: (g('hair') || BY[DEFAULT_LOOK[key].hair]).style, bangs: (g('bangs') || BY[DEFAULT_LOOK[key].bangs]).bangs, sides: 'none', color: (g('color') || BY[DEFAULT_LOOK[key].color]).color, tie: p.hair.tie },
      makeup: { lips: (g('lips') || BY[DEFAULT_LOOK[key].lips]).color, blush: g('blush') ? g('blush').color : undefined, shadow: g('shadow') ? g('shadow').color : undefined, sticker: !!g('sticker') },
      dress: d.dress, tights: d.tights, shoes: (g('shoes') || BY[DEFAULT_LOOK[key].shoes]).shoes, acc, accColor, capeColor, prop: hand ? hand.prop : null,
    };
  }
  const api = { ITEMS, BY, REQUIRED, HOME, defaultLook, cfgFor, PRINCESSES: P, KEYS: Object.keys(P) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Catalog = api;
})(typeof window !== 'undefined' ? window : globalThis);
