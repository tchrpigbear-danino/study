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
    // 화려한 드레스 (art/gowns.js). 화려할수록 비싸다
    { id: 'd_petal', slot: 'dress', name: '벚꽃 꽃잎 드레스', price: 230, dress: { type: 'petal', main: '#ffb3c7', sub: '#fff0f6', accent: '#ff6f91' } },
    { id: 'd_sunflower', slot: 'dress', name: '해바라기 꽃잎 드레스', price: 230, dress: { type: 'petal', main: '#ffd84d', sub: '#ffb35c', accent: '#ff8fb0' } },
    { id: 'd_cake', slot: 'dress', name: '핑크 케이크 드레스', price: 240, dress: { type: 'tiered', main: '#ff9ec4', sub: '#fff0f6', accent: '#ffd84d' } },
    { id: 'd_macaron', slot: 'dress', name: '민트 마카롱 드레스', price: 240, dress: { type: 'tiered', main: '#8fe3c8', sub: '#fff6c4', accent: '#ff8fb0' } },
    { id: 'd_rainbow', slot: 'dress', name: '무지개 드레스', price: 250, dress: { type: 'rainbow', main: '#ffffff', accent: '#ff8fb0' } },
    { id: 'd_mermaid', slot: 'dress', name: '바다 인어 드레스', price: 260, dress: { type: 'mermaid', main: '#5ec8d8', sub: '#c7a6ff', accent: '#ffd84d' } },
    { id: 'd_coral', slot: 'dress', name: '산호 인어 드레스', price: 260, dress: { type: 'mermaid', main: '#ff8f7a', sub: '#ffd6a5', accent: '#ffffff' } },
    { id: 'd_butterfly', slot: 'dress', name: '나비 날개 드레스', price: 260, dress: { type: 'butterfly', main: '#c7a6ff', sub: '#a8d8ff', accent: '#ff9ec4' } },
    { id: 'd_yellowfly', slot: 'dress', name: '노랑나비 드레스', price: 260, dress: { type: 'butterfly', main: '#fff3a8', sub: '#ffb35c', accent: '#7fb8ff' } },
    { id: 'd_rose', slot: 'dress', name: '장미 정원 드레스', price: 280, dress: { type: 'rose', main: '#fff0f3', sub: '#ff8fb0', accent: '#e8456b' } },
    { id: 'd_sunset', slot: 'dress', name: '노을 장미 드레스', price: 280, dress: { type: 'rose', main: '#ffc6a8', sub: '#ffffff', accent: '#ff6f61' } },
    { id: 'd_royal', slot: 'dress', name: '로열 블루 무도회 드레스', price: 300, dress: { type: 'grand', main: '#4b6fd6', sub: '#eaf2ff', accent: '#ffd84d' } },
    { id: 'd_rosy', slot: 'dress', name: '장밋빛 무도회 드레스', price: 300, dress: { type: 'grand', main: '#e8456b', sub: '#ffe3ea', accent: '#ffd84d' } },
    { id: 'd_starry', slot: 'dress', name: '별빛 밤하늘 드레스', price: 320, dress: { type: 'starry', main: '#2e2f6e', sub: '#c7a6ff', accent: '#ffd84d' } },
    { id: 'd_aurora', slot: 'dress', name: '새벽 오로라 드레스', price: 320, dress: { type: 'starry', main: '#6a5acd', sub: '#8fe3c8', accent: '#fff6c4' } },
    { id: 'd_pearl', slot: 'dress', name: '진주 레이스 드레스', price: 350, dress: { type: 'pearl', main: '#fde7ee', sub: '#ffffff', accent: '#ffd1e3' } },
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
    { id: 'a_starband', slot: 'head', name: '별 머리띠', price: 70, acc: ['starband'] },
    { id: 'a_pearltiara', slot: 'head', name: '진주 티아라', price: 120, acc: ['pearltiara'] },
    { id: 'a_queen', slot: 'head', name: '여왕 왕관', price: 160, acc: ['queencrown'] },
    { id: 'a_starpin', slot: 'pin', name: '별 머리핀', price: 40, acc: ['starpin'] },
    { id: 'a_rosepin', slot: 'pin', name: '장미 머리핀', price: 40, acc: ['rosepin'] },
    { id: 'a_heartclip', slot: 'pin', name: '하트 머리핀', price: 40, acc: ['heartclip'] },
    { id: 'a_butterflypin', slot: 'pin', name: '나비 머리핀', price: 50, acc: ['butterflypin'] },
    // 목걸이·귀걸이
    { id: 'a_necklace', slot: 'neck', name: '보석 목걸이', price: 60, acc: ['necklace'] },
    { id: 'a_pearls', slot: 'neck', name: '진주 목걸이', price: 60, acc: ['pearls'] },
    { id: 'a_choker', slot: 'neck', name: '리본 초커', price: 50, acc: ['choker'] },
    { id: 'a_locket', slot: 'neck', name: '하트 목걸이', price: 70, acc: ['locket'] },
    { id: 'a_earrings', slot: 'ear', name: '금 귀걸이', price: 40, acc: ['earrings'] },
    // 날개·망토
    { id: 'a_cape', slot: 'back', name: '빨간 망토', price: 100, acc: ['cape', 'capeclasp'], capeColor: '#e23b4e' },
    { id: 'a_cape2', slot: 'back', name: '밤하늘 망토', price: 100, acc: ['cape', 'capeclasp'], capeColor: '#4a4fa8' },
    { id: 'a_wings', slot: 'back', name: '요정 날개', price: 150, need: 3, acc: ['wings'] },
    { id: 'a_backbow', slot: 'back', name: '큰 등 리본', price: 90, acc: ['backbow'] },
    { id: 'a_veil', slot: 'back', name: '꽃 면사포', price: 150, acc: ['veil', 'veilband'], thumb: '40 20 220 330' },
    { id: 'a_bfwings', slot: 'back', name: '나비 날개', price: 180, acc: ['butterflywings'] },
    // 손에 드는 것
    { id: 'p_apple', slot: 'hand', name: '빨간 사과', price: 30, prop: 'apple' },
    { id: 'p_flowers', slot: 'hand', name: '들꽃 다발', price: 40, prop: 'flowers' },
    { id: 'p_slipper', slot: 'hand', name: '유리 구두 한 짝', price: 60, prop: 'slipper' },
    { id: 'p_wand', slot: 'hand', name: '별 요술봉', price: 80, need: 1, prop: 'wand' },
    { id: 'p_fan', slot: 'hand', name: '레이스 부채', price: 60, prop: 'fan' },
    { id: 'p_purse', slot: 'hand', name: '하트 가방', price: 70, prop: 'purse' },
    { id: 'p_mirror', slot: 'hand', name: '손거울', price: 70, prop: 'mirror' },
    { id: 'p_parasol', slot: 'hand', name: '레이스 양산', price: 90, prop: 'parasol', thumb: '140 120 160 160' },
    { id: 'p_heartwand', slot: 'hand', name: '하트 요술봉', price: 120, prop: 'heartwand', thumb: '140 120 160 160' },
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
  const HOME = { // 공주별 홈 배경과 인형 위치(배경 너비에 대한 비율), 펫 위치(px)
    cinderella: { scene: 'palace', place: '자정의 궁전 계단', x: .525, pet: 560, say: 'left:18px;top:270px', color: '#e0a52a', soft: '#fff6dc' },
    snowwhite: { scene: 'forest', place: '숲속 오두막', x: .5, pet: 540, say: 'right:16px;top:92px', color: '#c22b45', soft: '#ffecef' },
    rapunzel: { scene: 'tower', place: '들판의 높은 탑', x: .56, pet: 640, say: 'right:14px;top:236px;width:212px', color: '#4fae7a', soft: '#ebf9ea' },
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
  /* ---------- 펫 (그림은 art/pets.js) ---------- */
  // need = 수학 모험 전체에서 몇째 단계(1부터)를 끝내야 열리는지. 5 = 1-1 끝, 11 = 1-2 끝, 17 = 2-1 끝, 23 = 2-2 끝
  const PK = root.Pets.KINDS, PA = root.Pets.ACC;
  const PETS = [
    ['puppy', 120], ['kitty', 120], ['bunny', 120], ['bear', 150], ['fox', 150], ['lamb', 150], ['unicorn', 250, 5],
    ['slime', 120], ['ghost', 150], ['mushroom', 150], ['fluffy', 180], ['dragon', 250, 11], ['octo', 250, 17], ['cloud', 250, 23],
  ].map(([kind, price, need]) => ({ id: 'pet_' + kind, type: 'pet', kind, name: PK[kind].name, price, need }));
  // 소품은 한 번 사면 어느 펫에게나 씌울 수 있다. 자리(slot)마다 하나씩
  const PET_ACC = [['bow', 'pin', 40], ['flowers', 'head', 60], ['party', 'head', 50], ['witch', 'head', 70], ['crown', 'head', 80], ['glasses', 'face', 50], ['scarf', 'neck', 50], ['necklace', 'neck', 60], ['wings', 'back', 100],
    ['cheek', 'face', 30], ['starclip', 'pin', 40], ['cherry', 'pin', 40], ['bowtie', 'neck', 40], ['beret', 'head', 50], ['bell', 'neck', 50], ['chef', 'head', 60], ['straw', 'head', 60], ['lei', 'neck', 60], ['shades', 'face', 60],
    ['tophat', 'head', 70], ['balloon', 'back', 70], ['santa', 'head', 80], ['cape', 'back', 80], ['halo', 'head', 100], ['angel', 'back', 140]]
    .sort((p, q) => p[2] - q[2]) // 싼 것부터
    .map(([acc, slot, price]) => ({ id: 'pa_' + acc, type: 'acc', acc, slot, name: PA[acc].name, price }));
  const PET_SLOTS = ['back', 'neck', 'face', 'head', 'pin']; // 그리는 차례 (뒤 → 앞)
  const CNAME = { '#ffffff': '하양', '#f6d7a7': '크림', '#c9a27e': '갈색', '#fbe7ef': '벚꽃', '#c9c3d6': '은회색', '#ffb35c': '귤색', '#5b5266': '까망', '#f3d9c2': '모래', '#e6dcf7': '연보라', '#c8b6a6': '코코아', '#c99a6e': '갈색', '#fff1dd': '우유', '#8a6750': '초코', '#ffc6d9': '분홍', '#ffa94d': '주황', '#f5f0e6': '눈송이', '#ff8fb0': '분홍', '#a7d8ff': '하늘', '#fff8ec': '하양', '#ffe3ef': '벚꽃', '#e8e2ff': '연보라', '#e2f3ff': '하늘', '#fff7fb': '하양', '#fff3c4': '바닐라', '#8fe3c8': '민트', '#ffb3c6': '딸기', '#a7c8ff': '하늘', '#ffe27a': '레몬', '#9fd98a': '연두', '#c7a6ff': '보라', '#ff9e9e': '딸기', '#8ec8ff': '파랑', '#f4f1ff': '하양', '#fff7cc': '바닐라', '#b79cff': '보라', '#ff9ec4': '분홍', '#7fd4c9': '민트', '#eef6ff': '하양', '#ff8fa3': '딸기', '#ffc25c': '귤색', '#ffa3b8': '분홍' };
  // 펫마다 색 4가지. 첫째 색은 처음부터 있다
  const PET_COLORS = PETS.flatMap(p => PK[p.kind].colors.map((color, i) => ({ id: `pc_${p.kind}_${i}`, type: 'color', kind: p.kind, i, color, name: `${CNAME[color] || '새 색'}${i ? '' : ' (기본)'}`, price: i ? 20 : 0 })));
  const PBY = {}; [...PETS, ...PET_ACC, ...PET_COLORS].forEach(it => PBY[it.id] = it);
  // 펫 차림(look: { c: 색 번호, 자리: 소품 id })을 그림 설정으로
  const petCfg = (kind, lk = {}) => ({ color: PK[kind].colors[lk.c || 0], acc: PET_SLOTS.map(s => lk[s] && PBY[lk[s]] ? PBY[lk[s]].acc : null).filter(Boolean) });

  /* ---------- 배경 (art/scenes.js, art/scenes2.js). 어느 공주든 홈에 깔 수 있다 ---------- */
  const BGS = [
    ['home', null, '공주의 원래 배경', 0], ['forest', 'forest', '숲속 오두막', 120], ['palace', 'palace', '자정의 궁전 계단', 120], ['tower', 'tower', '들판의 높은 탑', 120],
    ['garden', 'garden', '장미 정원', 150], ['beach', 'beach', '노을 바닷가', 180], ['winter', 'winter', '눈 내리는 마을', 200],
    ['candy', 'candy', '사탕 나라', 220], ['starhill', 'starhill', '별빛 언덕', 220], ['bedroom', 'bedroom', '공주의 방', 250], ['ballroom', 'ballroom', '무도회장', 350],
  ].map(([k, scene, name, price]) => ({ id: 'bg_' + k, type: 'bg', scene, name, price }));
  const BGBY = {}; BGS.forEach(b => BGBY[b.id] = b);

  const api = { ITEMS, BY, REQUIRED, HOME, defaultLook, cfgFor, PRINCESSES: P, KEYS: Object.keys(P), PETS, PET_ACC, PET_COLORS, PBY, petCfg, BGS, BGBY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Catalog = api;
})(typeof window !== 'undefined' ? window : globalThis);
