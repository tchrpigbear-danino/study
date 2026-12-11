/* 옛 동화(페로·그림 형제) 속 세 공주 — 생김새와 의상은 모두 직접 디자인한 오리지널 */
(function (root) {
  const PRINCESSES = {
    cinderella: {
      name: '신데렐라', skin: '#ffe2cf', eyes: '#7d9a4a', gem: '#7fd6ff', face: { shape: 'oval', eye: { shape: 'almond', rx: 10.5, ry: 10.5, dx: 20, lashes: 2 }, brow: 'arch', nose: 'line', mouth: 'smile', blush: 'oval', mark: true },
      hair: { style: 'sidepony', bangs: 'side', color: '#a8683f', tie: '#fff3c4' },
      makeup: { lips: '#f0879b' },
      outfits: [
        { label: '재투성이 앞치마 옷', note: '처음 옷', price: 0, dress: { type: 'simple', main: '#b49a86', sub: '#f4ecdf', accent: '#8a6f5c', apron: true, patch: '#d9a05b' }, shoes: { type: 'flat', color: '#8a6f5c' }, acc: [], pose: ['down', 'down'] },
        { label: '금빛 무도회 드레스', note: '대표 옷', price: 200, dress: { type: 'gala', main: '#f4c65a', sub: '#fff6dc', accent: '#fff', motif: 'star', motifColor: '#fff', gloves: '#ffffff' }, shoes: { type: 'glass', color: '#cfefff' }, acc: ['tiara', 'necklace', 'earrings'], pose: ['skirt', 'hold'], prop: 'slipper' },
        { label: '달빛 궁전 드레스', note: '', price: 160, dress: { type: 'royal', main: '#6f7fd8', sub: '#eef0ff', accent: '#ffd84d', motif: 'star' }, shoes: { type: 'glass', color: '#cfefff' }, acc: ['starpin', 'pearls'], pose: ['down', 'hold'], prop: 'wand' },
      ],
    },
    snowwhite: {
      name: '백설공주', skin: '#fff3ee', eyes: '#5b4a8a', gem: '#e23b4e', face: { shape: 'round', eye: { shape: 'round', rx: 10.5, ry: 13.5, dx: 22.5, lashes: 3, lower: true }, brow: 'straight', nose: 'dot', mouth: 'small', blush: 'round' },
      hair: { style: 'long', bangs: 'full', color: '#2a2433' },
      makeup: { lips: '#d9263f', blush: '#ffa3b5' },
      outfits: [
        { label: '숲속 나들이 옷', note: '처음 옷', price: 0, dress: { type: 'simple', main: '#5f9e73', sub: '#fff', accent: '#e8c15a', apron: true, motif: 'apple' }, shoes: { type: 'boots', color: '#8a5a3c' }, acc: [], pose: ['down', 'down'] },
        { label: '붉은 벨벳 드레스', note: '대표 옷', price: 200, dress: { type: 'royal', main: '#c22b45', sub: '#fff5f0', accent: '#ffd84d', motif: 'snow', motifColor: '#e58a9a' }, shoes: { type: 'flat', color: '#8f1f33' }, acc: ['circlet', 'necklace'], pose: ['up', 'hold'], prop: 'apple' },
        { label: '눈꽃 무도회 드레스', note: '', price: 180, dress: { type: 'gala', main: '#eef4ff', sub: '#ffffff', accent: '#e23b4e', motif: 'snow', motifColor: '#9cc3ee' }, shoes: { type: 'flat', color: '#e23b4e' }, acc: ['circlet', 'pearls', 'earrings'], pose: ['skirt', 'up'] },
      ],
    },
    rapunzel: {
      name: '라푼젤', skin: '#f8d2b0', eyes: '#2f9aa8', gem: '#8f9cf5', face: { shape: 'heart', eye: { shape: 'soft', rx: 11.5, ry: 12, dx: 20.5, lashes: 2 }, brow: 'soft', nose: 'button', mouth: 'open', blush: 'oval' },
      hair: { style: 'longbraid', bangs: 'center', color: '#f4c542', tie: '#6dbf73', deco: 'leaf' },
      makeup: { lips: '#f58aa0' },
      outfits: [
        { label: '탑 속 평상복', note: '처음 옷', price: 0, dress: { type: 'simple', main: '#f0a868', sub: '#fff7e6', accent: '#b8743a', motif: 'flower' }, shoes: { type: 'flat', color: '#b8743a' }, acc: [], pose: ['down', 'down'] },
        { label: '초록 들꽃 드레스', note: '대표 옷', price: 200, dress: { type: 'royal', main: '#4fae7a', sub: '#f3ffe9', accent: '#ffd84d', motif: 'bell' }, shoes: { type: 'flat', color: '#3f8a5c' }, acc: ['leafcrown', 'necklace'], pose: ['down', 'hold'], prop: 'flowers' },
        { label: '햇살 무도회 드레스', note: '', price: 180, dress: { type: 'gala', main: '#7ed0c2', sub: '#fffbe0', accent: '#ffd84d', motif: 'bell', motifColor: '#fff' }, shoes: { type: 'flat', color: '#3fa596' }, acc: ['tiara', 'pearls'], pose: ['up', 'skirt'] },
      ],
    },
  };
  const HAIR_COLORS = [['#2a2433', '까망'], ['#6b3f2e', '초코'], ['#a8683f', '밤색'], ['#f4c542', '금빛'], ['#e8894a', '귤색'], ['#ff9ec4', '분홍'], ['#b79cff', '보라'], ['#7fd6c2', '민트'], ['#7fb8ff', '하늘']];
  function wear(p, i) { const o = p.outfits[i]; return { ...p, dress: o.dress, shoes: o.shoes, acc: o.acc, pose: o.pose, prop: o.prop }; }
  const api = { PRINCESSES, HAIR_COLORS, wear };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Presets3 = api;
})(typeof window !== 'undefined' ? window : globalThis);
