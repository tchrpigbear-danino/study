/* 옛 동화(페로·그림 형제) 속 세 공주 — 생김새·머리 모양·의상은 모두 직접 디자인한 오리지널 (doll4.js용) */
(function (root) {
  const PRINCESSES = {
    cinderella: {
      name: '신데렐라', skin: '#ffe2cf', eyes: '#7d9a4a', gem: '#7fd6ff',
      // 한쪽으로 넘긴 앞머리 + 리본으로 묶어 어깨 앞으로 늘어뜨린 밤색 옆 묶음 (옆머리 없음)
      hair: { style: 'sidepony', bangs: 'sweep', sides: 'none', color: '#a8683f', tie: '#fff3c4' },
      makeup: { lips: '#f0879b' },
      outfits: [
        { label: '재투성이 앞치마 옷', note: '처음 옷', price: 0, dress: { type: 'aline', main: '#b49a86', sub: '#8a6f5c', accent: '#8a6f5c', apron: '#f4ecdf', patch: '#d9a05b' }, shoes: { type: 'flat', color: '#8a6f5c' }, acc: [] },
        { label: '금빛 무도회 드레스', note: '대표 옷', price: 200, dress: { type: 'ballgown', main: '#f4c65a', sub: '#fff6dc', accent: '#ffffff', motif: 'star', motifColor: '#ffffff', gloves: '#ffffff' }, shoes: { type: 'glass', color: '#cfefff' }, acc: ['tiara', 'necklace', 'earrings'], prop: 'slipper' },
        { label: '달빛 프릴 드레스', note: '', price: 160, dress: { type: 'frill', main: '#6f7fd8', sub: '#dfe4ff', accent: '#ffd84d', motif: 'star' }, shoes: { type: 'glass', color: '#cfefff' }, acc: ['starpin', 'pearls'], prop: 'wand' },
      ],
    },
    snowwhite: {
      name: '백설공주', skin: '#fff3ee', eyes: '#5b4a8a', gem: '#e23b4e', face: { bow: true },
      // 일자 앞머리 + 길게 내린 검은 생머리 (옆머리 없음)
      hair: { style: 'long', bangs: 'full', sides: 'none', color: '#2a2433' },
      makeup: { lips: '#d9263f', blush: '#ff9db0' },
      outfits: [
        { label: '숲속 나들이 옷', note: '처음 옷', price: 0, dress: { type: 'aline', main: '#5f9e73', sub: '#3f7a55', accent: '#e8c15a', apron: '#ffffff', motif: 'apple' }, shoes: { type: 'boots', color: '#8a5a3c' }, acc: [] },
        { label: '붉은 벨벳 드레스', note: '대표 옷', price: 200, dress: { type: 'ballgown', main: '#c22b45', sub: '#fff5f0', accent: '#ffd84d', motif: 'snow', motifColor: '#ffffff' }, shoes: { type: 'flat', color: '#8f1f33' }, acc: ['circlet', 'necklace'], prop: 'apple' },
        { label: '눈꽃 프릴 드레스', note: '', price: 180, dress: { type: 'frill', main: '#eef4ff', sub: '#ffffff', accent: '#e23b4e', motif: 'snow', motifColor: '#9cc3ee' }, shoes: { type: 'flat', color: '#e23b4e' }, acc: ['circlet', 'pearls', 'earrings'] },
      ],
    },
    rapunzel: {
      name: '라푼젤', skin: '#f8d2b0', eyes: '#2f9aa8', gem: '#8f9cf5',
      // 가운데 가르마를 양옆으로 길게 넘기고 바닥까지 끌리게 땋은 금빛 머리
      hair: { style: 'longbraid', bangs: 'curtain', sides: 'none', color: '#f4c542', tie: '#6dbf73' },
      makeup: { lips: '#f58aa0' },
      outfits: [
        { label: '탑 속 평상복', note: '처음 옷', price: 0, dress: { type: 'aline', main: '#f0a868', sub: '#fff7e6', accent: '#b8743a', motif: 'flower' }, shoes: { type: 'flat', color: '#b8743a' }, acc: [] },
        { label: '초록 들꽃 드레스', note: '대표 옷', price: 200, dress: { type: 'frill', main: '#4fae7a', sub: '#e6f9dc', accent: '#ffd84d', motif: 'bell', motifColor: '#ffffff' }, shoes: { type: 'flat', color: '#3f8a5c' }, acc: ['leafcrown', 'necklace'], prop: 'flowers' },
        { label: '햇살 무도회 드레스', note: '', price: 180, dress: { type: 'ballgown', main: '#7ed0c2', sub: '#fffbe0', accent: '#ffd84d', motif: 'bell', motifColor: '#ffffff' }, shoes: { type: 'flat', color: '#3fa596' }, acc: ['tiara', 'pearls'] },
      ],
    },
  };
  const HAIR_COLORS = [['#2a2433', '까망'], ['#6b3f2e', '초코'], ['#a8683f', '밤색'], ['#f4c542', '금빛'], ['#e8894a', '귤색'], ['#ff9ec4', '분홍'], ['#b79cff', '보라'], ['#7fd6c2', '민트'], ['#7fb8ff', '하늘']];
  function wear(p, i) { const o = p.outfits[i]; return { ...p, dress: o.dress, shoes: o.shoes, acc: o.acc, prop: o.prop }; }
  const api = { PRINCESSES, HAIR_COLORS, wear };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Presets4 = api;
})(typeof window !== 'undefined' ? window : globalThis);
