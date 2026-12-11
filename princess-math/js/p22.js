/* 2학년 2학기 — 여섯 단계 × 활동 8개 (p21.js 뒤에 읽는다) */
(function (root) {
  const P = root.Problems, M = root.MathArt;
  const { R, pick, shuffle, hasBatchim, jo, jn, COLORS, card, distinct, fresh, sino, wordQ, numQ, padQ, listQ, digQ, picQ, calcQ, time: T } = P.kit;
  const { cmpAct, survey, surveyTable, readQ, labels, line, sent, skip } = P.kit.g2;
  const IK = M.ICON_KEYS, IC = M.ICONS, GAE = IK.filter(k => IC[k].unit === '개');
  const big = v => `<div class="bignum">${v}</div>`;
  const quote = (w, a, b) => `‘${w}’${hasBatchim(w) ? a : b}`;
  const BOX = '□ 안에 알맞은 수를 눌러요.', BOXW = '□ 안에 알맞은 수를 써요.';
  const freshOf = (ctx, list) => list[fresh(ctx, list.map((_, j) => j + 1)) - 1]; // 한 판에서 겹치지 않게 고르기
  const figs = (list, names) => `<div class="figs">${list.map((h, j) => `<div>${h}<em>${names[j]}</em></div>`).join('')}</div>`;
  const NTH = ['첫째', '둘째', '셋째', '넷째', '다섯째'];

  /* ===== 1단계: 네 자리 수 ===== */
  const dig4 = n => [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
  // zero: 0 = 0이 없는 수, 1 = 0이 한두 자리 있는 수
  const four = zero => { for (; ;) { const d = [R(1, 9), R(0, 9), R(0, 9), R(0, 9)], z = d.slice(1).filter(v => v === 0).length; if (zero ? z === 1 || z === 2 : z === 0) return +d.join(''); } };
  const mix4 = n => { const [a, b, c, d] = dig4(n); return shuffle([...new Set([+[a, c, b, d].join(''), +[b, a, c, d].join(''), +[a, b, d, c].join(''), n + 100, n - 100, n + 1000, n - 1000, n + 10, n - 10])].filter(v => v !== n && v >= 1000 && v <= 9999)).slice(0, 2); };
  const d1 = {
    id: 'd1', name: '네 자리 수', color: '#ff8fb0', icon: 'gem',
    acts: [
      {
        id: 'd1a1', name: '천 알기', gen(i) {
          const k = ['plus100', 'next', 'hundreds', 'how', 'count'][i % 5];
          if (k === 'plus100') return listQ('900보다 100 큰 수는 무엇일까요?', [901, 910, 990, 1000], 1000, { visual: M.seq([700, 800, 900, null]), hint: '100씩 뛰어 세면 900 다음은 1000이에요. 천이라고 읽어요.' });
          if (k === 'next') return listQ('999보다 1 큰 수는 무엇일까요?', [909, 990, 1000, 1001], 1000, { visual: M.seq([997, 998, 999, null]), hint: '999 다음 수는 1000이에요. 천이라고 읽어요.' });
          if (k === 'hundreds') return listQ('100이 10개이면 얼마일까요?', [100, 110, 1000, 1010], 1000, { visual: card(M.resize(M.blocks(0, 10, 0, 0), .8)), hint: '100이 10개이면 1000이에요. 천이라고 읽어요.' });
          if (k === 'count') return listQ('1000은 100이 몇 개인 수일까요?', [1, 10, 100, 1000], 10, { visual: big(1000), hint: '100씩 몇 번 뛰어 세면 1000이 되는지 세어 봐요.' });
          const n = pick([600, 700, 800, 900]); return listQ(`1000은 ${n}보다 얼마만큼 더 큰 수일까요?`, [100, 200, 300, 400], 1000 - n, { visual: M.expr(n, '+', '?', '=', 1000), eq: `${n}+${1000 - n}=1000`, hint: `${n}에서 1000까지 100씩 뛰어 세어 봐요.` });
        },
      },
      {
        id: 'd1a2', name: '몇천', gen(i) {
          const h = R(2, 9), n = h * 1000, k = ['count', 'read', 'num', 'thousands', 'count'][i % 5];
          if (k === 'count') return padQ('천 모형이 나타내는 수를 써요.', n, { visual: M.blocks(h, 0, 0, 0), hint: `1000이 ${h}개이면 ${jn(n, '이에요', '예요')}.` });
          if (k === 'read') return wordQ(`${jn(n, '은', '는')} 어떻게 읽을까요?`, [n, ...shuffle([2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000].filter(v => v !== n)).slice(0, 2)].map(sino), sino(n), { visual: big(n), hint: `1000이 ${h}개인 수예요.` });
          if (k === 'num') return padQ(`${quote(sino(n), '을', '를')} 수로 써요.`, n, { visual: M.bigWord(sino(n)), hint: '몇천은 숫자 뒤에 0을 세 개 써요.' });
          return digQ(`${jn(n, '은', '는')} 1000이 몇 개인 수일까요?`, h, { visual: big(n), hint: `${n}의 천의 자리 숫자를 봐요.` });
        },
      },
      {
        id: 'd1a3', name: '네 자리 수 세기', gen(i) {
          const z = [-1, -1, 2, 3, 1][i % 5], d = [R(1, 4), R(1, 9), R(1, 9), R(1, 9)]; if (z > 0) d[z] = 0;
          return padQ('수 모형이 나타내는 수를 써요.', +d.join(''), { visual: M.blocks(...d), hint: `1000이 ${d[0]}개, 100이 ${d[1]}개, 10이 ${d[2]}개, 1이 ${d[3]}개예요.` });
        },
      },
      {
        id: 'd1a4', name: '네 자리 수 읽기', gen(i) {
          const k = ['read', 'num', 'read0', 'num0', 'read'][i % 5], n = four(k.endsWith('0') ? 1 : 0);
          if (k.startsWith('read')) return wordQ(`${jn(n, '은', '는')} 어떻게 읽을까요?`, [n, ...mix4(n)].map(sino), sino(n), { visual: big(n), hint: k === 'read0' ? '숫자가 0인 자리는 읽지 않아요.' : '천, 백, 십, 일의 자리 순서로 읽어요.' });
          return padQ(`${quote(sino(n), '을', '를')} 수로 써요.`, n, { visual: M.bigWord(sino(n)).replace('bignum word', 'bignum word long'), hint: k === 'num0' ? '읽지 않은 자리에는 0을 써요.' : '천, 백, 십, 일의 자리 숫자를 차례로 써요.' });
        },
      },
      {
        id: 'd1a5', name: '자리의 숫자와 값', gen(i) {
          const ds = distinct(4, 1, 9), n = +ds.join(''), k = ['digit', 'value', 'digit', 'value', 'expand'][i % 5], j = R(0, 3), place = ['천', '백', '십', '일'][j];
          if (k === 'digit') return listQ(`${n}에서 ${place}의 자리 숫자는 무엇일까요?`, ds, ds[j], { visual: big(n), hint: '왼쪽부터 천, 백, 십, 일의 자리예요.' });
          if (k === 'value') return listQ(`${n}에서 숫자 ${jn(ds[j], '이', '가')} 나타내는 수는 얼마일까요?`, [ds[j], ds[j] * 10, ds[j] * 100, ds[j] * 1000], ds[j] * [1000, 100, 10, 1][j], { visual: big(n), hint: `${jn(ds[j], '은', '는')} ${place}의 자리 숫자예요.` });
          const p = R(1, 2), v = ds[p] * [1000, 100, 10, 1][p], parts = ds.map((x, q) => (q === p ? '?' : x * [1000, 100, 10, 1][q]));
          return padQ(BOXW, v, { digits: 3, visual: line(n, '=', parts[0], '+', parts[1], '+', parts[2], '+', parts[3]), eq: `${n}=${ds.map((x, q) => x * [1000, 100, 10, 1][q]).join('+')}`, hint: `${['천', '백', '십', '일'][p]}의 자리 숫자 ${jn(ds[p], '이', '가')} 나타내는 수를 써요.` });
        },
      },
      {
        id: 'd1a6', name: '뛰어 세기', gen(i) {
          const step = [1000, 100, 10, 1, pick([10, 100, 1000])][i % 5];
          const s = step === 1000 ? R(1, 5) * 1000 + R(0, 999) : step === 100 ? R(1, 8) * 1000 + (i % 5 === 1 ? R(7, 8) : R(0, 5)) * 100 + R(0, 99) : step === 10 ? R(1, 9) * 1000 + R(0, 9) * 100 + R(0, 5) * 10 + R(0, 9) : R(1000, 9990), seq = [0, 1, 2, 3].map(j => s + step * j);
          const tip = { 1000: '천의 자리 숫자가 1씩 커져요.', 100: '백의 자리 숫자가 1씩 커져요. 900 다음은 1000이에요.', 10: '십의 자리 숫자가 1씩 커져요.', 1: '일의 자리 숫자가 1씩 커져요.' }[step];
          if (i % 5 === 4) return listQ('몇씩 뛰어 세었을까요?', [10, 100, 1000], step, { visual: M.seq(seq), hint: tip });
          const b = i % 5 < 2 ? 3 : R(1, 3);
          return numQ(`${step}씩 뛰어 세고 있어요. 빈칸에 알맞은 수는 무엇일까요?`, seq[b], { min: 1000, max: 9999, near: [step, -step], visual: M.seq(seq.map((v, j) => (j === b ? null : v))), hint: tip });
        },
      },
      cmpAct('d1a7', '수의 크기 비교', 1000, 9999, '천'),
      {
        id: 'd1a8', name: '네 자리 수 만들기', gen(i) {
          const k = ['compose', 'cards', 'money', 'compose0', 'cardsSmall'][i % 5];
          if (k.startsWith('compose')) { const n = four(k === 'compose0' ? 1 : 0), d = dig4(n); return padQ(`1000이 ${d[0]}개, 100이 ${d[1]}개, 10이 ${d[2]}개, 1이 ${d[3]}개인 수를 써요.`, n, { visual: M.table([['모형', 1000, 100, 10, 1], ['수(개)', ...d]]), hint: k === 'compose0' ? '0개인 자리에는 0을 써요.' : '천, 백, 십, 일의 자리 숫자를 차례로 써요.' }); }
          if (k === 'money') { const a = R(1, 9), b = R(1, 9); return padQ(`1000원짜리 ${a}장과 100원짜리 ${b}개는 모두 몇 원일까요?`, a * 1000 + b * 100, { visual: labels([['1000원', `${a}장`], ['100원', `${b}개`]]), eq: `${a * 1000}+${b * 100}`, hint: `${a * 1000}원과 ${b * 100}원을 합해요.` }); }
          const ds = distinct(4, 1, 9), bigger = k === 'cards', sorted = ds.slice().sort((a, b) => (bigger ? b - a : a - b));
          return padQ(`수 카드를 한 번씩 써서 가장 ${bigger ? '큰' : '작은'} 네 자리 수를 만들어요.`, +sorted.join(''), { visual: M.numCards(ds).replace(/<i><\/i>/g, ''), hint: `천의 자리에 가장 ${bigger ? '큰' : '작은'} 수부터 차례로 놓아요.` });
        },
      },
    ],
  };

  /* ===== 2단계: 곱셈구구 ===== */
  const mulTip = (a, n) => (n <= 5 ? `${a}씩 뛰어 세어요: ${skip(a, n)}` : `${a} × ${n - 1} = ${jn(a * (n - 1), '이에요', '예요')}. 여기에 ${jn(a, '을', '를')} 더해요.`);
  const danAct = (id, name, dans) => ({
    id, name, gen(i) {
      const a = dans.length === 1 ? dans[0] : i % 5 === 4 ? pick(dans) : dans[i % 2], k = ['pic', 'calc', 'seq', 'box', 'hard'][i % 5];
      if (k === 'pic') { const n = R(2, 5); return calcQ(a, '*', n, { say: `${a}개씩 ${n}줄이에요. □ 안에 알맞은 수를 써요.`, visual: M.stack(M.dotArray(n, a), M.expr(a, '×', n, '=', '?')), hint: mulTip(a, n) }); }
      if (k === 'seq') { const s = R(1, 5), seq = [0, 1, 2, 3, 4].map(j => a * (s + j)), b = R(1, 4); return numQ(`${a}단 곱셈구구의 곱이에요. 빈칸에 알맞은 수는 무엇일까요?`, seq[b], { min: 1, max: 99, near: [a, -a], visual: M.seq(seq.map((v, j) => (j === b ? null : v))), hint: `${a}단 곱셈구구는 곱이 ${a}씩 커져요.` }); }
      if (k === 'box') { const n = R(2, 9); return digQ(BOX, n, { visual: M.expr(a, '×', '?', '=', a * n), eq: `${a}*${n}=${a * n}`, hint: `${a}단 곱셈구구에서 곱이 ${a * n}인 것을 찾아봐요.` }); }
      const n = k === 'hard' ? R(6, 9) : R(2, 9); return calcQ(a, '*', n, { hint: mulTip(a, n) });
    },
  });
  const STORY = [
    n => { const a = R(2, 9); return [`한 봉지에 사탕이 ${a}개씩 들어 있어요. ${n}봉지에는 모두 몇 개일까요?`, a]; },
    n => [`거미 한 마리의 다리는 8개예요. 거미 ${n}마리의 다리는 모두 몇 개일까요?`, 8],
    n => [`1주일은 7일이에요. ${n}주일은 모두 며칠일까요?`, 7],
    n => { const a = R(3, 9); return [`한 줄에 ${a}명씩 ${n}줄로 섰어요. 모두 몇 명일까요?`, a]; },
    n => [`자동차 한 대의 바퀴는 4개예요. 자동차 ${n}대의 바퀴는 모두 몇 개일까요?`, 4]];
  const d2 = {
    id: 'd2', name: '곱셈구구', color: '#ff9a4d', icon: 'berry',
    acts: [
      danAct('d2a1', '2단과 5단', [2, 5]),
      danAct('d2a2', '3단과 6단', [3, 6]),
      danAct('d2a3', '4단과 8단', [4, 8]),
      danAct('d2a4', '7단', [7]),
      danAct('d2a5', '9단', [9]),
      {
        id: 'd2a6', name: '1단과 0의 곱', gen(i) {
          const k = ['one', 'zero', 'oneR', 'zeroR', 'story'][i % 5], n = R(2, 9);
          if (k === 'one') return calcQ(1, '*', n, { hint: '1과 어떤 수의 곱은 항상 그 어떤 수예요.' });
          if (k === 'oneR') return calcQ(n, '*', 1, { hint: '어떤 수와 1의 곱은 항상 그 어떤 수예요.' });
          if (k === 'zero') return calcQ(0, '*', n, { hint: '0과 어떤 수의 곱은 항상 0이에요.' });
          if (k === 'zeroR') return calcQ(n, '*', 0, { hint: '어떤 수와 0의 곱은 항상 0이에요.' });
          if (Math.random() < .5) return padQ(`빈 접시 ${n}개에 있는 사과는 모두 몇 개일까요?`, 0, { visual: M.expr(0, '×', n, '=', '?'), eq: `0*${n}`, hint: '접시마다 사과가 0개예요. 0을 여러 번 더해도 0이에요.' });
          return padQ(`접시 ${n}개에 딸기가 1개씩 있어요. 딸기는 모두 몇 개일까요?`, n, { visual: M.groups(n, 1, 'berry'), eq: `1*${n}`, hint: `1씩 ${n}묶음이에요.` });
        },
      },
      {
        id: 'd2a7', name: '곱셈표', gen(i) {
          const s = R(2, 6), rs = [s, s + 1, s + 2, s + 3], cs = [1, 2, 3, 4, 5, 6, 7, 8, 9], mul = (r, c) => r * c, k = ['blank', 'blank', 'grow', 'swap', 'blank'][i % 5], r = pick(rs);
          if (k === 'grow') return listQ('색칠한 줄은 오른쪽으로 갈수록 몇씩 커질까요?', rs, r, { visual: M.opTable('×', rs, cs, mul, null, x => x === r), hint: `${r}단 곱셈구구는 곱이 ${r}씩 커져요.` });
          const c = pick(cs.filter(x => x > 1 && x !== r));
          if (k === 'swap') return wordQ(`${r} × ${jn(c, '과', '와')} 곱이 같은 곱셈구구를 눌러요.`, [`${c} × ${r}`, `${c} × ${r + 1}`, `${c + 1} × ${r}`], `${c} × ${r}`, { visual: M.opTable('×', rs, cs, mul, null, (x, y) => x === r && y === c), hint: '곱하는 두 수의 순서를 바꾸어도 곱은 같아요.' });
          return padQ('곱셈표의 빈칸에 알맞은 수를 써요.', r * c, { visual: M.opTable('×', rs, cs, mul, [r, c]), eq: `${r}*${c}`, hint: `${r}단 곱셈구구예요. ${r} × ${jn(c, '을', '를')} 계산해요.` });
        },
      },
      {
        id: 'd2a8', name: '곱셈구구 이야기', gen(i) {
          const n = R(2, 9), [say, a] = STORY[i % 5](n);
          return padQ(say, a * n, { visual: M.expr(a, '×', n, '=', '?'), eq: `${a}*${n}`, hint: `${a}단 곱셈구구예요. ${a} × ${jn(n, '을', '를')} 계산해요.` });
        },
      },
    ],
  };

  /* ===== 3단계: 길이 재기 (m) ===== */
  const mcm = (m, c) => (c ? `${m} m ${c} cm` : `${m} m`), ofCm = v => mcm(Math.floor(v / 100), v % 100);
  const UNITS = [['교실 문의 높이', 2, 'm'], ['연필의 길이', 15, 'cm'], ['버스의 길이', 10, 'm'], ['공책 긴 쪽의 길이', 25, 'cm'], ['칠판 긴 쪽의 길이', 3, 'm'], ['손바닥의 너비', 7, 'cm'], ['침대의 길이', 2, 'm'], ['숟가락의 길이', 20, 'cm'], ['기린의 키', 5, 'm'], ['지우개의 길이', 4, 'cm'], ['전봇대의 높이', 9, 'm'], ['필통의 길이', 20, 'cm']];
  const GUESS = [['교실 문의 높이', '약 2 m', '약 20 m'], ['버스의 길이', '약 10 m', '약 1 m'], ['어른의 키', '약 170 cm', '약 17 cm'], ['침대의 길이', '약 2 m', '약 20 cm'], ['칠판 긴 쪽의 길이', '약 3 m', '약 30 m'], ['우산의 길이', '약 1 m', '약 10 m'], ['교실 긴 쪽의 길이', '약 9 m', '약 90 m'], ['축구 골대의 높이', '약 2 m', '약 20 m']];
  // 받아올림·받아내림이 없는 길이의 합과 차
  const lenAct = (id, name, plus) => ({
    id, name, gen(i) {
      let m1, c1, m2, c2;
      if (plus) { m1 = R(1, 5); m2 = R(1, 4); c1 = R(10, 60); c2 = R(10, 95 - c1); } else { m1 = R(2, 9); m2 = R(1, m1 - 1); c2 = R(10, 60); c1 = R(c2 + 5, 99); }
      const Mm = plus ? m1 + m2 : m1 - m2, C = plus ? c1 + c2 : c1 - c2, ans = mcm(Mm, C), sym = plus ? '+' : '−', k = ['calc', 'story', 'calc', 'story', 'cm'][i % 5];
      const opts = [ans, mcm(Mm, C + 10 < 100 ? C + 10 : C - 10), mcm(Mm + 1, C)], tip = plus ? 'm는 m끼리, cm는 cm끼리 더해요.' : 'm는 m끼리, cm는 cm끼리 빼요.';
      if (k === 'calc') return wordQ(plus ? '길이의 합을 구해요.' : '길이의 차를 구해요.', opts, ans, { visual: line(mcm(m1, c1), sym, mcm(m2, c2), '=', '?'), hint: tip });
      if (k === 'cm') return padQ(BOXW, C, { visual: line(mcm(m1, c1), sym, mcm(m2, c2), '=', `${Mm} m`, '?', 'cm'), eq: `${c1}${plus ? '+' : '-'}${c2}`, hint: `cm끼리 계산해요. ${c1} ${sym} ${c2}` });
      const say = plus ? pick([`${mcm(m1, c1)}인 끈과 ${mcm(m2, c2)}인 끈을 겹치지 않게 이으면 얼마일까요?`, `${mcm(m1, c1)}를 걷고 ${mcm(m2, c2)}를 더 걸었어요. 모두 얼마나 걸었을까요?`])
        : pick([`${mcm(m1, c1)}인 리본에서 ${mcm(m2, c2)}를 잘라 썼어요. 남은 길이는 얼마일까요?`, `빨간 끈은 ${mcm(m1, c1)}, 파란 끈은 ${mcm(m2, c2)}예요. 빨간 끈이 얼마나 더 길까요?`]);
      return wordQ(say, opts, ans, { visual: line(mcm(m1, c1), sym, mcm(m2, c2), '=', '?'), hint: tip });
    },
  });
  const d3 = {
    id: 'd3', name: '길이 재기', color: '#7ccf8a', icon: 'flower',
    acts: [
      {
        id: 'd3a1', name: '1 m 알기', gen(i) {
          const k = ['m2cm', 'read', 'cm2m', 'nm', 'ncm'][i % 5], n = R(2, 9);
          if (k === 'm2cm') return padQ('1 m는 몇 cm일까요?', 100, { digits: 3, visual: M.bigWord('1 m'), hint: '1 m는 100 cm와 같아요.' });
          if (k === 'read') return wordQ(`${n} m는 어떻게 읽을까요?`, [`${n} 미터`, `${n} 센티미터`, `${n} 그램`], `${n} 미터`, { visual: M.bigWord(`${n} m`), hint: 'm는 미터라고 읽어요.' });
          if (k === 'cm2m') return listQ('100 cm는 몇 m일까요?', [1, 10, 100], 1, { visual: M.bigWord('100 cm'), hint: '100 cm는 1 m와 같아요.' });
          if (k === 'nm') return padQ(`${n} m는 몇 cm일까요?`, n * 100, { digits: 3, visual: M.expr(`${n} m`, '=', '?', 'cm'), hint: `1 m는 100 cm예요. 100이 ${n}개인 수를 써요.` });
          return digQ(`${n * 100} cm는 몇 m일까요?`, n, { visual: M.expr(`${n * 100} cm`, '=', '?', 'm'), hint: `100 cm가 ${n}번이면 ${n} m예요.` });
        },
      },
      {
        id: 'd3a2', name: 'm와 cm로 나타내기', gen(i) {
          const k = ['cm', 'm', 'cm0', 'whole', 'cm'][i % 5], m = R(1, 9), c = k === 'cm0' ? R(1, 9) : R(10, 99), n = m * 100 + c;
          if (k === 'm') return digQ(BOX, m, { visual: M.expr(`${n} cm`, '=', '?', `m ${c} cm`), hint: `${n} cm에는 100 cm가 ${m}번 들어 있어요.` });
          if (k === 'whole') return wordQ(`${n} cm를 몇 m 몇 cm로 나타낸 것을 눌러요.`, [mcm(m, c), mcm(Math.floor(n / 10), n % 10), mcm(m * 10, c)], mcm(m, c), { visual: M.bigWord(`${n} cm`), hint: `${n} cm는 ${m * 100} cm와 ${c} cm예요. 100 cm는 1 m예요.` });
          return padQ(BOXW, c, { visual: M.expr(`${n} cm`, '=', `${m} m`, '?', 'cm'), hint: `${n} cm는 ${m * 100} cm와 ${c} cm예요.` });
        },
      },
      {
        id: 'd3a3', name: 'cm로 나타내기', gen(i) {
          const k = ['to', 'to', 'to0', 'pick', 'to'][i % 5], m = R(1, 9), c = k === 'to0' ? R(1, 9) : R(10, 99), n = m * 100 + c, tip = `${m} m는 ${m * 100} cm예요. 여기에 ${c} cm를 더해요.`;
          if (k === 'pick') return listQ(`${mcm(m, c)}는 몇 cm일까요?`, [n, m * 1000 + c, m * 10 + c], n, { visual: M.bigWord(mcm(m, c)), hint: tip });
          return padQ(`${mcm(m, c)}는 몇 cm일까요?`, n, { digits: 3, visual: M.expr(mcm(m, c), '=', '?', 'cm'), hint: tip });
        },
      },
      lenAct('d3a4', '길이의 합', true),
      lenAct('d3a5', '길이의 차', false),
      {
        id: 'd3a6', name: '알맞은 단위', gen(i, ctx) {
          const [what, n, unit] = freshOf(ctx, UNITS);
          return wordQ(`${jo(what, '은', '는')} 약 ${n} □예요. □에 알맞은 단위를 눌러요.`, ['cm', 'm'], unit, { visual: `<div class="say-card">${what} : 약 ${n} □</div>`, hint: '1 cm는 손톱 너비쯤, 1 m는 양팔을 벌린 길이쯤이에요.' });
        },
      },
      {
        id: 'd3a7', name: '길이 어림하기', gen(i, ctx) {
          const k = ['guess', 'arms', 'guess', 'steps', 'guess'][i % 5];
          if (k === 'arms') { const n = R(2, 6); return numQ(`양팔을 벌린 길이가 약 1 m예요. 양팔로 ${n}번 잰 길이는 약 몇 m일까요?`, n, { min: 1, max: 8, visual: card(M.unitBar(n, 1, '#7fb8ff', 84)), hint: `1 m가 ${n}번이면 ${n} m예요.` }); }
          if (k === 'steps') { const n = R(2, 5); return numQ(`두 걸음이 약 1 m예요. ${n * 2}걸음으로 잰 길이는 약 몇 m일까요?`, n, { min: 1, max: 8, visual: card(M.unitBar(n * 2, 2, '#7ccf8a', 60)), hint: `두 걸음씩 묶으면 ${n}묶음이에요.` }); }
          const [what, good, bad] = freshOf(ctx, GUESS);
          return wordQ(`${what}로 알맞은 것을 눌러요.`, [good, bad], good, { visual: `<div class="say-card">${what}</div>`, hint: '양팔을 벌린 길이가 약 1 m예요. 견주어 생각해 봐요.' });
        },
      },
      {
        id: 'd3a8', name: '길이 비교하기', gen(i) {
          const k = ['cmp', 'more', 'cmp3', 'less', 'cmpShort'][i % 5], m = R(1, 8), c = R(10, 89);
          if (k === 'more') return padQ(`${m} m보다 ${c} cm 더 긴 길이는 몇 cm일까요?`, m * 100 + c, { digits: 3, visual: M.expr(`${m} m`, '+', `${c} cm`, '=', '?', 'cm'), eq: `${m * 100}+${c}`, hint: `${m} m는 ${m * 100} cm예요. 여기에 ${c} cm를 더해요.` });
          if (k === 'less') return padQ(`${m + 1} m보다 ${c} cm 더 짧은 길이는 몇 cm일까요?`, m * 100 + 100 - c, { digits: 3, visual: M.expr(`${m + 1} m`, '−', `${c} cm`, '=', '?', 'cm'), eq: `${m * 100 + 100}-${c}`, hint: `${m + 1} m는 ${m * 100 + 100} cm예요. 여기에서 ${c} cm를 빼요.` });
          if (k === 'cmp3') { const vs = distinct(3, 120, 980, 5), forms = [ofCm(vs[0]), `${vs[1]} cm`, ofCm(vs[2])], longer = Math.random() < .5, want = (longer ? Math.max : Math.min)(...vs); return wordQ(longer ? '가장 긴 것을 눌러요.' : '가장 짧은 것을 눌러요.', forms, forms[vs.indexOf(want)], { hint: '모두 cm로 바꾸어 비교해요. 1 m는 100 cm예요.' }); }
          const v1 = m * 100 + c, v2 = v1 + pick([-20, -10, -5, 5, 10, 20, 100]), longer = k === 'cmp', forms = [mcm(m, c), `${v2} cm`];
          return wordQ(longer ? '더 긴 것을 눌러요.' : '더 짧은 것을 눌러요.', forms, forms[(v1 > v2) === longer ? 0 : 1], { hint: `${mcm(m, c)}는 ${v1} cm예요.` });
        },
      },
    ],
  };

  /* ===== 4단계: 시각과 시간 ===== */
  const HOURS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], nextH = h => h % 12 + 1, prevH = h => (h + 10) % 12 + 1;
  const clockOpt = (h, m, size = 168) => ({ html: M.clock(h, m, size), value: h * 100 + m });
  const fmt = t => T((Math.floor(t / 60) + 11) % 12 + 1, t % 60);     // 분으로 센 시각 → '3시 20분'
  const isAt = t => (hasBatchim(t) ? '이에요' : '예요');
  const two = (h1, m1, h2, m2) => `<div class="clocks"><div>${M.clock(h1, m1, 190)}시작 ${T(h1, m1)}</div><div>${M.clock(h2, m2, 190)}끝 ${T(h2, m2)}</div></div>`;
  const AMPM = [['아침 8시에 학교에 가요.', '오전'], ['낮 3시에 간식을 먹어요.', '오후'], ['밤 9시에 잠자리에 들어요.', '오후'], ['아침 7시에 일어나요.', '오전'], ['저녁 6시에 저녁밥을 먹어요.', '오후'], ['새벽 5시에 해가 떠요.', '오전'], ['낮 1시에 운동장에서 놀아요.', '오후'], ['아침 10시에 수학 공부를 해요.', '오전']];
  const MONTHS = [[1, 31], [3, 31], [4, 30], [5, 31], [6, 30], [7, 31], [8, 31], [9, 30], [10, 31], [11, 30], [12, 31]], WD = ['일', '월', '화', '수', '목', '금', '토'];
  const month = () => { const [mo, days] = pick(MONTHS), start = R(0, 6); return { mo, days, start, dow: d => (start + d - 1) % 7, first: w => ((w - start + 7) % 7) + 1, cal: o => M.calendar(mo, start, days, o) }; };
  const d4 = {
    id: 'd4', name: '시각과 시간', color: '#7fb8ff', icon: 'star',
    acts: [
      {
        id: 'd4a1', name: '몇 시 몇 분 (5분)', gen(i, ctx) {
          const h = fresh(ctx, HOURS), q = R(1, 11), m = q * 5, k = ['read', 'mins', 'read', 'pick', 'read'][i % 5];
          if (k === 'mins') return padQ(`긴바늘이 숫자 ${jn(q, '을', '를')} 가리키면 몇 분일까요?`, m, { visual: M.clock(h, m, 220), eq: `5*${q}`, hint: `숫자 한 칸은 5분이에요. 5분씩 ${q}번 뛰어 세어요.` });
          if (k === 'pick') { const m2 = ((q + pick([3, 4, 6, 8]) - 1) % 11 + 1) * 5, sw = [q, (h * 5) % 60], third = sw[0] === h && sw[1] === m ? [nextH(nextH(h)), m] : sw; return picQ(`${T(h, m)}을 나타내는 시계를 눌러요.`, shuffle([[h, m], [h, m2], third]).map(x => clockOpt(x[0], x[1])), h * 100 + m, { hint: `긴바늘이 ${jn(q, '을', '를')} 가리키고, 짧은바늘은 ${jn(h, '과', '와')} ${nextH(h)} 사이에 있어요.` }); }
          return wordQ('시계가 나타내는 시각을 눌러요.', [T(h, m), T(h, q), T(nextH(h), m)], T(h, m), { visual: M.clock(h, m, 250), hint: `긴바늘이 ${jn(q, '을', '를')} 가리키면 ${m}분이에요. 숫자 한 칸은 5분이에요.` });
        },
      },
      {
        id: 'd4a2', name: '몇 시 몇 분 (1분)', gen(i, ctx) {
          const h = fresh(ctx, HOURS), k = ['read', 'mins', 'read', 'mins', 'pick'][i % 5]; let m; do { m = R(1, 59); } while (m % 5 === 0);
          const q = Math.floor(m / 5), tip = m < 5 ? `긴바늘이 12에서 작은 눈금 ${m}칸을 갔어요. 작은 눈금 한 칸은 1분이에요.` : `긴바늘이 숫자 ${q}(${q * 5}분)에서 작은 눈금 ${m % 5}칸을 더 갔어요.`;
          if (k === 'mins') return padQ('시계를 보고 □ 안에 알맞은 수를 써요.', m, { visual: `<div class="stack row">${M.clock(h, m, 230)}${line(`${h}시`, '?', '분')}</div>`, hint: tip });
          if (k === 'pick') return picQ(`${T(h, m)}을 나타내는 시계를 눌러요.`, shuffle([[h, m], [h, (m + 17) % 60 || 1], [nextH(nextH(h)), m]]).map(x => clockOpt(x[0], x[1])), h * 100 + m, { hint: tip });
          const w = q + m % 5 === m ? m + 10 : q + m % 5;
          return wordQ('시계가 나타내는 시각을 눌러요.', [T(h, m), T(h, w), T(nextH(h), m)], T(h, m), { visual: M.clock(h, m, 250), hint: tip });
        },
      },
      {
        id: 'd4a3', name: '몇 시 몇 분 전', gen(i) {
          const H = R(1, 12), b = pick([5, 10, 15]), ph = prevH(H), m = 60 - b, k = ['before', 'time', 'before', 'clock', 'time'][i % 5];
          if (k === 'before') return listQ(`${T(ph, m)}은 ${H}시 몇 분 전일까요?`, [5, 10, 15, 20], b, { visual: M.clock(ph, m, 240), hint: `${H}시가 되려면 ${b}분이 더 지나야 해요.` });
          if (k === 'time') return wordQ(`${H}시 ${b}분 전은 몇 시 몇 분일까요?`, [T(ph, m), T(H, m), T(ph, b)], T(ph, m), { visual: card(M.clock(H, 0, 190), `${H}시`), hint: `${H}시가 되기 ${b}분 전이에요. 60 − ${b} = ${m}` });
          return wordQ('시계가 나타내는 시각을 다르게 말한 것을 눌러요.', [`${H}시 ${b}분 전`, `${H}시 ${b + 5}분 전`, `${ph}시 ${b}분 전`], `${H}시 ${b}분 전`, { visual: M.clock(ph, m, 240), hint: `${T(ph, m)}이에요. ${H}시가 되려면 ${b}분이 남았어요.` });
        },
      },
      {
        id: 'd4a4', name: '1시간 알기', gen(i) {
          const k = ['hour', 'toMin', 'toHM', 'round', 'two'][i % 5], m = R(1, 11) * 5;
          if (k === 'hour') return padQ('1시간은 몇 분일까요?', 60, { visual: M.bigWord('1시간'), hint: '긴바늘이 한 바퀴 도는 데 60분이 걸려요.' });
          if (k === 'toMin') return padQ(`1시간 ${m}분은 몇 분일까요?`, 60 + m, { digits: 3, visual: line('1시간', `${m}분`, '=', '?', '분'), eq: `60+${m}`, hint: `1시간은 60분이에요. 60 + ${jn(m, '을', '를')} 계산해요.` });
          if (k === 'toHM') return padQ(BOXW, m, { visual: line(`${60 + m}분`, '=', '1시간', '?', '분'), eq: `${60 + m}-60`, hint: `${60 + m}분에서 60분을 빼면 1시간이 돼요.` });
          if (k === 'round') return wordQ('시계의 긴바늘이 한 바퀴 도는 데 걸리는 시간은 얼마일까요?', ['1시간', '1분', '12시간'], '1시간', { visual: M.clock(R(1, 12), 0, 220), hint: '긴바늘이 한 바퀴 돌면 60분, 곧 1시간이 지나요.' });
          const m2 = R(0, 5) * 10; return padQ(`${m2 ? `2시간 ${m2}분은` : '2시간은'} 몇 분일까요?`, 120 + m2, { digits: 3, visual: m2 ? line(60, '+', 60, '+', m2, '=', '?') : line(60, '+', 60, '=', '?'), eq: `60+60+${m2}`, hint: '1시간은 60분이에요. 2시간은 60 + 60 = 120(분)이에요.' });
        },
      },
      {
        id: 'd4a5', name: '걸린 시간', gen(i) {
          const k = ['mins', 'hours', 'hm', 'after', 'before'][i % 5];
          if (k === 'mins') { const h = R(1, 12), m1 = R(0, 5) * 5, d = R(2, (55 - m1) / 5) * 5; return padQ('걸린 시간은 몇 분일까요?', d, { visual: two(h, m1, h, m1 + d), eq: `${m1 + d}-${m1}`, hint: `${T(h, m1)}부터 ${T(h, m1 + d)}까지예요. 5분씩 뛰어 세어 봐요.` }); }
          if (k === 'hours') { const h1 = R(1, 9), d = R(1, 3), m = pick([0, 10, 30, 40]); return numQ('걸린 시간은 몇 시간일까요?', d, { min: 1, max: 5, visual: two(h1, m, h1 + d, m), hint: '긴바늘이 한 바퀴 돌 때마다 1시간이 지나요.' }); }
          if (k === 'hm') { const h1 = R(1, 10), m1 = R(0, 2) * 10, dm = R(1, 3) * 10; return wordQ('걸린 시간은 얼마일까요?', [`1시간 ${dm}분`, `${dm}분`, `2시간 ${dm}분`], `1시간 ${dm}분`, { visual: two(h1, m1, h1 + 1, m1 + dm), hint: `${T(h1, m1)}부터 ${T(h1 + 1, m1)}까지 1시간, 그리고 ${dm}분이 더 지났어요.` }); }
          if (k === 'after') { const h = R(1, 11), m = R(0, 5) * 10, d = pick([10, 20, 30]), t = h * 60 + m + d, now = T(h, m); return wordQ(`지금은 ${now}${isAt(now)}. ${d}분 뒤는 몇 시 몇 분일까요?`, [fmt(t), fmt(t + 10), fmt(t + 60)], fmt(t), { visual: M.clock(h, m, 230), hint: `긴바늘이 숫자 ${d / 5}칸만큼 더 가요.` }); }
          const h = R(2, 12), m = R(0, 5) * 10, t = h * 60 + m, now = T(h, m);
          return wordQ(`지금은 ${now}${isAt(now)}. 1시간 전은 몇 시 몇 분이었을까요?`, [fmt(t - 60), fmt(t + 60), fmt(t - 10)], fmt(t - 60), { visual: M.clock(h, m, 230), hint: '1시간 전에는 짧은바늘이 숫자 한 칸 앞에 있었어요.' });
        },
      },
      {
        id: 'd4a6', name: '하루의 시간', gen(i, ctx) {
          const k = ['day', 'ampm', 'toH', 'ampm', 'toDH'][i % 5], h = R(1, 11);
          if (k === 'day') return Math.random() < .5 ? padQ('하루는 몇 시간일까요?', 24, { visual: M.bigWord('1일'), hint: '오전 12시간과 오후 12시간을 더해요.' }) : listQ(pick(['오전은 몇 시간일까요?', '오후는 몇 시간일까요?']), [6, 10, 12, 24], 12, { visual: M.bigWord('1일 = 24시간').replace('bignum word', 'bignum word long'), hint: '하루 24시간은 오전 12시간과 오후 12시간이에요.' });
          if (k === 'ampm') { const [text, ans] = freshOf(ctx, AMPM); return wordQ(`${text} 오전일까요, 오후일까요?`, ['오전', '오후'], ans, { visual: `<div class="say-card">${text}</div>`, hint: '밤 12시부터 낮 12시까지는 오전, 그다음부터 밤 12시까지는 오후예요.' }); }
          if (k === 'toH') return padQ(`1일 ${h}시간은 몇 시간일까요?`, 24 + h, { visual: line('1일', `${h}시간`, '=', '?', '시간'), eq: `24+${h}`, hint: `1일은 24시간이에요. 24 + ${jn(h, '을', '를')} 계산해요.` });
          return padQ(BOXW, h, { visual: line(`${24 + h}시간`, '=', '1일', '?', '시간'), eq: `${24 + h}-24`, hint: `${24 + h}시간에서 24시간을 빼면 1일이 돼요.` });
        },
      },
      {
        id: 'd4a7', name: '달력 알기', gen(i) {
          const mo = month(), k = ['dow', 'nth', 'week', 'days', 'count'][i % 5], w = R(0, 6);
          if (k === 'dow') { const d = R(8, mo.days), x = mo.dow(d); return wordQ(`${mo.mo}월 ${d}일은 무슨 요일일까요?`, [x, (x + 1) % 7, (x + 6) % 7].map(v => `${WD[v]}요일`), `${WD[x]}요일`, { visual: mo.cal({ hi: [d] }), hint: `${d}일에서 위로 올라가 요일을 읽어요.` }); }
          if (k === 'nth') { const n = R(1, 4), d = mo.first(w) + 7 * (n - 1); return numQ(`${mo.mo}월의 ${NTH[n - 1]} ${WD[w]}요일은 며칠일까요?`, d, { min: 1, max: 31, near: [7, -7], visual: mo.cal(), hint: `${WD[w]}요일 줄을 위에서부터 ${n}번째까지 내려가요.` }); }
          if (k === 'week') { const n = pick([1, 2]), d = R(1, mo.days - 14); return numQ(`${mo.mo}월 ${d}일에서 ${n}주일 뒤는 며칠일까요?`, d + 7 * n, { min: 1, max: 31, near: [7, -7, 1], visual: mo.cal({ hi: [d] }), eq: `${d}+${7 * n}`, hint: `1주일은 7일이에요. 달력에서 ${n}줄 아래로 내려가요.` }); }
          if (k === 'days') return listQ(`${mo.mo}월은 모두 며칠일까요?`, [28, 30, 31], mo.days, { visual: mo.cal(), hint: '달력의 마지막 날을 찾아봐요.' });
          const cnt = Array.from({ length: mo.days }, (_, j) => j + 1).filter(d => mo.dow(d) === w).length;
          return listQ(`${mo.mo}월에 ${WD[w]}요일은 모두 몇 번 있을까요?`, [3, 4, 5, 6], cnt, { visual: mo.cal(), hint: `${WD[w]}요일 줄에 있는 날짜를 세어 봐요.` });
        },
      },
      {
        id: 'd4a8', name: '1주일과 1년', gen(i) {
          const k = ['week', 'year', 'toM', 'mdays', 'toYM'][i % 5], m = R(1, 11);
          if (k === 'week') { if (Math.random() < .5) { const n = R(2, 5); return padQ(`${n}주일은 며칠일까요?`, 7 * n, { visual: M.expr(7, '×', n, '=', '?'), eq: `7*${n}`, hint: `1주일은 7일이에요. 7 × ${jn(n, '을', '를')} 계산해요.` }); } const r = R(1, 6); return padQ(BOXW, r, { visual: line(`${7 + r}일`, '=', '1주일', '?', '일'), eq: `${7 + r}-7`, hint: `${7 + r}일에서 7일을 빼면 1주일이 돼요.` }); }
          if (k === 'year') return padQ('1년은 몇 개월일까요?', 12, { visual: M.bigWord('1년'), hint: '1월부터 12월까지 있어요.' });
          if (k === 'toM') return padQ(`1년 ${m}개월은 몇 개월일까요?`, 12 + m, { visual: line('1년', `${m}개월`, '=', '?', '개월'), eq: `12+${m}`, hint: `1년은 12개월이에요. 12 + ${jn(m, '을', '를')} 계산해요.` });
          if (k === 'mdays') { const [mo, days] = pick(MONTHS); return listQ(`${mo}월은 며칠까지 있을까요?`, [28, 30, 31], days, { visual: M.bigWord(`${mo}월`), hint: '4, 6, 9, 11월은 30일까지, 2월을 뺀 나머지 달은 31일까지 있어요.' }); }
          return padQ(BOXW, m, { visual: line(`${12 + m}개월`, '=', '1년', '?', '개월'), eq: `${12 + m}-12`, hint: `${12 + m}개월에서 12개월을 빼면 1년이 돼요.` });
        },
      },
    ],
  };

  /* ===== 5단계: 표와 그래프 ===== */
  const sv6 = (n = 4) => survey(n, 1, 6);                                                  // ○로 그릴 수 있게 6명까지
  const graphOf = (sv, hide) => M.graph(sv.cats, sv.vals.map((v, j) => (j === hide ? 0 : v)), Math.max(...sv.vals));
  const sumOf = a => a.reduce((s, v) => s + v, 0);
  const pairOf = sv => shuffle(sv.cats.map((_, j) => j)).slice(0, 2).sort((x, y) => sv.vals[y] - sv.vals[x]);
  const GOOD = [['가장 많은 것을 한눈에 알아보기 편한 것은 무엇일까요?', '그래프'], ['조사한 전체 학생 수를 알아보기 편한 것은 무엇일까요?', '표'], ['많고 적음을 한눈에 비교하기 편한 것은 무엇일까요?', '그래프'], ['학생 수를 수로 바로 읽기 편한 것은 무엇일까요?', '표']];
  const d5 = {
    id: 'd5', name: '표와 그래프', color: '#b79cff', icon: 'butterfly',
    acts: [
      {
        id: 'd5a1', name: '자료를 세어 표 만들기', gen(i) {
          const ns = shuffle(pick([[2, 3, 4], [2, 3, 5], [1, 4, 5], [1, 3, 5], [1, 3, 4], [1, 2, 5]])), ks = shuffle(GAE).slice(0, 3), j = R(0, 2), sum = sumOf(ns), k = ['cell', 'cell', 'total', 'cell', 'most'][i % 5];
          const pic = M.scatterOf(shuffle(ks.flatMap((x, q) => Array.from({ length: ns[q] }, () => M.icon(x, 62)))), 62, 700, 156);
          const tbl = (blank, total) => M.table([['종류', ...ks.map(x => IC[x].name), '합계'], ['수(개)', ...ns.map((v, q) => (q === blank ? '?' : v)), total]]);
          if (k === 'total') return numQ('표의 합계에 알맞은 수는 무엇일까요?', sum, { min: sum - 3, max: sum + 3, visual: M.stack(pic, tbl(-1, '?')), eq: ns.join('+'), hint: `${ns[0]} + ${ns[1]} + ${jn(ns[2], '을', '를')} 계산해요.` });
          if (k === 'most') return wordQ('표를 보고 가장 많은 것을 눌러요.', ks.map(x => IC[x].name), IC[ks[ns.indexOf(Math.max(...ns))]].name, { visual: M.stack(pic, tbl(-1, sum)), hint: '표에서 가장 큰 수를 찾아봐요.' });
          return numQ('자료를 세어 표의 빈칸에 알맞은 수를 찾아요.', ns[j], { min: 1, max: 6, visual: M.stack(pic, tbl(j, sum)), hint: `${IC[ks[j]].name}만 골라서 하나씩 세어 봐요.` });
        },
      },
      { id: 'd5a2', name: '표 읽기', gen(i) { const sv = survey(i % 2 ? 5 : 4); return readQ(['value', 'most', 'value', 'least', 'diff'][i % 5], sv, surveyTable(sv)); } },
      {
        id: 'd5a3', name: '합계 알아보기', gen(i) {
          const sv = survey(), sum = sumOf(sv.vals), k = ['total', 'missing', 'total', 'missing', 'meaning'][i % 5];
          if (k === 'total') return padQ('표의 합계에 알맞은 수를 써요.', sum, { visual: surveyTable(sv, { total: '?' }), eq: sv.vals.join('+'), hint: '모든 칸의 학생 수를 더해요.' });
          if (k === 'meaning') return sent('표에서 합계가 나타내는 것은 무엇일까요?', ['조사한 전체 학생 수', '가장 많은 학생 수', `${sv.topic}의 가짓수`], '조사한 전체 학생 수', { visual: surveyTable(sv, { total: sum }), hint: '합계는 모든 칸의 수를 더한 것이에요.' });
          const j = R(0, 3), others = sv.vals.filter((_, q) => q !== j);
          return padQ('표의 빈칸에 알맞은 수를 써요.', sv.vals[j], { visual: surveyTable(sv, { blank: j, total: sum }), eq: `${sum}-${others.join('-')}`, hint: `합계 ${sum}에서 나머지 수를 모두 빼요.` });
        },
      },
      {
        id: 'd5a4', name: '그래프 읽기', gen(i) {
          const sv = sv6(), g = graphOf(sv), k = ['value', 'who', 'axisX', 'value', 'axisY'][i % 5], j = R(0, 3);
          if (k === 'value') return numQ(`${jo(sv.cats[j], '을', '를')} 좋아하는 학생은 몇 명일까요?`, sv.vals[j], { min: 1, max: 7, visual: g, hint: `${sv.cats[j]} 칸의 ○를 아래에서부터 세어 봐요.` });
          if (k === 'who') return wordQ(`○가 ${sv.vals[j]}개인 ${jo(sv.topic, '은', '는')} 무엇일까요?`, sv.cats, sv.cats[j], { visual: g, hint: '○의 수를 아래에서부터 세어 봐요.' });
          if (k === 'axisX') return wordQ('그래프의 가로에 나타낸 것은 무엇일까요?', [sv.topic, '학생 수'], sv.topic, { visual: g, hint: '가로는 옆으로 놓인 줄이에요. 아래쪽에 쓴 이름들을 봐요.' });
          return wordQ('그래프의 세로에 나타낸 것은 무엇일까요?', [sv.topic, '학생 수'], '학생 수', { visual: g, hint: '세로는 위아래로 놓인 줄이에요. 왼쪽에 쓴 수를 봐요.' });
        },
      },
      {
        id: 'd5a5', name: '가장 많은 것과 적은 것', gen(i) {
          const sv = sv6(), g = graphOf(sv), k = ['most', 'least', 'above', 'most', 'below'][i % 5];
          if (k === 'most' || k === 'least') return readQ(k, sv, g);
          const t = sv.vals.slice().sort((a, b) => a - b)[pick([1, 2])], up = k === 'above', cnt = sv.vals.filter(v => (up ? v > t : v < t)).length;
          return listQ(`${t}명보다 ${up ? '많은' : '적은'} 학생이 좋아하는 ${jo(sv.topic, '은', '는')} 몇 가지일까요?`, [0, 1, 2, 3, 4], cnt, { visual: g, hint: `○가 ${t}개보다 ${up ? '많은' : '적은'} 것을 모두 찾아봐요.` });
        },
      },
      {
        id: 'd5a6', name: '그래프로 비교하기', gen(i) {
          const sv = sv6(), g = graphOf(sv), k = ['diff', 'sum2', 'diff', 'total', 'gap'][i % 5], [p, q] = pairOf(sv), { cats, vals } = sv, sum = sumOf(vals);
          if (k === 'diff') return numQ(`${jo(cats[p], '을', '를')} 좋아하는 학생은 ${cats[q]}보다 몇 명 더 많을까요?`, vals[p] - vals[q], { min: 1, max: 6, visual: g, eq: `${vals[p]}-${vals[q]}`, hint: `${cats[p]} ${vals[p]}명, ${cats[q]} ${vals[q]}명이에요.` });
          if (k === 'sum2') return numQ(`${jo(cats[p], '과', '와')} ${jo(cats[q], '을', '를')} 좋아하는 학생은 모두 몇 명일까요?`, vals[p] + vals[q], { min: 2, max: 13, visual: g, eq: `${vals[p]}+${vals[q]}`, hint: `${cats[p]} ${vals[p]}명, ${cats[q]} ${vals[q]}명이에요.` });
          if (k === 'total') return numQ('조사한 학생은 모두 몇 명일까요?', sum, { min: sum - 4, max: sum + 4, visual: g, eq: vals.join('+'), hint: '그래프의 ○를 모두 세어 봐요.' });
          const mx = Math.max(...vals), mn = Math.min(...vals);
          return numQ('가장 많은 것과 가장 적은 것의 학생 수의 차는 몇 명일까요?', mx - mn, { min: 1, max: 6, visual: g, eq: `${mx}-${mn}`, hint: `가장 많은 것은 ${mx}명, 가장 적은 것은 ${mn}명이에요.` });
        },
      },
      {
        id: 'd5a7', name: '표를 그래프로 나타내기', gen(i, ctx) {
          const sv = survey(3, 1, 5), j = R(0, 2), both = hide => `<div class="stack row">${surveyTable(sv)}${graphOf(sv, hide)}</div>`;
          if (i % 5 === 2 || i % 5 === 4) { const [q, ans] = freshOf(ctx, GOOD); return wordQ(q, ['표', '그래프'], ans, { visual: both(-1), hint: ans === '그래프' ? '그래프는 ○의 높이로 많고 적음을 한눈에 볼 수 있어요.' : '표에는 수가 적혀 있어서 바로 읽을 수 있어요.' }); }
          return numQ(`표를 보고 그래프를 완성해요. ${sv.cats[j]} 칸에 ○를 몇 개 그려야 할까요?`, sv.vals[j], { min: 1, max: 6, visual: both(j), hint: `표에서 ${sv.cats[j]}의 학생 수를 찾아봐요.` });
        },
      },
      {
        id: 'd5a8', name: '날씨 표와 그래프', gen(i) {
          const cats = ['맑음', '흐림', '비', '눈'], vals = distinct(4, 1, 6), k = ['value', 'most', 'diff', 'total', 'least'][i % 5], sum = sumOf(vals), j = R(0, 3);
          const pic = i % 2 ? M.graph(cats, vals, Math.max(...vals), '일') : M.table([['날씨', ...cats], ['날수(일)', ...vals]]), [p, q] = pairOf({ cats, vals });
          if (k === 'value') return numQ(`날씨가 ‘${cats[j]}’인 날은 며칠일까요?`, vals[j], { min: 1, max: 7, visual: pic, hint: `${cats[j]} 칸을 찾아 수를 읽어요.` });
          if (k === 'most' || k === 'least') return wordQ(`가장 ${k === 'most' ? '많았던' : '적었던'} 날씨는 무엇일까요?`, cats, cats[vals.indexOf((k === 'most' ? Math.max : Math.min)(...vals))], { visual: pic, hint: `날수가 가장 ${k === 'most' ? '큰' : '작은'} 것을 찾아봐요.` });
          if (k === 'diff') return numQ(`‘${cats[p]}’인 날은 ‘${cats[q]}’인 날보다 며칠 더 많을까요?`, vals[p] - vals[q], { min: 1, max: 6, visual: pic, eq: `${vals[p]}-${vals[q]}`, hint: `${cats[p]} ${vals[p]}일, ${cats[q]} ${vals[q]}일이에요.` });
          return numQ('날씨를 조사한 날은 모두 며칠일까요?', sum, { min: sum - 4, max: sum + 4, visual: pic, eq: vals.join('+'), hint: '모든 칸의 날수를 더해요.' });
        },
      },
    ],
  };

  /* ===== 6단계: 규칙 찾기 ===== */
  const svgOf = (size, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">${body}</svg>`;
  const swatch = c => svgOf(112, `<rect x="8" y="8" width="84" height="84" rx="12" fill="${c}" stroke="#fff" stroke-width="4"/>`);
  const arrow = (c, rot, size = 76) => svgOf(size, `<g transform="rotate(${rot} 50 50)"><path d="M50,8L86,48H64V92H36V48H14Z" fill="${c}" stroke="#5a3d4a" stroke-width="3" stroke-linejoin="round"/></g>`);
  const grid = (rows, blank, hi) => `<table class="tbl chart">${rows.map(r => `<tr>${r.map(v => (v === blank ? '<td class="q">?</td>' : `<td${hi && hi.includes(v) ? ' class="hi"' : ''}>${v}</td>`)).join('')}</tr>`).join('')}</table>`;
  // 쌓기나무로 쌓은 모양의 규칙: [k번째 모양, k번째 개수, 도움말]
  const CUBE = {
    L: [k => [[k, ...Array.from({ length: k - 1 }, () => 1)]], k => 2 * k - 1, '쌓기나무가 2개씩 늘어나요.'],
    stairs: [k => [Array.from({ length: k }, (_, j) => j + 1)], k => k * (k + 1) / 2, '2개, 3개, 4개… 늘어나는 수가 1씩 커져요.'],
    two: [k => [[k, k]], k => 2 * k, '쌓기나무가 2개씩 늘어나요.'],
    three: [k => [[k, k, k]], k => 3 * k, '쌓기나무가 3개씩 늘어나요.'],
    T: [k => [[1, k + 1, 1]], k => k + 3, '쌓기나무가 1개씩 늘어나요.'],
  };
  // 칸으로 만든 무늬의 규칙
  const CELL = {
    L: [k => [...Array.from({ length: k }, (_, j) => [j, 0]), ...Array.from({ length: k - 1 }, (_, j) => [0, j + 1])], k => 2 * k - 1, '칸이 2개씩 늘어나요.'],
    sq: [k => Array.from({ length: k * k }, (_, j) => [j % k, Math.floor(j / k)]), k => k * k, '한 줄의 칸 수와 줄 수가 1씩 늘어나요.'],
    row2: [k => Array.from({ length: 2 * k }, (_, j) => [Math.floor(j / 2), j % 2]), k => 2 * k, '칸이 2개씩 늘어나요.'],
    row3: [k => Array.from({ length: 3 * k }, (_, j) => [Math.floor(j / 3), j % 3]), k => 3 * k, '칸이 3개씩 늘어나요.'],
    plus: [k => [[k - 1, k - 1], ...Array.from({ length: k - 1 }, (_, j) => [[k - 2 - j, k - 1], [k + j, k - 1], [k - 1, k - 2 - j], [k - 1, k + j]]).flat()], k => 4 * k - 3, '칸이 4개씩 늘어나요.'],
    stair: [k => Array.from({ length: k }, (_, x) => Array.from({ length: x + 1 }, (_, y) => [x, y])).flat(), k => k * (k + 1) / 2, '2칸, 3칸, 4칸… 늘어나는 수가 1씩 커져요.'],
  };
  const growQ = (set, key, draw, word, i) => {
    const [make, count, tip] = set[key], pic = figs([1, 2, 3].map(k => draw(make(k))), NTH), step = count(3) - count(2);
    if (i % 5 === 2) return listQ(`${word} 몇 개씩 늘어날까요?`, [1, 2, 3, 4], step, { visual: pic, hint: `${count(1)}개, ${count(2)}개, ${count(3)}개로 늘어나요.` });
    const n = pick([4, 4, 5]); return numQ(`규칙에 따라 놓았어요. ${NTH[n - 1]} 모양은 ${word} 몇 개일까요?`, count(n), { min: 1, max: count(n) + 5, near: [step, -step], visual: pic, hint: tip });
  };
  const d6 = {
    id: 'd6', name: '규칙 찾기', color: '#ffb24d', icon: 'cupcake',
    acts: [
      {
        id: 'd6a1', name: '무늬에서 규칙 찾기', gen(i) {
          const k = ['col', 'shift', 'checker', 'back', 'shift'][i % 5], cs = shuffle(COLORS).slice(0, k === 'checker' ? 2 : 3), n = cs.length, rowsN = 3, colsN = R(5, 6);
          const at = (r, c) => cs[k === 'col' ? c % n : k === 'back' ? ((c - r) % n + n) % n : (r + c) % n], br = R(0, 2), bc = R(1, colsN - 1), ans = at(br, bc);
          const rows = Array.from({ length: rowsN }, (_, r) => Array.from({ length: colsN }, (_, c) => (r === br && c === bc ? null : at(r, c))));
          return picQ('무늬의 규칙을 찾아 빈칸에 알맞은 색을 눌러요.', cs.map(c => ({ html: swatch(c), value: c })), ans, { visual: M.colorGrid(rows, 64), hint: k === 'col' ? '줄마다 같은 색 차례가 되풀이돼요.' : k === 'checker' ? '두 색이 번갈아 가며 놓여 있어요.' : '아래로 한 줄 내려갈 때마다 색이 한 칸씩 옆으로 밀려요.' });
        },
      },
      {
        id: 'd6a2', name: '모양과 색의 규칙', gen(i) {
          const k = ['both', 'turn', 'both2', 'size', 'turnBack'][i % 5], cs = shuffle(COLORS), SH = shuffle(['circle', 'tri', 'quad']);
          if (k === 'turn' || k === 'turnBack') { const d = k === 'turn' ? 90 : -90, at = j => ((j * d) % 360 + 360) % 360, c = cs[0]; return picQ('돌아가는 규칙을 찾아 빈칸에 알맞은 모양을 눌러요.', shuffle([at(6), at(7), at(8)]).map(r => ({ html: arrow(c, r, 112), value: r })), at(6), { visual: M.seq([0, 1, 2, 3, 4, 5].map(j => arrow(c, at(j))).concat([null])), hint: `화살표가 ${k === 'turn' ? '시계 방향' : '시계 반대 방향'}으로 조금씩 돌아가요.` }); }
          if (k === 'size') { const sh = SH[0], c = cs[0], bigAt = j => j % 3 === 0, b = R(5, 7), it = (isBig, s) => M.flat(sh, c, isBig ? s : Math.round(s * .58)); return picQ('크기의 규칙을 찾아 빈칸에 알맞은 모양을 눌러요.', [{ html: it(true, 112), value: 1 }, { html: `<span style="display:inline-flex;width:112px;height:112px;align-items:center;justify-content:center">${it(false, 112)}</span>`, value: 0 }], bigAt(b) ? 1 : 0, { visual: M.seq(Array.from({ length: 8 }, (_, j) => (j === b ? null : it(bigAt(j), 76))), 'sm'), hint: '큰 것, 작은 것, 작은 것이 되풀이돼요.' }); }
          const ns = k === 'both' ? 3 : 2, nc = k === 'both' ? 2 : 3, it = (j, s) => M.flat(SH[j % ns], cs[j % nc], s), key = j => `${j % ns}-${j % nc}`;
          return picQ('모양과 색의 규칙을 찾아 빈칸에 알맞은 것을 눌러요.', shuffle([6, 7, 9].filter((j, q, a) => a.findIndex(x => key(x) === key(j)) === q)).map(j => ({ html: it(j, 112), value: key(j) })), key(6), { visual: M.seq([0, 1, 2, 3, 4, 5].map(j => it(j, 76)).concat([null])), hint: `모양은 ${ns}개씩, 색은 ${nc}개씩 되풀이돼요.` });
        },
      },
      { id: 'd6a3', name: '쌓은 모양에서 규칙 찾기', gen(i) { return growQ(CUBE, ['L', 'stairs', pick(['two', 'three', 'T', 'L']), 'T', pick(['two', 'three'])][i % 5], hs => M.cubes(hs, 38), '쌓기나무가', i); } },
      {
        id: 'd6a4', name: '덧셈표에서 규칙 찾기', gen(i) {
          const sr = pick([1, 1, 2]), sc = pick([1, 1, 2]), r0 = R(0, 4), c0 = R(0, 4), rs = [0, 1, 2, 3, 4].map(j => r0 + sr * j), cs = [0, 1, 2, 3, 4].map(j => c0 + sc * j), add = (r, c) => r + c, k = ['blank', 'right', 'blank', 'down', 'diag'][i % 5], r = pick(rs), c = pick(cs);
          if (k === 'blank') return numQ('덧셈표의 빈칸에 알맞은 수는 무엇일까요?', r + c, { min: 0, max: 30, near: [sr, -sc], visual: M.opTable('+', rs, cs, add, [r, c]), eq: `${r}+${c}`, hint: `${r} + ${jn(c, '을', '를')} 계산해요.` });
          if (k === 'right') return listQ('색칠한 줄은 오른쪽으로 갈수록 몇씩 커질까요?', [1, 2, 3, 4], sc, { visual: M.opTable('+', rs, cs, add, null, x => x === r), hint: '색칠한 줄에서 이웃한 두 수의 차를 구해 봐요.' });
          if (k === 'down') return listQ('색칠한 줄은 아래로 내려갈수록 몇씩 커질까요?', [1, 2, 3, 4], sr, { visual: M.opTable('+', rs, cs, add, null, (x, y) => y === c), hint: '색칠한 줄에서 이웃한 두 수의 차를 구해 봐요.' });
          return listQ('색칠한 수는 오른쪽 아래로 갈수록 몇씩 커질까요?', [1, 2, 3, 4], sr + sc, { visual: M.opTable('+', rs, cs, add, null, (x, y) => rs.indexOf(x) === cs.indexOf(y)), hint: '색칠한 수에서 이웃한 두 수의 차를 구해 봐요.' });
        },
      },
      {
        id: 'd6a5', name: '곱셈표에서 규칙 찾기', gen(i) {
          const s = R(2, 5), t = R(1, 5), rs = [0, 1, 2, 3, 4].map(j => s + j), cs = [0, 1, 2, 3, 4].map(j => t + j), mul = (r, c) => r * c, k = ['blank', 'right', 'down', 'blank', 'even'][i % 5], r = pick(rs), c = pick(cs);
          if (k === 'blank') return padQ('곱셈표의 빈칸에 알맞은 수를 써요.', r * c, { visual: M.opTable('×', rs, cs, mul, [r, c]), eq: `${r}*${c}`, hint: `${r}단 곱셈구구예요. ${r} × ${jn(c, '을', '를')} 계산해요.` });
          if (k === 'right') return listQ('색칠한 줄은 오른쪽으로 갈수록 몇씩 커질까요?', rs, r, { visual: M.opTable('×', rs, cs, mul, null, x => x === r), hint: `${r}단 곱셈구구는 곱이 ${r}씩 커져요.` });
          if (k === 'down') return listQ('색칠한 줄은 아래로 내려갈수록 몇씩 커질까요?', cs, c, { visual: M.opTable('×', rs, cs, mul, null, (x, y) => y === c), hint: '색칠한 줄에서 이웃한 두 수의 차를 구해 봐요.' });
          const e = pick(rs.filter(x => x % 2 === 0));
          return wordQ('색칠한 줄의 수는 모두 어떤 수일까요?', ['짝수', '홀수'], '짝수', { visual: M.opTable('×', rs, cs, mul, null, x => x === e), hint: `${e}단 곱셈구구의 곱은 모두 둘씩 짝을 지을 수 있어요.` });
        },
      },
      { id: 'd6a6', name: '늘어나는 무늬', gen(i) { const c = pick(COLORS); return growQ(CELL, ['L', 'sq', pick(['row2', 'row3', 'plus', 'L']), 'plus', 'stair'][i % 5], list => M.cells(list, 30, c), '칸이', i); } },
      {
        id: 'd6a7', name: '달력에서 규칙 찾기', gen(i) {
          const mo = month(), k = ['down', 'blank', 'right', 'diag', 'next'][i % 5];
          if (k === 'down') { const d = R(1, 7); return listQ('색칠한 수는 아래로 내려갈수록 몇씩 커질까요?', [1, 6, 7, 8], 7, { visual: mo.cal({ hi: [d, d + 7, d + 14, d + 21] }), hint: '같은 요일은 7일마다 돌아와요.' }); }
          if (k === 'blank') { const d = R(8, mo.days - 7); return numQ('달력의 빈칸에 알맞은 수는 무엇일까요?', d, { min: 1, max: 31, near: [2, -2, 6, 8], visual: mo.cal({ blank: d }), hint: '바로 위의 수보다 7 큰 수예요.' }); }
          if (k === 'right') { let d; do { d = R(1, mo.days - 2); } while (mo.dow(d) > 4); return listQ('색칠한 수는 오른쪽으로 갈수록 몇씩 커질까요?', [1, 2, 7], 1, { visual: mo.cal({ hi: [d, d + 1, d + 2] }), hint: '날짜는 하루에 1씩 커져요.' }); }
          if (k === 'diag') { const right = Math.random() < .5, st = right ? 8 : 6; let d; do { d = R(1, mo.days - 2 * st); } while (right ? mo.dow(d) > 4 : mo.dow(d) < 2); return listQ(`색칠한 수는 ${right ? '오른쪽' : '왼쪽'} 아래로 갈수록 몇씩 커질까요?`, [6, 7, 8, 9], st, { visual: mo.cal({ hi: [d, d + st, d + 2 * st] }), hint: right ? '한 줄 아래(7)로 가고 오른쪽(1)으로 한 칸 더 가요.' : '한 줄 아래(7)로 가고 왼쪽(1)으로 한 칸 돌아와요.' }); }
          const w = R(0, 6), f = mo.first(w);
          return numQ(`색칠한 ${WD[w]}요일의 규칙을 찾아요. 빈칸은 며칠일까요?`, f + 21, { min: 1, max: 31, near: [-1, 1, -7], visual: mo.cal({ hi: [f, f + 7, f + 14], blank: f + 21 }), eq: `${f + 14}+7`, hint: '같은 요일은 7일마다 돌아와요.' });
        },
      },
      {
        id: 'd6a8', name: '생활에서 규칙 찾기', gen(i) {
          const k = ['bus', 'calc', 'shelf', 'busGap', 'calcDir'][i % 5], KEYS = [[7, 8, 9], [4, 5, 6], [1, 2, 3]];
          if (k === 'bus' || k === 'busGap') {
            const gap = pick([10, 15, 20]), t0 = R(6, 9) * 60 + pick([0, 5, 10]), ts = [0, 1, 2, 3].map(j => t0 + gap * j), dg = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, tb = hide => M.table([['버스', ...NTH.slice(0, 4)], ['출발 시각', ...ts.map((t, j) => (j === hide ? '?' : dg(t)))]]);
            if (k === 'busGap') return listQ('버스는 몇 분마다 출발할까요?', [5, 10, 15, 20, 30], gap, { visual: tb(-1), hint: '이웃한 두 출발 시각의 차를 구해 봐요.' });
            return wordQ('출발 시각의 규칙을 찾아요. 넷째 버스는 몇 시 몇 분에 출발할까요?', [fmt(ts[3]), fmt(ts[3] + 5), fmt(ts[3] + gap)], fmt(ts[3]), { visual: tb(3), hint: `버스가 ${gap}분마다 출발해요.` });
          }
          if (k === 'calc') { const v = R(1, 9); return numQ('계산기 숫자판의 빈칸에 알맞은 수는 무엇일까요?', v, { min: 1, max: 9, visual: grid(KEYS, v), hint: '오른쪽으로 1씩, 위로 3씩 커져요.' }); }
          if (k === 'calcDir') { const [say, hi, ans, tip] = pick([['색칠한 수는 위로 올라갈수록 몇씩 커질까요?', [2, 5, 8], 3, '2, 5, 8로 3씩 커져요.'], ['색칠한 수는 오른쪽으로 갈수록 몇씩 커질까요?', [4, 5, 6], 1, '4, 5, 6으로 1씩 커져요.'], ['색칠한 수는 오른쪽 위로 갈수록 몇씩 커질까요?', [1, 5, 9], 4, '1, 5, 9로 4씩 커져요.'], ['색칠한 수는 왼쪽 위로 갈수록 몇씩 커질까요?', [3, 5, 7], 2, '3, 5, 7로 2씩 커져요.']]); return listQ(`계산기 숫자판이에요. ${say}`, [1, 2, 3, 4], ans, { visual: grid(KEYS, -1, hi), hint: tip }); }
          const w = pick([5, 6, 7, 8]), rows = [0, 1, 2].map(r => Array.from({ length: w }, (_, c) => r * w + c + 1)), v = R(w + 1, 3 * w);
          return numQ('신발장 번호의 규칙을 찾아 빈칸에 알맞은 수를 눌러요.', v, { min: 1, max: 3 * w, near: [w > 6 ? 10 : 5, -2, 2], visual: grid(rows, v), hint: `오른쪽으로 1씩, 아래로 ${w}씩 커져요.` });
        },
      },
    ],
  };

  P.addSemester({ id: 's22', name: '2학년 2학기', short: '2-2', units: [d1, d2, d3, d4, d5, d6] });
})(typeof window !== 'undefined' ? window : globalThis);
