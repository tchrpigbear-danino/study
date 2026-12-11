/* 오리지널 공주 3명 + 상점 아이템 예시 데이터 */
(function (root) {
  const PRINCESSES = {
    luna: {
      name: '루나', title: '별빛 공주', skin: '#ffe3d3', eyes: '#7a5cd6',
      hair: { style: 'buns', bangs: 'full', color: '#3f3a7a' },
      dress: { type: 'tutu', main: '#4b4aa8', sub: '#c9b8ff', accent: '#ffd84d' },
      tights: '#f4eaff', shoes: { type: 'ballet', color: '#b9a4ff' }, acc: ['starpin', 'wand'],
    },
    rose: {
      name: '로제', title: '장미 정원 공주', skin: '#f6cfae', eyes: '#a2543a',
      hair: { style: 'wavy', bangs: 'center', color: '#6b3f2e' },
      dress: { type: 'frill', main: '#ff8fb0', sub: '#ffd6e2', accent: '#e8456b' },
      shoes: { type: 'mary', color: '#e8456b' }, acc: ['flowercrown', 'necklace'],
    },
    saebom: {
      name: '새봄', title: '새싹 숲 공주', skin: '#ffe0c4', eyes: '#3f9a5c',
      hair: { style: 'twin', bangs: 'side', color: '#e8894a', tie: '#7ccf8a' },
      dress: { type: 'aline', main: '#7ccf8a', sub: '#fff4b8', accent: '#ffb347' },
      shoes: { type: 'boots', color: '#b9805a' }, acc: [],
    },
  };
  const DRESSES = [
    { id: 'ballgown-sky', label: '무도회 드레스', price: 120, dress: { type: 'ballgown', main: '#ff9ec4', sub: '#fff0c9', accent: '#ffd84d' }, shoes: { type: 'glass', color: '#bfe9ff' } },
    { id: 'frill-rose', label: '프릴 케이크 드레스', price: 80, dress: { type: 'frill', main: '#b79cff', sub: '#e9dfff', accent: '#ff7fa8' }, shoes: { type: 'mary', color: '#8d6be0' } },
    { id: 'aline-mint', label: '꽃밭 원피스', price: 40, dress: { type: 'aline', main: '#6ec6e8', sub: '#fff', accent: '#ffb347' }, shoes: { type: 'mary', color: '#3f8fb8' } },
    { id: 'tutu-star', label: '별 발레복', price: 60, dress: { type: 'tutu', main: '#ff7fa8', sub: '#ffe1ec', accent: '#ffd84d' }, tights: '#fff', shoes: { type: 'ballet', color: '#ff9ec4' } },
    { id: 'hanbok', label: '고운 한복', price: 150, dress: { type: 'hanbok', main: '#e8456b', sub: '#fff3a8', accent: '#ffd84d', ribbon: '#4b7fd6' }, shoes: { type: 'mary', color: '#fff' } },
  ];
  const HAIR_COLORS = [['#2b2430', '까망'], ['#6b3f2e', '초코'], ['#f2c14e', '금빛'], ['#e8894a', '귤색'], ['#ff9ec4', '분홍'], ['#b79cff', '보라'], ['#7fd6c2', '민트'], ['#7fb8ff', '하늘']];
  const api = { PRINCESSES, DRESSES, HAIR_COLORS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Presets = api;
})(typeof window !== 'undefined' ? window : globalThis);
