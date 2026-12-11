/* 2학년 1학기 — 여섯 단계 × 활동 8개 (problems.js 뒤에 읽는다) */
(function (root) {
  const P = root.Problems, M = root.MathArt;
  const { R, pick, shuffle, hasBatchim, jo, jn, COLORS, card, distinct, fresh, sino, wordQ, numQ, padQ, listQ, digQ, picQ, calcQ } = P.kit;
  const IK = M.ICON_KEYS, IC = M.ICONS, GAE = IK.filter(k => IC[k].unit === '개'); // '개'로 세는 물건
  const big = v => `<div class="bignum">${v}</div>`;
  const quote = (w, a, b) => `‘${w}’${hasBatchim(w) ? a : b}`;
  const BOX = '□ 안에 알맞은 수를 눌러요.', BOXW = '□ 안에 알맞은 수를 써요.';
  const labels = list => `<div class="story">${list.map(([name, v]) => card(`<strong>${v}</strong>`, name)).join('')}</div>`;
  const line = (...t) => M.expr(...t).replace('class="eq"', 'class="eq sm"');
  const lines = (...a) => `<div class="lines">${a.join('')}</div>`;
  const sent = (say, list, answer, o) => wordQ(say, list, answer, Object.assign({ layout: 'sent' }, o)); // 문장으로 된 보기
  const dig3 = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];

  /* ===== 1단계: 세 자리 수 ===== */
  const three = (zero) => { for (; ;) { const h = R(1, 9), t = R(0, 9), o = R(0, 9); if (zero === 't' ? t === 0 && o > 0 : zero === 'o' ? o === 0 && t > 0 : zero === 'any' ? (t === 0) !== (o === 0) : t > 0 && o > 0) return h * 100 + t * 10 + o; } };
  const mixups = n => { const [h, t, o] = dig3(n); return shuffle([...new Set([h * 100 + o * 10 + t, t * 100 + h * 10 + o, n + 10, n - 10, n + 100, n - 100, h * 100 + t, h * 100 + o * 10])].filter(v => v !== n && v >= 100 && v <= 999)).slice(0, 2); };
  const cmpAct = (id, name, lo, hi, firstPlace) => ({
    id, name, gen(i) {
      const k = ['big2', 'sign', 'small2', 'big3', 'small3'][i % 5], top = v => Math.floor(v / (hi > 999 ? 1000 : 100));
      if (k === 'sign') { let a, b; do { [a, b] = distinct(2, lo, hi); } while (top(a) !== top(b)); return { say: '두 수의 크기를 비교해요. □ 안에 알맞은 것을 눌러요.', visual: M.expr(a, '?', b), kind: 'choice', options: [{ label: '>', value: '>' }, { label: '<', value: '<' }], answer: a > b ? '>' : '<', hint: `${jn(a, '은', '는')} ${b}보다 ${a > b ? '커요' : '작아요'}. 벌어진 쪽에 큰 수가 와요.` }; }
      const n = k.endsWith('3') ? 3 : 2, bigger = k.startsWith('big'); let ns;
      do { ns = distinct(n, lo, hi); } while (k === 'small2' && top(ns[0]) !== top(ns[1]));
      return { say: n === 2 ? (bigger ? '더 큰 수를 눌러요.' : '더 작은 수를 눌러요.') : (bigger ? '가장 큰 수를 눌러요.' : '가장 작은 수를 눌러요.'), kind: 'choice', layout: hi > 999 ? 'nums wide' : 'nums', options: ns.map(v => ({ label: String(v), value: v })), answer: bigger ? Math.max(...ns) : Math.min(...ns), hint: `${firstPlace}의 자리부터 차례로 비교해요.` };
    },
  });
  const c1 = {
    id: 'c1', name: '세 자리 수', color: '#ff8fb0', icon: 'gem',
    acts: [
      {
        id: 'c1a1', name: '백 알기', gen(i) {
          const k = ['plus10', 'next', 'tens', 'how', 'count'][i % 5];
          if (k === 'plus10') return listQ('90보다 10 큰 수는 무엇일까요?', [91, 99, 100, 110], 100, { visual: M.numCards([80, 90, null]), hint: '10씩 뛰어 세면 80, 90 다음은 100이에요.' });
          if (k === 'next') return listQ('99보다 1 큰 수는 무엇일까요?', [90, 100, 101, 109], 100, { visual: M.numCards([98, 99, null]), hint: '99 다음 수는 100이에요. 백이라고 읽어요.' });
          if (k === 'tens') return listQ('10이 10개이면 얼마일까요?', [10, 20, 100, 110], 100, { visual: card(M.rods(10, 0, 16)), hint: '10이 10개이면 100이에요. 백이라고 읽어요.' });
          if (k === 'count') return listQ('100은 10이 몇 개인 수일까요?', [1, 5, 10, 100], 10, { visual: card(M.rods(10, 0, 16)), hint: '십 모형이 몇 개인지 세어 봐요.' });
          const n = pick([60, 70, 80, 90, 99]); return listQ(`100은 ${n}보다 얼마만큼 더 큰 수일까요?`, [1, 10, 20, 30, 40], 100 - n, { visual: M.expr(n, '+', '?', '=', 100), eq: `${n}+${100 - n}=100`, hint: `${n}에서 100까지 뛰어 세어 봐요.` });
        },
      },
      {
        id: 'c1a2', name: '몇백', gen(i) {
          const h = R(2, 9), n = h * 100, k = ['count', 'read', 'num', 'hundreds', 'count'][i % 5];
          if (k === 'count') return padQ('백 모형이 나타내는 수를 써요.', n, { visual: M.blocks(0, h, 0, 0), hint: `100이 ${h}개이면 ${jn(n, '이에요', '예요')}.` });
          if (k === 'read') return wordQ(`${jn(n, '은', '는')} 어떻게 읽을까요?`, [n, ...shuffle([200, 300, 400, 500, 600, 700, 800, 900].filter(v => v !== n)).slice(0, 2)].map(sino), sino(n), { visual: big(n), hint: `100이 ${h}개인 수예요.` });
          if (k === 'num') return padQ(`${quote(sino(n), '을', '를')} 수로 써요.`, n, { visual: M.bigWord(sino(n)), hint: '몇백은 숫자 뒤에 0을 두 개 써요.' });
          return digQ(`${jn(n, '은', '는')} 100이 몇 개인 수일까요?`, h, { visual: big(n), hint: `${n}의 백의 자리 숫자를 봐요.` });
        },
      },
      {
        id: 'c1a3', name: '세 자리 수 세기', gen(i) {
          const n = three([0, 0, 't', 'o', 0][i % 5]), [h, t, o] = dig3(n);
          return padQ('수 모형이 나타내는 수를 써요.', n, { visual: M.blocks(0, h, t, o), hint: `100이 ${h}개, 10이 ${t}개, 1이 ${o}개예요.` });
        },
      },
      {
        id: 'c1a4', name: '세 자리 수 읽기', gen(i) {
          const k = ['read', 'num', 'read0', 'num0', 'read'][i % 5], n = three(k.endsWith('0') ? 'any' : 0);
          if (k.startsWith('read')) return wordQ(`${jn(n, '은', '는')} 어떻게 읽을까요?`, [n, ...mixups(n)].map(sino), sino(n), { visual: big(n), hint: k === 'read0' ? '숫자가 0인 자리는 읽지 않아요.' : '백의 자리, 십의 자리, 일의 자리 순서로 읽어요.' });
          return padQ(`${quote(sino(n), '을', '를')} 수로 써요.`, n, { visual: M.bigWord(sino(n)), hint: k === 'num0' ? '읽지 않은 자리에는 0을 써요.' : '백, 십, 일의 자리 숫자를 차례로 써요.' });
        },
      },
      {
        id: 'c1a5', name: '자리의 숫자와 값', gen(i) {
          const ds = distinct(3, 1, 9), [h, t, o] = ds, n = h * 100 + t * 10 + o, k = ['digit', 'value', 'digit', 'value', 'expand'][i % 5], j = R(0, 2), place = ['백', '십', '일'][j];
          if (k === 'digit') return listQ(`${n}에서 ${place}의 자리 숫자는 무엇일까요?`, ds, ds[j], { visual: big(n), hint: '왼쪽부터 백의 자리, 십의 자리, 일의 자리예요.' });
          if (k === 'value') return listQ(`${n}에서 숫자 ${jn(ds[j], '이', '가')} 나타내는 수는 얼마일까요?`, [ds[j], ds[j] * 10, ds[j] * 100], ds[j] * [100, 10, 1][j], { visual: big(n), hint: `${jn(ds[j], '은', '는')} ${place}의 자리 숫자예요.` });
          return padQ(BOXW, t * 10, { visual: M.expr(n, '=', h * 100, '+', '?', '+', o), eq: `${n}=${h * 100}+${t * 10}+${o}`, hint: `십의 자리 숫자 ${jn(t, '이', '가')} 나타내는 수를 써요.` });
        },
      },
      {
        id: 'c1a6', name: '뛰어 세기', gen(i) {
          const step = [100, 10, 1, 10, pick([1, 10, 100])][i % 5];
          const s = step === 100 ? R(1, 5) * 100 + R(0, 99) : step === 10 ? R(1, 8) * 100 + (i % 5 === 3 ? R(7, 8) : R(0, 5)) * 10 + R(0, 9) : R(100, 990), seq = [0, 1, 2, 3].map(j => s + step * j);
          if (i % 5 === 4) return listQ('몇씩 뛰어 세었을까요?', [1, 10, 100], step, { visual: M.seq(seq), hint: step === 100 ? '백의 자리 숫자가 1씩 커져요.' : step === 10 ? '십의 자리 숫자가 1씩 커져요.' : '일의 자리 숫자가 1씩 커져요.' });
          const b = i % 5 < 2 ? 3 : R(1, 3);
          return numQ(`${step}씩 뛰어 세고 있어요. 빈칸에 알맞은 수는 무엇일까요?`, seq[b], { min: 100, max: 999, near: [step, -step], visual: M.seq(seq.map((v, j) => (j === b ? null : v))), hint: step === 100 ? '백의 자리 숫자가 1씩 커져요.' : step === 10 ? '십의 자리 숫자가 1씩 커져요. 90 다음은 100이에요.' : '일의 자리 숫자가 1씩 커져요.' });
        },
      },
      cmpAct('c1a7', '수의 크기 비교', 100, 999, '백'),
      {
        id: 'c1a8', name: '수 만들기와 1000', gen(i) {
          const k = ['compose', 'cards', 'thousand', 'compose0', 'cardsSmall'][i % 5];
          if (k.startsWith('compose')) { const n = three(k === 'compose0' ? 'any' : 0), [h, t, o] = dig3(n); return padQ(`100이 ${h}개, 10이 ${t}개, 1이 ${o}개인 수를 써요.`, n, { visual: M.table([['100이', `${h}개`], ['10이', `${t}개`], ['1이', `${o}개`]]), hint: k === 'compose0' ? '0개인 자리에는 0을 써요.' : '백, 십, 일의 자리 숫자를 차례로 써요.' }); }
          if (k === 'thousand') return Math.random() < .5 ? listQ('999보다 1 큰 수는 무엇일까요?', [909, 990, 1000, 1001], 1000, { visual: M.seq([997, 998, 999, null]), hint: '999 다음 수는 1000이에요. 천이라고 읽어요.' }) : listQ('900보다 100 큰 수는 무엇일까요?', [901, 910, 990, 1000], 1000, { visual: M.seq([700, 800, 900, null]), hint: '100이 10개이면 1000이에요. 천이라고 읽어요.' });
          const ds = distinct(3, 1, 9), bigger = k === 'cards', sorted = ds.slice().sort((a, b) => (bigger ? b - a : a - b));
          return padQ(`수 카드를 한 번씩 써서 가장 ${bigger ? '큰' : '작은'} 세 자리 수를 만들어요.`, +sorted.join(''), { visual: M.numCards(ds).replace(/<i><\/i>/g, ''), hint: `백의 자리에 가장 ${bigger ? '큰' : '작은'} 수부터 차례로 놓아요.` });
        },
      },
    ],
  };

  /* ===== 2단계: 여러 가지 도형 ===== */
  const N2 = { circle: '원', tri: '삼각형', quad: '사각형', pent: '오각형', hex: '육각형' }, SIDES = { tri: 3, quad: 4, pent: 5, hex: 6 }, POLYS = ['tri', 'quad', 'pent', 'hex'];
  const sh = (kind, size, c) => M.flat(kind, c || pick(COLORS), size, R(0, 9), POLYS.includes(kind) ? pick([0, 0, 15, -20, 180]) : pick([0, 0, 20, -20]));
  const shOpts = (kinds, size = 126) => { const cs = shuffle(COLORS); return shuffle(kinds).map((k, j) => ({ html: sh(k, size, cs[j]), value: k })); };
  // 여러 도형을 흩어 놓고 한 가지를 세기
  const countShapes = (kind, others) => { const n = R(1, 4), cs = shuffle(COLORS), list = [...Array.from({ length: n }, () => kind), ...Array.from({ length: R(4, 6) }, () => pick(others))]; return { n, pic: M.scatterOf(shuffle(list).map((k, j) => sh(k, 84, cs[j % 6]))) }; };
  const polyAct = (id, kind, decoys, def) => ({
    id, name: `${N2[kind]} 알아보기`, gen(i) {
      const k = ['pick', 'sides', 'pick', 'vertex', 'count'][i % 5], nm = N2[kind];
      if (k === 'pick') return picQ(`${nm}을 찾아 눌러요.`, shOpts([kind, ...shuffle(decoys).slice(0, 2)]), kind, { hint: def });
      if (k === 'count') { const { n, pic } = countShapes(kind, ['circle', ...POLYS].filter(x => x !== kind)); return listQ(`${nm}은 모두 몇 개일까요?`, [1, 2, 3, 4, 5], n, { visual: pic, hint: def }); }
      return listQ(k === 'sides' ? `${nm}의 변은 몇 개일까요?` : `${nm}의 꼭짓점은 몇 개일까요?`, [2, 3, 4, 5], SIDES[kind], { visual: card(sh(kind, 170)), hint: k === 'sides' ? '곧은 선을 변이라고 해요. 하나씩 짚으며 세어 봐요.' : '두 변이 만나는 점을 꼭짓점이라고 해요.' });
    },
  });
  const c2 = {
    id: 'c2', name: '여러 가지 도형', color: '#7fb8ff', icon: 'star',
    acts: [
      {
        id: 'c2a1', name: '원 알아보기', gen(i) {
          const k = ['pick', 'prop', 'pick', 'count', 'prop'][i % 5];
          if (k === 'pick') return picQ('원을 찾아 눌러요.', shOpts(['circle', ...shuffle(['oval', 'semi', 'ctri', 'pent', 'hex', 'quad']).slice(0, 2)]), 'circle', { hint: '어느 쪽에서 보아도 똑같이 동그란 모양이에요.' });
          if (k === 'count') { const { n, pic } = countShapes('circle', ['oval', 'semi', 'tri', 'quad', 'hex']); return listQ('원은 모두 몇 개일까요?', [1, 2, 3, 4, 5], n, { visual: pic, hint: '길쭉하거나 반쪽인 모양은 원이 아니에요.' }); }
          const good = pick(['뾰족한 부분이 없어요.', '곧은 선이 없어요.', '어느 쪽에서 보아도 똑같이 동그래요.', '크기는 달라도 모양은 모두 같아요.']);
          return sent('원에 대한 설명으로 알맞은 것을 눌러요.', [good, ...shuffle(['뾰족한 부분이 있어요.', '곧은 선으로 둘러싸여 있어요.', '길쭉한 모양이에요.', '변이 3개 있어요.']).slice(0, 2)], good, { visual: card(M.flat('circle', pick(COLORS), 120)), hint: '원은 뾰족한 부분과 곧은 선이 없고 동그래요.' });
        },
      },
      polyAct('c2a2', 'tri', ['ctri', 'open3', 'quad', 'pent', 'semi'], '곧은 선 3개로 둘러싸인 도형이에요.'),
      polyAct('c2a3', 'quad', ['open4', 'tri', 'pent', 'oval', 'hex'], '곧은 선 4개로 둘러싸인 도형이에요.'),
      {
        id: 'c2a4', name: '오각형과 육각형', gen(i) {
          const k = ['pick5', 'pick6', 'sides', 'name', 'count'][i % 5], kind = k === 'pick5' ? 'pent' : k === 'pick6' ? 'hex' : pick(['pent', 'hex']), nm = N2[kind], def = `곧은 선 ${SIDES[kind]}개로 둘러싸인 도형이에요.`;
          if (k.startsWith('pick')) return picQ(`${nm}을 찾아 눌러요.`, shOpts(['quad', 'pent', 'hex']), kind, { hint: def });
          if (k === 'sides') return listQ(`${nm}의 변은 몇 개일까요?`, [3, 4, 5, 6], SIDES[kind], { visual: card(sh(kind, 170)), hint: '변을 하나씩 짚으며 세어 봐요.' });
          if (k === 'name') return wordQ('이 도형의 이름은 무엇일까요?', ['사각형', '오각형', '육각형'], nm, { visual: card(sh(kind, 170)), hint: '변이 5개이면 오각형, 6개이면 육각형이에요.' });
          const { n, pic } = countShapes(kind, ['circle', ...POLYS].filter(x => x !== kind)); return listQ(`${nm}은 모두 몇 개일까요?`, [1, 2, 3, 4, 5], n, { visual: pic, hint: def });
        },
      },
      {
        id: 'c2a5', name: '변과 꼭짓점', gen(i) {
          const k = ['sides', 'vertex', 'nameBy', 'same', 'most'][i % 5], kind = pick(POLYS), n = SIDES[kind], nm = N2[kind];
          if (k === 'sides' || k === 'vertex') return listQ(k === 'sides' ? '이 도형의 변은 몇 개일까요?' : '이 도형의 꼭짓점은 몇 개일까요?', [3, 4, 5, 6], n, { visual: card(sh(kind, 170)), hint: k === 'sides' ? '곧은 선을 하나씩 짚으며 세어 봐요.' : '뾰족한 점을 하나씩 짚으며 세어 봐요.' });
          if (k === 'nameBy') { const w = pick(['변', '꼭짓점']); return wordQ(`${w}이 ${n}개인 도형의 이름은 무엇일까요?`, POLYS.map(x => N2[x]), nm, { hint: '삼(3), 사(4), 오(5), 육(6)을 떠올려 봐요.' }); }
          if (k === 'same') return listQ(`${nm}은 변이 ${n}개예요. 꼭짓점은 몇 개일까요?`, [3, 4, 5, 6], n, { visual: card(sh(kind, 150)), hint: '변의 수와 꼭짓점의 수는 같아요.' });
          const ks = shuffle(POLYS).slice(0, 3), more = Math.random() < .5, want = (more ? Math.max : Math.min)(...ks.map(x => SIDES[x]));
          return picQ(more ? '변이 가장 많은 도형을 눌러요.' : '변이 가장 적은 도형을 눌러요.', shOpts(ks), ks.find(x => SIDES[x] === want), { hint: '도형마다 변이 몇 개인지 세어 봐요.' });
        },
      },
      {
        id: 'c2a6', name: '도형 이름 맞히기', gen(i, ctx) {
          const kind = fresh(ctx, ['circle', ...POLYS]), nm = N2[kind], ALLK = ['circle', ...POLYS];
          if (i % 2 === 1) return picQ(`${nm}을 찾아 눌러요.`, shOpts([kind, ...shuffle(ALLK.filter(x => x !== kind)).slice(0, 3)], 112), kind, { hint: kind === 'circle' ? '뾰족한 부분이 없이 동그란 도형이에요.' : `변이 ${SIDES[kind]}개인 도형이에요.` });
          return wordQ('이 도형의 이름은 무엇일까요?', [nm, ...shuffle(ALLK.filter(x => x !== kind)).slice(0, 2).map(x => N2[x])], nm, { visual: card(sh(kind, 170)), hint: kind === 'circle' ? '뾰족한 부분이 없이 동그란 도형이에요.' : `변이 ${SIDES[kind]}개예요.` });
        },
      },
      {
        id: 'c2a7', name: '쌓기나무 세기', gen(i) {
          // 두 줄일 때는 가려져서 안 보이는 쌓기나무가 없게 한다 (앞에 쌓기나무가 있는 칸의 뒷줄은 1층)
          const two = i % 5 >= 3, cn = R(3, 4); let front; do { front = Array.from({ length: cn }, () => R(0, 1)); } while (!front.some(Boolean) || front.every(Boolean));
          const back = Array.from({ length: cn }, (_, c) => (two ? (front[c] ? 1 : R(1, 2)) : R(1, i % 5 === 0 ? 2 : 3)));
          const hs = two ? [back, front] : [back], total = hs.flat().reduce((s, v) => s + v, 0);
          return numQ('쌓기나무는 모두 몇 개일까요?', total, { min: 2, max: total + 4, visual: card(M.cubes(hs, 58)), hint: two ? '뒷줄과 앞줄로 나누어 세어 봐요.' : '한 줄씩 위로 쌓인 개수를 세어 더해요.' });
        },
      },
      {
        id: 'c2a8', name: '쌓은 모양 알아보기', gen(i) {
          const k = ['floor1', 'floor2', 'tallest', 'floor3', 'total'][i % 5]; let hs;
          do { hs = Array.from({ length: R(3, 5) }, () => R(1, 3)); } while (!hs.includes(2) && !hs.includes(3) || (k === 'floor3' && !hs.includes(3)) || (k === 'tallest' && hs.filter(v => v === Math.max(...hs)).length > 2));
          const at = z => hs.filter(v => v >= z).length, total = hs.reduce((s, v) => s + v, 0), pic = card(M.cubes([hs], 58));
          if (k === 'tallest') return listQ('가장 높이 쌓은 곳은 몇 층일까요?', [1, 2, 3, 4], Math.max(...hs), { visual: pic, hint: '가장 높은 줄의 쌓기나무를 아래부터 세어 봐요.' });
          if (k === 'total') return numQ('똑같은 모양으로 쌓으려면 쌓기나무가 몇 개 필요할까요?', total, { min: 2, max: total + 4, visual: pic, hint: '쌓기나무를 모두 세어 봐요.' });
          const z = k === 'floor1' ? 1 : k === 'floor2' ? 2 : 3;
          return listQ(`${z}층에 있는 쌓기나무는 몇 개일까요?`, [1, 2, 3, 4, 5], at(z), { visual: pic, hint: `아래에서부터 ${z}번째 줄에 있는 쌓기나무를 세어요.` });
        },
      },
    ],
  };

  /* ===== 3단계: 덧셈과 뺄셈 — 받아올림과 받아내림 ===== */
  const add1 = () => { const a0 = R(2, 9); return [R(1, 8) * 10 + a0, R(11 - a0, 9)]; };                                   // 두 자리 + 한 자리
  const add2 = () => { const a0 = R(2, 9), a1 = R(1, 7); return [a1 * 10 + a0, R(1, 8 - a1) * 10 + R(11 - a0, 9)]; };      // 일의 자리에서 받아올림
  const add3 = both => { const a1 = R(1, 9); if (both) { const a0 = R(2, 9); return [a1 * 10 + a0, R(Math.max(1, 9 - a1), 9) * 10 + R(11 - a0, 9)]; } const a0 = R(1, 8); return [a1 * 10 + a0, R(10 - a1, 9) * 10 + R(1, 9 - a0)]; }; // 합이 100보다 큼
  const sub1 = () => { const a0 = R(0, 8); return [R(2, 9) * 10 + a0, R(a0 + 1, 9)]; };                                      // 두 자리 − 한 자리
  const sub2 = () => { const a0 = R(0, 8), a1 = R(2, 9); return [a1 * 10 + a0, R(1, a1 - 1) * 10 + R(a0 + 1, 9)]; };        // 두 자리 − 두 자리
  const rodsOf = n => M.rods(Math.floor(n / 10), n % 10, 13);
  const withRods = (a, sym, b) => M.stack(`<div class="story">${rodsOf(a)}<b>${sym}</b>${rodsOf(b)}</div>`, M.expr(a, sym, b, '=', '?'));
  const upHint = '일의 자리 합이 10이거나 10보다 크면 십의 자리로 1을 올려요.', downHint = '일의 자리끼리 뺄 수 없으면 십의 자리에서 10을 받아내려요.';
  const c3 = {
    id: 'c3', name: '덧셈과 뺄셈', color: '#ffb24d', icon: 'cupcake',
    acts: [
      { id: 'c3a1', name: '두 자리 + 한 자리', gen(i) { const [a, b] = add1(); return calcQ(a, '+', b, { visual: i % 5 < 2 ? withRods(a, '+', b) : 0, vert: i % 5 >= 3, hint: upHint }); } },
      { id: 'c3a2', name: '두 자리 + 두 자리', gen(i) { const [a, b] = add2(); return calcQ(a, '+', b, { visual: i % 5 === 0 ? withRods(a, '+', b) : 0, vert: i % 5 >= 2, hint: upHint }); } },
      { id: 'c3a3', name: '합이 100보다 큰 덧셈', gen(i) { const [a, b] = add3(i % 5 >= 3); return calcQ(a, '+', b, { vert: i % 5 >= 1, digits: 3, hint: '십의 자리에서 받아올림한 1은 백의 자리에 써요.' }); } },
      {
        id: 'c3a4', name: '두 자리 − 한 자리', gen(i) {
          if (i % 5 >= 3) { const a = R(3, 9) * 10, b = R(1, a / 10 - 1) * 10 + R(1, 9); return calcQ(a, '-', b, { vert: true, hint: downHint }); }
          const [a, b] = sub1(); return calcQ(a, '-', b, { visual: i % 5 === 0 ? M.stack(rodsOf(a), M.expr(a, '−', b, '=', '?')) : 0, vert: i % 5 === 2, hint: downHint });
        },
      },
      { id: 'c3a5', name: '두 자리 − 두 자리', gen(i) { const [a, b] = sub2(); return calcQ(a, '-', b, { visual: i % 5 === 0 ? M.stack(rodsOf(a), M.expr(a, '−', b, '=', '?')) : 0, vert: i % 5 >= 2, hint: downHint }); } },
      {
        id: 'c3a6', name: '세 수의 계산', gen(i) {
          const k = ['+-', '-+', '++', '--', '+-'][i % 5]; let a, b, c;
          if (k === '+-') { a = R(15, 60); b = R(5, 30); c = R(3, Math.min(30, a + b - 1)); } else if (k === '-+') { a = R(30, 90); b = R(5, a - 5); c = R(5, 30); } else if (k === '++') { a = R(11, 35); b = R(11, 35); c = R(11, 35); } else { a = R(50, 95); b = R(5, 25); c = R(5, 20); }
          const s = { '+': 1, '-': -1 }, mid = a + s[k[0]] * b, ans = mid + s[k[1]] * c, sym = { '+': '+', '-': '−' };
          return padQ('앞에서부터 차례로 계산해요.', ans, { digits: 3, visual: M.expr(a, sym[k[0]], b, sym[k[1]], c, '=', '?'), eq: `${a}${k[0]}${b}${k[1]}${c}`, hint: `${a} ${sym[k[0]]} ${b} = ${mid}, 여기${k[1] === '+' ? `에 ${jn(c, '을', '를')} 더해요` : `에서 ${jn(c, '을', '를')} 빼요`}.` });
        },
      },
      {
        id: 'c3a7', name: '덧셈과 뺄셈의 관계', gen(i) {
          const k = ['toSub', 'toAdd', 'boxAdd', 'boxSub', 'boxFirst'][i % 5], [a, b] = i % 2 ? add2() : add1(), c = a + b;
          if (k === 'toSub') return padQ('덧셈식을 뺄셈식으로 나타냈어요. □ 안에 알맞은 수를 써요.', b, { visual: lines(line(a, '+', b, '=', c), line(c, '−', a, '=', '?')), eq: `${c}-${a}`, hint: `${jn(a, '과', '와')} 더해서 ${jn(c, '이', '가')} 되는 수예요.` });
          if (k === 'toAdd') return padQ('뺄셈식을 덧셈식으로 나타냈어요. □ 안에 알맞은 수를 써요.', c, { digits: 3, visual: lines(line(c, '−', b, '=', a), line(a, '+', b, '=', '?')), eq: `${a}+${b}`, hint: '뺄셈식에서 가장 큰 수가 덧셈식의 합이 돼요.' });
          if (k === 'boxAdd') return padQ(BOXW, b, { visual: M.expr(a, '+', '?', '=', c), eq: `${a}+${b}=${c}`, hint: `${c} − ${jn(a, '을', '를')} 계산하면 □를 구할 수 있어요.` });
          if (k === 'boxSub') return padQ(BOXW, b, { visual: M.expr(c, '−', '?', '=', a), eq: `${c}-${b}=${a}`, hint: `${c} − ${jn(a, '을', '를')} 계산하면 □를 구할 수 있어요.` });
          return padQ(BOXW, c, { digits: 3, visual: M.expr('?', '−', b, '=', a), eq: `${c}-${b}=${a}`, hint: `${a} + ${jn(b, '을', '를')} 계산하면 □를 구할 수 있어요.` });
        },
      },
      {
        id: 'c3a8', name: '덧셈과 뺄셈 이야기', gen(i) {
          if (i % 5 === 4) { const a = R(20, 60), b = R(5, a - 10), c = R(5, 30); return padQ(`사탕 ${a}개 중에서 ${b}개를 먹고 ${c}개를 더 샀어요. 사탕은 몇 개일까요?`, a - b + c, { digits: 3, visual: M.expr(a, '−', b, '+', c, '=', '?'), eq: `${a}-${b}+${c}`, hint: '먹은 것은 빼고, 더 산 것은 더해요.' }); }
          if (i % 2 === 0) {
            const [a, b] = add2(), [say, x, y] = pick([[`운동장에 남학생 ${a}명, 여학생 ${b}명이 있어요. 모두 몇 명일까요?`, '남학생', '여학생'], [`줄넘기를 어제 ${a}번, 오늘 ${b}번 했어요. 모두 몇 번 했을까요?`, '어제', '오늘'], [`과수원에서 사과 ${a}개와 배 ${b}개를 땄어요. 모두 몇 개일까요?`, '사과', '배']]);
            return padQ(say, a + b, { digits: 3, visual: labels([[x, a], [y, b]]), eq: `${a}+${b}`, hint: `${a} 더하기 ${jn(b, '을', '를')} 계산해요.` });
          }
          const [a, b] = sub2(), [say, x, y] = pick([[`색종이 ${a}장 중에서 ${b}장을 썼어요. 남은 색종이는 몇 장일까요?`, '처음', '쓴 것'], [`버스에 ${a}명이 타고 있었는데 ${b}명이 내렸어요. 몇 명이 남았을까요?`, '처음', '내린 사람'], [`동화책은 ${a}쪽, 만화책은 ${b}쪽이에요. 동화책은 몇 쪽 더 많을까요?`, '동화책', '만화책']]);
          return padQ(say, a - b, { visual: labels([[x, a], [y, b]]), eq: `${a}-${b}`, hint: `${a} 빼기 ${jn(b, '을', '를')} 계산해요.` });
        },
      },
    ],
  };

  /* ===== 4단계: 길이 재기 ===== */
  const GUESS = [['연필의 길이', '약 15 cm', '약 150 cm'], ['지우개의 길이', '약 4 cm', '약 40 cm'], ['필통의 길이', '약 20 cm', '약 2 cm'], ['수학책 긴 쪽의 길이', '약 30 cm', '약 3 cm'], ['엄지손톱의 너비', '약 1 cm', '약 10 cm'], ['숟가락의 길이', '약 20 cm', '약 200 cm'], ['크레파스의 길이', '약 8 cm', '약 80 cm'], ['젓가락의 길이', '약 20 cm', '약 2 cm'], ['색연필의 길이', '약 17 cm', '약 170 cm']];
  const c4 = {
    id: 'c4', name: '길이 재기', color: '#7ccf8a', icon: 'flower',
    acts: [
      {
        id: 'c4a1', name: '여러 가지 단위로 재기', gen(i) {
          const c = pick(COLORS);
          if (i % 5 >= 3) { const m = pick([1, 2]), pic = card(M.stack(M.unitRow(4 * m, 'clip', c), M.unitRow(3 * m, 'eraser', c))); return i % 5 === 3 ? wordQ('같은 색 테이프를 재었어요. 더 여러 번 잰 것은 무엇일까요?', ['클립', '지우개'], '클립', { visual: pic, hint: `클립으로 ${4 * m}번, 지우개로 ${3 * m}번이에요.` }) : wordQ('같은 길이를 잴 때, 단위가 짧을수록 재는 횟수는 어떨까요?', ['많아져요', '적어져요', '똑같아요'], '많아져요', { visual: pic, hint: '짧은 클립으로 잴 때 더 여러 번 재었어요.' }); }
          const kind = i % 2 ? 'eraser' : 'clip', n = R(2, kind === 'clip' ? 8 : 6);
          return numQ(`색 테이프의 길이는 ${kind === 'clip' ? '클립으로' : '지우개로'} 몇 번일까요?`, n, { min: 1, max: 9, visual: card(M.unitRow(n, kind, c)), hint: `${kind === 'clip' ? '클립' : '지우개'}의 수를 세어 봐요.` });
        },
      },
      {
        id: 'c4a2', name: '1 cm 알기', gen(i) {
          const n = R(2, 9), k = ['times', 'read', 'mark', 'write', 'times'][i % 5];
          if (k === 'read') return wordQ(`${n} cm는 어떻게 읽을까요?`, [`${n} 센티미터`, `${n} 미터`, `${n} 그램`], `${n} 센티미터`, { visual: big(`${n} cm`).replace('bignum', 'bignum word'), hint: 'cm는 센티미터라고 읽어요.' });
          if (k === 'mark') return wordQ('자에서 큰 눈금 한 칸의 길이는 얼마일까요?', ['1 cm', '10 cm', '100 cm'], '1 cm', { visual: card(M.ruler(6)), hint: '숫자가 1씩 커지는 큰 눈금 한 칸이 1 cm예요.' });
          return (k === 'write' ? padQ : (s, a, o) => numQ(s, a, Object.assign({ min: 1, max: 10 }, o)))(`1 cm가 ${n}번이면 몇 cm일까요?`, n, { visual: card(M.ruler(Math.max(n, 6), 0, n, pick(COLORS))), hint: `1 cm가 ${n}번이면 ${n} cm예요.` });
        },
      },
      { id: 'c4a3', name: '자로 길이 재기', gen() { const n = R(2, 11); return padQ('색 테이프의 길이는 몇 cm일까요?', n, { visual: M.ruler(Math.min(12, n + R(1, 2)), 0, n, pick(COLORS)), hint: '한쪽 끝이 눈금 0에 있어요. 다른 쪽 끝의 눈금을 읽어요.' }); } },
      { id: 'c4a4', name: '눈금 사이의 길이', gen() { const a = R(1, 5), len = R(2, 6), b = a + len; return padQ('색 테이프의 길이는 몇 cm일까요?', len, { visual: M.ruler(Math.min(12, b + 1), a, b, pick(COLORS)), eq: `${b}-${a}`, hint: `${a}부터 ${b}까지 1 cm가 몇 번 들어가는지 세어 봐요.` }); } },
      { id: 'c4a5', name: '약 몇 cm', gen() { const n = R(2, 10), off = pick([-0.3, -0.2, 0.2, 0.3]); return numQ('색 테이프의 길이는 약 몇 cm일까요?', n, { min: 1, max: 12, visual: M.ruler(Math.min(12, n + 2), 0, n + off, pick(COLORS)), hint: `끝이 ${n}에 가장 가까워요. 약 ${n} cm라고 해요.` }); } },
      {
        id: 'c4a6', name: '길이 비교하기', gen(i) {
          const k = ['long3', 'diff', 'short3', 'sum', 'diff'][i % 5], [a, b] = distinct(2, 3, 12).sort((x, y) => y - x);
          if (k === 'sum') return padQ('두 색 테이프를 겹치지 않게 이으면 모두 몇 cm일까요?', a + b, { visual: M.tapeJoin(a, b), eq: `${a}+${b}`, hint: `${a} + ${jn(b, '을', '를')} 계산해요.` });
          if (k === 'diff') { const red = Math.random() < .5, pic = M.tapes(red ? [['빨강', a, '#ff8fb0'], ['파랑', b, '#7fb8ff']] : [['빨강', b, '#ff8fb0'], ['파랑', a, '#7fb8ff']]); return padQ(`${red ? '빨간' : '파란'} 색 테이프가 몇 cm 더 길까요?`, a - b, { visual: pic, eq: `${a}-${b}`, hint: `${a} − ${jn(b, '을', '를')} 계산해요.` }); }
          const ls = distinct(3, 3, 12), longer = k === 'long3', cs = ['#ff8fb0', '#ffd84d', '#7fb8ff'], want = (longer ? Math.max : Math.min)(...ls);
          return { say: longer ? '가장 긴 색 테이프를 눌러요.' : '가장 짧은 색 테이프를 눌러요.', kind: 'choice', layout: 'words', options: ['가', '나', '다'].map(w => ({ label: w, value: w })), answer: ['가', '나', '다'][ls.indexOf(want)], visual: card(M.tapes(ls.map((v, j) => [['가', '나', '다'][j], v, cs[j]]))), hint: 'cm 앞의 수가 클수록 길어요.' };
        },
      },
      {
        id: 'c4a7', name: '길이 어림하기', gen(i, ctx) {
          const [what, good, bad] = GUESS[fresh(ctx, GUESS.map((_, j) => j))];
          return wordQ(`${what}로 알맞은 것을 눌러요.`, [good, bad], good, { visual: card(M.ruler(10), '자의 길이: 10 cm'), hint: '10 cm 자와 견주어 생각해 봐요.' });
        },
      },
      {
        id: 'c4a8', name: '길이 이야기', gen(i) {
          const k = ['cut', 'join', 'span', 'diff', 'twice'][i % 5];
          if (k === 'span') { const n = R(2, 6); return padQ(`한 뼘이 약 10 cm예요. ${n}뼘인 책상의 길이는 약 몇 cm일까요?`, n * 10, { visual: M.expr(...Array.from({ length: n }, () => 10).join(' + ').split(' '), '=', '?').replace('class="eq"', n > 4 ? 'class="eq sm"' : 'class="eq"'), eq: Array.from({ length: n }, () => 10).join('+'), hint: `10을 ${n}번 더해요.` }); }
          if (k === 'twice') { const a = R(12, 45); return padQ(`길이가 ${a} cm인 막대 2개를 겹치지 않게 이으면 몇 cm일까요?`, a * 2, { digits: 3, visual: M.expr(a, '+', a, '=', '?'), eq: `${a}+${a}`, hint: `${a} + ${jn(a, '을', '를')} 계산해요.` }); }
          if (k === 'join') { const [a, b] = add2(); return padQ(`${a} cm 테이프와 ${b} cm 테이프를 겹치지 않게 이었어요. 모두 몇 cm일까요?`, a + b, { digits: 3, visual: M.expr(a, '+', b, '=', '?'), eq: `${a}+${b}`, hint: `${a} + ${jn(b, '을', '를')} 계산해요.` }); }
          const [a, b] = sub2();
          return padQ(k === 'cut' ? `${a} cm인 리본에서 ${b} cm를 잘라 썼어요. 남은 리본은 몇 cm일까요?` : `빨간 끈은 ${a} cm, 파란 끈은 ${b} cm예요. 빨간 끈이 몇 cm 더 길까요?`, a - b, { visual: M.expr(a, '−', b, '=', '?'), eq: `${a}-${b}`, hint: `${a} − ${jn(b, '을', '를')} 계산해요.` });
        },
      },
    ],
  };

  /* ===== 5단계: 분류하기 ===== */
  const CN = ['분홍색', '노란색', '파란색', '초록색', '보라색', '주황색'], SK = ['circle', 'tri', 'quad'];
  const VAGUE = ['예쁜 것과 예쁘지 않은 것', '좋아하는 것과 싫어하는 것', '멋있는 것과 멋없는 것', '재미있는 것과 재미없는 것', '편한 것과 불편한 것'];
  const combo = () => shuffle(pick([[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4], [2, 3, 5], [1, 4, 5], [2, 2, 4], [3, 3, 2]]));
  // 색 3가지 · 모양 3가지로 된 도형 카드. by = 'color' 또는 'shape' 의 개수를 ns 로 맞춘다
  const cards = (by, ns) => { const ci = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 3), items = []; ns.forEach((n, j) => { for (let q = 0; q < n; q++) items.push(by === 'color' ? { c: ci[j], s: pick(SK) } : { c: pick(ci), s: SK[j] }); }); return { ci, items: shuffle(items) }; };
  const drawItem = (it, size = 84) => M.flat(it.s, COLORS[it.c], size);
  const THEMES = [['과일', ['사과', '귤', '포도', '딸기', '수박']], ['색깔', ['빨강', '노랑', '파랑', '초록', '보라']], ['운동', ['축구', '줄넘기', '수영', '달리기', '피구']], ['동물', ['강아지', '고양이', '토끼', '햄스터', '거북']], ['간식', ['과자', '떡', '빵', '과일', '젤리']]];
  const survey = (n = 4, lo = 2, hi = 9) => { const [topic, all] = pick(THEMES), cats = shuffle(all).slice(0, n); return { topic, cats, vals: distinct(n, lo, hi) }; };
  const surveyTable = (sv, o = {}) => M.table([[sv.topic, ...sv.cats, ...(o.total != null ? ['합계'] : [])], ['학생 수(명)', ...sv.vals.map((v, j) => (j === o.blank ? '?' : v)), ...(o.total != null ? [o.total] : [])]]);
  // 표·그래프를 보고 묻는 물음들
  const readQ = (k, sv, visual) => {
    const { topic, cats, vals } = sv, mx = Math.max(...vals), mn = Math.min(...vals);
    if (k === 'most' || k === 'least') return wordQ(`가장 ${k === 'most' ? '많은' : '적은'} 학생이 좋아하는 ${jo(topic, '은', '는')} 무엇일까요?`, cats, cats[vals.indexOf(k === 'most' ? mx : mn)], { visual, hint: `학생 수가 가장 ${k === 'most' ? '큰' : '작은'} 것을 찾아봐요.` });
    if (k === 'total') { const sum = vals.reduce((s, v) => s + v, 0); return padQ('조사한 학생은 모두 몇 명일까요?', sum, { visual, eq: vals.join('+'), hint: `${vals.slice(0, -1).join(' + ')} + ${jn(vals[vals.length - 1], '을', '를')} 계산해요.` }); }
    if (k === 'diff') { const [p, q] = shuffle(cats.map((_, j) => j)).slice(0, 2).sort((x, y) => vals[y] - vals[x]); return padQ(`${jo(cats[p], '을', '를')} 좋아하는 학생은 ${jo(cats[q], '을', '를')} 좋아하는 학생보다 몇 명 더 많을까요?`, vals[p] - vals[q], { visual, eq: `${vals[p]}-${vals[q]}`, hint: `${vals[p]} − ${jn(vals[q], '을', '를')} 계산해요.` }); }
    const j = R(0, cats.length - 1); return numQ(`${jo(cats[j], '을', '를')} 좋아하는 학생은 몇 명일까요?`, vals[j], { min: 1, max: 12, visual, hint: `${cats[j]} 칸을 찾아 수를 읽어요.` });
  };
  const c5 = {
    id: 'c5', name: '분류하기', color: '#b79cff', icon: 'butterfly',
    acts: [
      {
        id: 'c5a1', name: '분류 기준 알기', gen(i) {
          const { items } = cards('color', combo()), pic = M.scatterOf(items.map(it => drawItem(it))), clear = ['색깔', '모양'], vague = shuffle(VAGUE);
          if (i % 2 === 0) { const good = pick(clear); return wordQ('누가 분류해도 결과가 같은 기준을 눌러요.', [good, vague[0], vague[1]], good, { visual: pic, hint: '사람마다 생각이 다르면 분명한 기준이 아니에요.' }); }
          return wordQ('분류 기준으로 알맞지 않은 것을 눌러요.', [...clear, vague[0]], vague[0], { visual: pic, hint: '사람마다 결과가 달라지는 기준을 찾아봐요.' });
        },
      },
      { id: 'c5a2', name: '색깔로 분류하기', gen() { const ns = combo(), { ci, items } = cards('color', ns), j = R(0, 2); return listQ(`색깔에 따라 분류해요. ${CN[ci[j]]} 도형은 몇 개일까요?`, [1, 2, 3, 4, 5], ns[j], { visual: M.scatterOf(items.map(it => drawItem(it))), hint: `모양은 달라도 ${CN[ci[j]]}이면 모두 세어요.` }); } },
      { id: 'c5a3', name: '모양으로 분류하기', gen() { const ns = combo(), { items } = cards('shape', ns), j = R(0, 2); return listQ(`모양에 따라 분류해요. ${N2[SK[j]]}은 몇 개일까요?`, [1, 2, 3, 4, 5], ns[j], { visual: M.scatterOf(items.map(it => drawItem(it))), hint: `색깔은 달라도 ${N2[SK[j]]}이면 모두 세어요.` }); } },
      {
        id: 'c5a4', name: '종류에 따라 분류하기', gen() {
          const ns = combo(), ks = shuffle(IK).slice(0, 3), j = R(0, 2), ic = IC[ks[j]];
          return listQ(`종류에 따라 분류해요. ${jo(ic.name, '은', '는')} 몇 ${ic.unit}일까요?`, [1, 2, 3, 4, 5], ns[j], { visual: M.scatterOf(shuffle(ks.flatMap((k, q) => Array.from({ length: ns[q] }, () => M.icon(k, 84))))), hint: `${ic.name}만 골라서 하나씩 세어 봐요.` });
        },
      },
      {
        id: 'c5a5', name: '가장 많은 것, 적은 것', gen(i) {
          const ns = shuffle(pick([[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4], [2, 3, 5], [1, 4, 5]])), ks = shuffle(GAE).slice(0, 3), pic = M.scatterOf(shuffle(ks.flatMap((k, q) => Array.from({ length: ns[q] }, () => M.icon(k, 84)))));
          if (i % 5 >= 3) { const [p, q] = [0, 1, 2].sort((x, y) => ns[y] - ns[x]); return listQ(`${jo(IC[ks[p]].name, '은', '는')} ${IC[ks[q]].name}보다 몇 개 더 많을까요?`, [1, 2, 3, 4], ns[p] - ns[q], { visual: pic, eq: `${ns[p]}-${ns[q]}`, hint: `${IC[ks[p]].name} ${ns[p]}개, ${IC[ks[q]].name} ${ns[q]}개예요.` }); }
          const most = i % 2 === 0, want = (most ? Math.max : Math.min)(...ns);
          return picQ(most ? '가장 많은 것을 눌러요.' : '가장 적은 것을 눌러요.', ks.map(k => ({ html: card(M.icon(k, 92), IC[k].name), value: k })), ks[ns.indexOf(want)], { visual: pic, hint: '종류별로 세어서 수를 비교해요.' });
        },
      },
      { id: 'c5a6', name: '분류한 결과 읽기', gen(i) { const sv = survey(); return readQ(['value', 'most', 'total', 'least', 'diff'][i % 5], sv, surveyTable(sv)); } },
      {
        id: 'c5a7', name: '두 가지 기준으로 분류하기', gen() {
          const { ci, items } = cards('color', combo()), c = pick(ci), s = pick(SK), n = items.filter(it => it.c === c && it.s === s).length;
          return listQ(`${CN[c]}이면서 ${N2[s]}인 것은 몇 개일까요?`, [0, 1, 2, 3, 4, 5], n, { visual: M.scatterOf(items.map(it => drawItem(it))), hint: `먼저 ${CN[c]}을 찾고, 그중에서 ${N2[s]}만 세어요.` });
        },
      },
      {
        id: 'c5a8', name: '잘못 분류한 것 찾기', gen(i) {
          const byColor = i % 2 === 0, [c1x, c2x] = shuffle([0, 1, 2, 3, 4, 5]), [s1, s2] = shuffle(SK), n = R(4, 5), odd = R(0, n - 1);
          const items = Array.from({ length: n }, (_, j) => (byColor ? { c: j === odd ? c2x : c1x, s: pick(SK) } : { c: pick([c1x, c2x, (c1x + 3) % 6]), s: j === odd ? s2 : s1 }));
          return picQ(`${byColor ? '색깔' : '모양'}이 같은 것끼리 모았어요. 잘못 들어간 것을 눌러요.`, items.map((it, j) => ({ html: drawItem(it, 104), value: j })), odd, { hint: byColor ? `${CN[c1x]}이 아닌 것을 찾아봐요.` : `${N2[s1]}이 아닌 것을 찾아봐요.` });
        },
      },
    ],
  };

  /* ===== 6단계: 곱셈 ===== */
  const skip = (a, n) => Array.from({ length: n }, (_, j) => a * (j + 1)).join(', ');
  const grp = (n, a) => (n * a <= 30 ? M.groups(n, a, pick(GAE)) : card(M.dotArray(n, a)));
  const c6 = {
    id: 'c6', name: '곱셈', color: '#ff9a4d', icon: 'berry',
    acts: [
      { id: 'c6a1', name: '묶어 세기', gen(i) { const a = i % 5 === 0 ? 2 : R(2, 5), n = R(2, 5); return padQ(`${a}개씩 묶어 세어 봐요. 모두 몇 개일까요?`, a * n, { visual: M.groups(n, a, pick(GAE)), eq: `${a}*${n}`, hint: `${a}씩 뛰어 세어요: ${skip(a, n)}` }); } },
      {
        id: 'c6a2', name: '몇씩 몇 묶음', gen(i) {
          const a = R(2, 6), n = R(2, 5), k = ['groups', 'each', 'total', 'groups', 'total'][i % 5], pic = M.groups(n, a, pick(GAE));
          if (k === 'groups') return numQ(`${a}씩 몇 묶음일까요?`, n, { min: 1, max: 7, visual: pic, hint: '접시가 몇 개인지 세어 봐요.' });
          if (k === 'each') return numQ(`몇 개씩 ${n}묶음일까요?`, a, { min: 1, max: 8, visual: pic, hint: '한 접시에 몇 개씩 있는지 세어 봐요.' });
          return padQ(`${a}씩 ${n}묶음은 모두 몇 개일까요?`, a * n, { visual: pic, eq: `${a}*${n}`, hint: `${a}씩 뛰어 세어요: ${skip(a, n)}` });
        },
      },
      {
        id: 'c6a3', name: '뛰어 세기', gen(i) {
          const a = [2, 5, 3, 4, R(6, 9)][i % 5], seq = [1, 2, 3, 4, 5].map(j => a * j), b = i % 5 < 2 ? 4 : R(1, 3);
          return numQ(`${a}씩 뛰어 세고 있어요. 빈칸에 알맞은 수는 무엇일까요?`, seq[b], { min: 1, max: 60, near: [a, -a], visual: M.numCards(seq.map((v, j) => (j === b ? null : v))), hint: `앞의 수에 ${jn(a, '을', '를')} 더해요.` });
        },
      },
      {
        id: 'c6a4', name: '몇의 몇 배', gen(i) {
          const k = ['times', 'howmany', 'bar', 'times', 'howmany'][i % 5];
          if (k === 'bar') { const a = R(2, 4), n = R(2, 5); return numQ('나의 길이는 가의 길이의 몇 배일까요?', n, { min: 1, max: 7, visual: `<div class="pair col"><div><em>가</em>${M.unitBar(a, a, '#ff8fb0')}</div><div><em>나</em>${M.unitBar(a * n, a, '#7fb8ff')}</div></div>`, hint: `가를 ${n}번 이어 붙이면 나와 같아요.` }); }
          const a = R(2, 7), n = R(2, 5);
          if (k === 'times') return padQ(`${a}의 ${n}배는 얼마일까요?`, a * n, { visual: grp(n, a), eq: `${a}*${n}`, hint: `${a}씩 ${n}묶음이에요. ${skip(a, n)}` });
          return numQ(`${jn(a * n, '은', '는')} ${a}의 몇 배일까요?`, n, { min: 1, max: 7, visual: card(M.dotArray(n, a)), hint: `${a}씩 ${n}묶음이에요.` });
        },
      },
      {
        id: 'c6a5', name: '곱셈식 알기', gen(i) {
          const a = R(2, 7), n = R(3, 5), k = ['toMul', 'read', 'fromAdd', 'pickAdd', 'fromAdd'][i % 5], rep = m => Array.from({ length: m }, () => a).join(' + ');
          if (k === 'toMul') return wordQ(`${a}씩 ${n}묶음을 곱셈식으로 나타낸 것을 눌러요.`, [`${a} × ${n}`, `${a} + ${n}`, `${a} × ${n + 1}`], `${a} × ${n}`, { visual: grp(n, a), hint: `${a}씩 ${n}묶음은 ${a}의 ${n}배예요.` });
          if (k === 'read') return wordQ(`${a} × ${jn(n, '은', '는')} 어떻게 읽을까요?`, [`${a} 곱하기 ${n}`, `${a} 더하기 ${n}`, `${a} 빼기 ${n}`], `${a} 곱하기 ${n}`, { visual: M.expr(a, '×', n), hint: '×는 곱하기라고 읽어요.' });
          if (k === 'pickAdd') return sent(`${a} × ${jn(n, '과', '와')} 같은 덧셈식을 눌러요.`, [rep(n), rep(n - 1), rep(n + 1)], rep(n), { visual: M.expr(a, '×', n), hint: `${jn(a, '을', '를')} ${n}번 더한 식을 찾아봐요.` });
          return digQ(BOX, n, { visual: M.expr(...rep(n).split(' '), '=', a, '×', '?').replace('class="eq"', n > 3 ? 'class="eq sm"' : 'class="eq"'), eq: `${Array.from({ length: n }, () => a).join('+')}=${a}*${n}`, hint: `${jn(a, '을', '를')} 몇 번 더했는지 세어 봐요.` });
        },
      },
      {
        id: 'c6a6', name: '곱셈식으로 나타내기', gen(i) {
          const a = R(2, 9), n = R(2, 5);
          if (i % 5 === 2 || i % 5 === 4) return digQ(BOX, n, { visual: M.stack(M.dotArray(n, a), M.expr(a, '×', '?', '=', a * n)), eq: `${a}*${n}=${a * n}`, hint: `${a}개씩 몇 줄인지 세어 봐요.` });
          return calcQ(a, '*', n, { say: `한 줄에 ${a}개씩 ${n}줄이에요. □ 안에 알맞은 수를 써요.`, visual: M.stack(M.dotArray(n, a), M.expr(a, '×', n, '=', '?')), hint: `${a}씩 뛰어 세어요: ${skip(a, n)}` });
        },
      },
      {
        id: 'c6a7', name: '곱셈 이야기', gen(i) {
          const n = R(2, 5), [say, a] = [
            () => { const a = R(2, 8); return [`한 접시에 사과가 ${a}개씩 있어요. ${n}접시에는 모두 몇 개일까요?`, a]; },
            () => [`세발자전거 ${n}대의 바퀴는 모두 몇 개일까요?`, 3],
            () => { const a = R(2, 9); return [`한 상자에 연필이 ${a}자루씩 있어요. ${n}상자에는 모두 몇 자루일까요?`, a]; },
            () => [`의자 한 개의 다리는 4개예요. 의자 ${n}개의 다리는 모두 몇 개일까요?`, 4],
            () => { const a = R(2, 7); return [`꽃병 ${n}개에 꽃을 ${a}송이씩 꽂았어요. 꽃은 모두 몇 송이일까요?`, a]; }][i % 5]();
          return padQ(say, a * n, { visual: M.expr(a, '×', n, '=', '?'), eq: `${a}*${n}`, hint: `${a}씩 ${n}묶음이에요. ${skip(a, n)}` });
        },
      },
      {
        id: 'c6a8', name: '여러 가지 곱셈식', gen(i) {
          const k = ['array', 'swap', 'which', 'array', 'swap'][i % 5];
          if (k === 'which') { const [t, good] = pick([[12, ['2 × 6', '3 × 4', '4 × 3', '6 × 2']], [18, ['2 × 9', '3 × 6', '6 × 3']], [16, ['2 × 8', '4 × 4', '8 × 2']], [24, ['3 × 8', '4 × 6', '6 × 4']], [20, ['4 × 5', '5 × 4']]]), g = pick(good); const bad = () => { for (; ;) { const p = R(2, 9), q = R(2, 9); if (p * q !== t && Math.abs(p * q - t) <= 8) return `${p} × ${q}`; } }, bs = new Set(); while (bs.size < 2) bs.add(bad()); return wordQ(`${jn(t, '을', '를')} 나타내는 곱셈식을 눌러요.`, [g, ...bs], g, { hint: '곱셈식을 하나씩 계산해 봐요.' }); }
          const [r, c] = distinct(2, 2, 6);
          if (k === 'swap') return wordQ(`${c} × ${jn(r, '과', '와')} 계산한 값이 같은 곱셈식을 눌러요.`, [`${r} × ${c}`, `${r} × ${c + 1}`, `${r + 1} × ${c}`], `${r} × ${c}`, { visual: card(M.dotArray(r, c)), hint: '곱하는 두 수의 순서를 바꾸어도 곱은 같아요.' });
          return padQ('모두 몇 개일까요? 곱셈식으로 구해 봐요.', r * c, { visual: M.stack(M.dotArray(r, c), M.expr(c, '×', r, '=', '?')), eq: `${c}*${r}`, hint: `${c}씩 뛰어 세어요: ${skip(c, r)}` });
        },
      },
    ],
  };

  P.kit.g2 = { N2, SIDES, POLYS, sh, cmpAct, dig3, survey, surveyTable, readQ, THEMES, add2, sub2, labels, line, lines, sent, skip }; // 2학년 2학기에서 함께 쓴다
  P.addSemester({ id: 's21', name: '2학년 1학기', short: '2-1', units: [c1, c2, c3, c4, c5, c6] });
})(typeof window !== 'undefined' ? window : globalThis);
