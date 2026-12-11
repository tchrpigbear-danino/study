/* 1학년 2학기 — 여섯 단계 × 활동 8개 (problems.js 뒤에 읽는다) */
(function (root) {
  const P = root.Problems, M = root.MathArt;
  const { R, pick, shuffle, hasBatchim, jo, jn, COLORS, card, distinct, fresh, freshQ, native, sino, wordQ, numQ, padQ, listQ, digQ, picQ, calcQ, time: T } = P.kit;
  const IK = M.ICON_KEYS;
  const big = v => `<div class="bignum">${v}</div>`;
  const quote = (w, a, b) => `‘${w}’${hasBatchim(w) ? a : b}`;
  const BOX = '□ 안에 알맞은 수를 눌러요.';
  const labels = list => `<div class="story">${list.map(([name, v]) => card(`<strong>${v}</strong>`, name)).join('')}</div>`;
  const uniq = (n, f) => { const s = new Set(); while (s.size < n) s.add(f()); return [...s]; };

  /* ===== 1단계: 100까지의 수 ===== */
  const DEC = [60, 70, 80, 90];
  const b1 = {
    id: 'b1', name: '100까지의 수', color: '#ff8fb0', icon: 'chick',
    acts: [
      {
        id: 'b1a1', name: '60, 70, 80, 90', gen(i) {
          const t = R(6, 9), n = t * 10, k = ['count', 'bundle', 'read', 'num', 'count'][i % 5];
          if (k === 'count') return padQ(`10개씩 묶음이 ${t}개예요. 모두 몇 개일까요?`, n, { visual: M.rods(t, 0), hint: '십, 이십, 삼십… 10씩 뛰어 세어 봐요.' });
          if (k === 'bundle') return digQ(`${jn(n, '은', '는')} 10개씩 묶음이 몇 개일까요?`, t, { visual: big(n), hint: `${n}의 앞자리 수를 봐요.` });
          const f = pick([sino, native]), hint = f === sino ? '육십, 칠십, 팔십, 구십 하고 읽어요.' : '예순, 일흔, 여든, 아흔 하고 읽어요.';
          if (k === 'read') return wordQ(`${jn(n, '은', '는')} 어떻게 읽을까요?`, [n, ...shuffle(DEC.filter(v => v !== n)).slice(0, 2)].map(f), f(n), { visual: big(n), hint });
          return listQ(`${quote(f(n), '은', '는')} 어떤 수일까요?`, DEC, n, { visual: M.bigWord(f(n)), hint });
        },
      },
      {
        id: 'b1a2', name: '99까지의 수 세기', gen() {
          const t = R(5, 9), o = R(1, 9);
          return padQ('모두 몇 개일까요? 10개씩 묶음과 낱개를 세어 봐요.', t * 10 + o, { visual: M.rods(t, o), hint: `10개씩 묶음 ${t}개와 낱개 ${o}개예요.` });
        },
      },
      {
        id: 'b1a3', name: '수 읽기 (99까지)', gen(i) {
          const n = R(51, 99), t = ['sino', 'nat', 'sinoN', 'natN', 'same'][i % 5], f = t.startsWith('nat') ? native : sino;
          const hint = f === sino ? '육십, 칠십, 팔십, 구십 하고 읽어요.' : '예순, 일흔, 여든, 아흔 하고 읽어요.';
          const wrong = shuffle([...new Set([n + 10, n - 10, n + 1, n - 1, (n % 10) * 10 + Math.floor(n / 10)])].filter(v => v !== n && v >= 51 && v <= 99)).slice(0, 2);
          if (t === 'sino' || t === 'nat') return wordQ(`${jn(n, '은', '는')} 어떻게 읽을까요?`, [n, ...wrong].map(f), f(n), { visual: big(n), hint });
          if (t === 'same') return wordQ(`${quote(native(n), '과', '와')} 같은 수를 나타내는 말을 눌러요.`, [n, ...wrong].map(sino), sino(n), { visual: M.bigWord(native(n)), hint: '먼저 수로 바꾸어 생각해 봐요.' });
          return padQ(`${quote(f(n), '을', '를')} 수로 써요.`, n, { visual: M.bigWord(f(n)), hint });
        },
      },
      {
        id: 'b1a4', name: '수의 순서', gen(i) {
          const t = ['next', 'prev', 'between', 'seq', 'hundred'][i % 5];
          if (t === 'next') { const n = R(50, 98); return numQ(`${n}보다 1 큰 수는 무엇일까요?`, n + 1, { min: 50, max: 100, visual: M.numCards([n, null]), hint: `${n} 바로 다음 수예요.` }); }
          if (t === 'prev') { const n = R(52, 100); return numQ(`${n}보다 1 작은 수는 무엇일까요?`, n - 1, { min: 50, max: 100, visual: M.numCards([null, n]), hint: `${n} 바로 앞의 수예요.` }); }
          if (t === 'between') { const n = R(52, 98); return numQ(`${jn(n - 1, '과', '와')} ${n + 1} 사이에 있는 수는 무엇일까요?`, n, { min: 50, max: 100, visual: M.numCards([n - 1, null, n + 1]), hint: `${n - 1} 바로 다음 수예요.` }); }
          if (t === 'seq') { const st = R(50, 95), b = R(0, 4), seq = [0, 1, 2, 3, 4].map(d => st + d); return numQ('빈칸에 알맞은 수는 무엇일까요?', seq[b], { min: 48, max: 100, visual: M.numCards(seq.map((v, j) => (j === b ? null : v))), hint: '수를 차례대로 읽어 봐요.' }); }
          if (Math.random() < .5) return wordQ('100은 어떻게 읽을까요?', ['백', '십', '천'], '백', { visual: big(100), hint: '99 다음 수는 100이고, 백이라고 읽어요.' });
          return listQ('99보다 1 큰 수는 무엇일까요?', [90, 100, 101, 109], 100, { visual: M.numCards([98, 99, null]), hint: '99 다음 수는 100이에요. 백이라고 읽어요.' });
        },
      },
      {
        id: 'b1a5', name: '10개씩 묶음과 낱개', gen(i) {
          const t = R(5, 9), o = R(1, 9), n = t * 10 + o, k = ['tens', 'ones', 'num', 'tensR', 'onesR'][i % 5];
          if (k === 'tens') return digQ(`${jn(n, '은', '는')} 10개씩 묶음 몇 개와 낱개 ${o}개일까요?`, t, { visual: big(n), hint: `${n}의 앞자리 수가 10개씩 묶음의 수예요.` });
          if (k === 'ones') return digQ(`${jn(n, '은', '는')} 10개씩 묶음 ${t}개와 낱개 몇 개일까요?`, o, { visual: big(n), hint: `${n}의 뒷자리 수가 낱개의 수예요.` });
          if (k === 'num') return padQ(`10개씩 묶음 ${t}개와 낱개 ${o}개인 수를 써요.`, n, { visual: M.table([['10개씩 묶음', t], ['낱개', o]]), hint: `앞자리에 ${t}, 뒷자리에 ${jn(o, '을', '를')} 써요.` });
          return digQ(k === 'tensR' ? '10개씩 묶음은 몇 개일까요?' : '낱개는 몇 개일까요?', k === 'tensR' ? t : o, { visual: card(M.rods(t, o, 18)), hint: k === 'tensR' ? '긴 막대 하나가 10개씩 묶음 하나예요.' : '따로 떨어진 작은 조각을 세어 봐요.' });
        },
      },
      {
        id: 'b1a6', name: '수의 크기 비교', gen(i) {
          const k = ['big2', 'sign', 'small2', 'big3', 'small3'][i % 5];
          if (k === 'sign') { const [a, b] = distinct(2, 51, 99); return { say: '두 수의 크기를 비교해요. □ 안에 알맞은 것을 눌러요.', visual: M.expr(a, '?', b), kind: 'choice', options: [{ label: '>', value: '>' }, { label: '<', value: '<' }], answer: a > b ? '>' : '<', hint: `${jn(a, '은', '는')} ${b}보다 ${a > b ? '커요' : '작아요'}. 벌어진 쪽에 큰 수가 와요.` }; }
          const n = k.endsWith('3') ? 3 : 2, bigger = k.startsWith('big'); let ns;
          do { ns = distinct(n, 51, 99); } while (k === 'small2' && Math.floor(ns[0] / 10) !== Math.floor(ns[1] / 10));
          return { say: n === 2 ? (bigger ? '더 큰 수를 눌러요.' : '더 작은 수를 눌러요.') : (bigger ? '가장 큰 수를 눌러요.' : '가장 작은 수를 눌러요.'), kind: 'choice', options: ns.map(v => ({ label: String(v), value: v })), answer: bigger ? Math.max(...ns) : Math.min(...ns), hint: '10개씩 묶음의 수를 먼저 비교하고, 같으면 낱개를 비교해요.' };
        },
      },
      {
        id: 'b1a7', name: '짝수와 홀수', gen(i) {
          const k = ['pair', 'word', 'even', 'odd', 'word'][i % 5], EO = ['짝수', '홀수'];
          const two = (say, n, o) => Object.assign({ say, kind: 'choice', layout: 'words', options: EO.map(w => ({ label: w, value: w })), answer: EO[n % 2] }, o);
          if (k === 'pair') { const n = R(3, 12); return two(`둘씩 짝을 지었어요. ${jn(n, '은', '는')} 짝수일까요, 홀수일까요?`, n, { visual: card(M.pairsOf(n)), hint: n % 2 ? '짝이 없는 것이 하나 남으면 홀수예요.' : '남는 것 없이 모두 짝을 지으면 짝수예요.' }); }
          if (k === 'word') { const n = R(11, 40); return two(`${jn(n, '은', '는')} 짝수일까요, 홀수일까요?`, n, { visual: big(n), hint: n % 2 ? '낱개의 수가 1, 3, 5, 7, 9이면 홀수예요.' : '낱개의 수가 0, 2, 4, 6, 8이면 짝수예요.' }); }
          const even = k === 'even', ans = R(5, 24) * 2 + (even ? 0 : 1), others = uniq(3, () => R(5, 24) * 2 + (even ? 1 : 0));
          return { say: even ? '짝수를 찾아 눌러요.' : '홀수를 찾아 눌러요.', kind: 'choice', options: shuffle([ans, ...others]).map(v => ({ label: String(v), value: v })), answer: ans, hint: even ? '낱개의 수가 0, 2, 4, 6, 8인 수를 찾아봐요.' : '낱개의 수가 1, 3, 5, 7, 9인 수를 찾아봐요.' };
        },
      },
      {
        id: 'b1a8', name: '100과 뛰어 세기', gen(i) {
          const k = ['ten10', 'jump', 'plus10', 'jump2', 'chart'][i % 5];
          if (k === 'ten10') return listQ('10개씩 묶음이 10개이면 얼마일까요?', [10, 90, 100, 110], 100, { visual: card(M.rods(10, 0, 16)), hint: '십, 이십, … 구십 다음은 백이에요. 100이라고 써요.' });
          if (k === 'plus10') return listQ('90보다 10 큰 수는 무엇일까요?', [91, 99, 100, 110], 100, { visual: M.numCards([70, 80, 90, null]), hint: '10씩 뛰어 세면 70, 80, 90 다음은 100이에요.' });
          if (k === 'chart') { const from = pick([51, 61, 71]), v = from + R(11, 28); return numQ('수 배열표의 빈칸에 알맞은 수는 무엇일까요?', v, { min: 51, max: 100, near: [10, -10], visual: M.chart(from, 3, { blank: v }), hint: '오른쪽으로 1씩, 아래로 10씩 커져요.' }); }
          const s = k === 'jump' ? R(1, 6) * 10 : R(51, 59), seq = [s, s + 10, s + 20, s + 30], b = k === 'jump' ? 3 : R(1, 3);
          return numQ('10씩 뛰어 세고 있어요. 빈칸에 알맞은 수는 무엇일까요?', seq[b], { min: 10, max: 100, near: [10, -10], visual: M.numCards(seq.map((v, j) => (j === b ? null : v))), hint: '10개씩 묶음의 수가 1씩 커져요.' });
        },
      },
    ],
  };

  /* ===== 2단계: 덧셈과 뺄셈 (1) — 받아올림·받아내림이 없는 두 자리 수 ===== */
  const noCarry = two => { const a1 = R(1, 8), a0 = R(1, 8); return [a1 * 10 + a0, (two ? R(1, 9 - a1) : 0) * 10 + R(1, 9 - a0)]; };
  const noBorrow = two => { const a1 = R(2, 9), a0 = R(1, 9); return [a1 * 10 + a0, (two ? R(1, a1 - 1) : 0) * 10 + R(1, a0)]; };
  const rodsOf = n => M.rods(Math.floor(n / 10), n % 10, 13);
  const withRods = (a, sym, b) => M.stack(`<div class="story">${rodsOf(a)}<b>${sym}</b>${rodsOf(b)}</div>`, M.expr(a, sym, b, '=', '?'));
  const oneRods = (a, b) => M.stack(rodsOf(a), M.expr(a, '−', b, '=', '?'));
  const b2 = {
    id: 'b2', name: '덧셈과 뺄셈 (1)', color: '#ffb24d', icon: 'cupcake',
    acts: [
      { id: 'b2a1', name: '몇십몇 + 몇', gen(i) { let [a, b] = noCarry(false); const big2 = a; if (i % 5 === 4) [a, b] = [b, a]; return calcQ(a, '+', b, { visual: i < 2 ? withRods(a, '+', b) : 0, hint: `낱개끼리 더해요. ${big2}의 10개씩 묶음은 그대로예요.` }); } },
      {
        id: 'b2a2', name: '몇십 + 몇십', gen(i) {
          if (i % 5 >= 3) { const a = R(2, 9) * 10, b = R(1, 9); return calcQ(a, '+', b, { hint: `10개씩 묶음 ${a / 10}개와 낱개 ${b}개예요.` }); }
          const a = R(1, 8), b = R(1, 9 - a); return calcQ(a * 10, '+', b * 10, { visual: i < 2 ? withRods(a * 10, '+', b * 10) : 0, hint: `10개씩 묶음 ${a}개와 ${b}개를 더해요.` });
        },
      },
      { id: 'b2a3', name: '몇십몇 + 몇십몇', gen(i) { const [a, b] = noCarry(true); return calcQ(a, '+', b, { visual: i < 2 ? withRods(a, '+', b) : 0, vert: i % 5 >= 3, hint: '10개씩 묶음끼리, 낱개끼리 더해요.' }); } },
      { id: 'b2a4', name: '몇십몇 − 몇', gen(i) { const [a, b] = noBorrow(false); return calcQ(a, '-', b, { visual: i < 2 ? oneRods(a, b) : 0, hint: `낱개 ${a % 10}개에서 ${b}개를 빼요. 10개씩 묶음은 그대로예요.` }); } },
      {
        id: 'b2a5', name: '몇십 − 몇십', gen(i) {
          if (i % 5 >= 3) { const [a] = noBorrow(false), b = R(1, Math.floor(a / 10) - 1) * 10; return calcQ(a, '-', b, { hint: `10개씩 묶음 ${Math.floor(a / 10)}개에서 ${b / 10}개를 빼요. 낱개는 그대로예요.` }); }
          const a = R(2, 9), b = R(1, a - 1); return calcQ(a * 10, '-', b * 10, { visual: i < 2 ? oneRods(a * 10, b * 10) : 0, hint: `10개씩 묶음 ${a}개에서 ${b}개를 빼요.` });
        },
      },
      { id: 'b2a6', name: '몇십몇 − 몇십몇', gen(i) { const [a, b] = noBorrow(true); return calcQ(a, '-', b, { visual: i < 2 ? oneRods(a, b) : 0, vert: i % 5 >= 3, hint: '10개씩 묶음끼리, 낱개끼리 빼요.' }); } },
      {
        id: 'b2a7', name: '덧셈과 뺄셈 이야기', gen(i) {
          if (i % 2 === 0) {
            const [a, b] = noCarry(true), [say, x, y] = pick([
              [`빨간 구슬 ${a}개와 파란 구슬 ${b}개가 있어요. 구슬은 모두 몇 개일까요?`, '빨간 구슬', '파란 구슬'],
              [`동화책 ${a}권과 과학책 ${b}권이 있어요. 책은 모두 몇 권일까요?`, '동화책', '과학책'],
              [`줄넘기를 어제 ${a}번, 오늘 ${b}번 했어요. 모두 몇 번 했을까요?`, '어제', '오늘'],
              [`남학생 ${a}명과 여학생 ${b}명이 있어요. 학생은 모두 몇 명일까요?`, '남학생', '여학생']]);
            return padQ(say, a + b, { visual: labels([[x, a], [y, b]]), eq: `${a}+${b}`, hint: `${a} 더하기 ${jn(b, '을', '를')} 계산해요.` });
          }
          const [a, b] = noBorrow(true), [say, x, y] = pick([
            [`색종이 ${a}장 중에서 ${b}장을 썼어요. 남은 색종이는 몇 장일까요?`, '처음', '쓴 것'],
            [`사탕 ${a}개 중에서 ${b}개를 먹었어요. 남은 사탕은 몇 개일까요?`, '처음', '먹은 것'],
            [`닭이 ${a}마리, 오리가 ${b}마리 있어요. 닭은 오리보다 몇 마리 더 많을까요?`, '닭', '오리'],
            [`딱지 ${a}장 중에서 ${b}장을 동생에게 주었어요. 남은 딱지는 몇 장일까요?`, '처음', '준 것']]);
          return padQ(say, a - b, { visual: labels([[x, a], [y, b]]), eq: `${a}-${b}`, hint: `${a} 빼기 ${jn(b, '을', '를')} 계산해요.` });
        },
      },
      {
        id: 'b2a8', name: '알맞은 식과 수', gen(i) {
          const k = ['target', 'fillAdd', 'bigger', 'fillSub', 'target'][i % 5];
          const ex = () => { if (Math.random() < .5) { const [a, b] = noCarry(true); return [`${a} + ${b}`, a + b]; } const [a, b] = noBorrow(true); return [`${a} − ${b}`, a - b]; };
          if (k === 'target') { const es = []; while (es.length < 3) { const e = ex(); if (es.every(x => x[1] !== e[1])) es.push(e); } return wordQ(`계산한 값이 ${jn(es[0][1], '이', '가')} 되는 식을 눌러요.`, es.map(e => e[0]), es[0][0], { hint: '식을 하나씩 계산해 봐요.' }); }
          if (k === 'bigger') { let p, q; do { p = ex(); q = ex(); } while (p[1] === q[1]); return wordQ('계산한 값이 더 큰 식을 눌러요.', [p[0], q[0]], p[1] > q[1] ? p[0] : q[0], { hint: `${p[0]} = ${p[1]}, ${q[0]} = ${jn(q[1], '이에요', '예요')}.` }); }
          if (k === 'fillAdd') { const [a, b] = noCarry(false); return digQ(BOX, b, { visual: M.expr(a, '+', '?', '=', a + b), eq: `${a}+${b}=${a + b}`, hint: `${a}에서 ${a + b}까지 몇 번 더 세어야 할까요?` }); }
          const [a, b] = noBorrow(false); return digQ(BOX, b, { visual: M.expr(a, '−', '?', '=', a - b), eq: `${a}-${b}=${a - b}`, hint: `${a}에서 ${a - b}까지 거꾸로 몇 번 세어야 할까요?` });
        },
      },
    ],
  };

  /* ===== 3단계: 모양과 시각 ===== */
  const FL = { quad: '네모 모양', tri: '세모 모양', circle: '동그라미 모양' }, FK = ['quad', 'tri', 'circle'], FC = { quad: '#7fb8ff', tri: '#ffd84d', circle: '#ff8fb0' };
  const FO = M.FLATOBJ, FOK = M.FLATOBJ_KEYS, foOf = c => FOK.filter(k => FO[k].cls === c);
  const fbins = (size = 104) => FK.map(c => ({ html: card(M.flat(c, FC[c], size), FL[c]), value: c }));
  const fhint = c => (c === 'circle' ? '뾰족한 부분이 없고 둥글어요.' : c === 'tri' ? '뾰족한 부분이 3군데 있어요.' : '뾰족한 부분이 4군데 있어요.');
  const HOURS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], HOURS2 = HOURS.filter(h => h !== 6 && h !== 12);
  const nextH = h => h % 12 + 1, prevH = h => (h + 10) % 12 + 1;
  const clockOpt = (h, m, size = 168) => ({ html: M.clock(h, m, size), value: h * 100 + m });
  const b3 = {
    id: 'b3', name: '모양과 시각', color: '#7fb8ff', icon: 'balloon',
    acts: [
      { id: 'b3a1', name: '네모, 세모, 동그라미', gen(i, ctx, g) { const k = fresh(ctx, g ? foOf(g) : FOK), c = FO[k].cls; return picQ(`${jo(FO[k].name, '은', '는')} 어떤 모양일까요?`, fbins(), c, { visual: card(M.fobj(k, 190)), tag: c, hint: fhint(c) }); } },
      {
        id: 'b3a2', name: '같은 모양 물건 찾기', gen(i, ctx, g) {
          const c = g || FK[i % 3], ks = shuffle(FK.map(x => (x === c ? fresh(ctx, foOf(x)) : pick(foOf(x)))));
          return picQ(`${FL[c]}인 물건을 눌러요.`, ks.map(k => ({ html: card(M.fobj(k, 130), FO[k].name), value: k })), ks.find(k => FO[k].cls === c), { visual: card(M.flat(c, FC[c], 120), FL[c]), tag: c, hint: fhint(c) });
        },
      },
      {
        id: 'b3a3', name: '모양의 특징', gen(i, ctx, g) {
          if (i % 5 >= 3) {
            const c = g || pick(FK), line = i % 5 === 4 && c !== 'circle', ans = c === 'circle' ? 0 : c === 'tri' ? 3 : 4;
            return listQ(line ? `${FL[c]}에는 곧은 선이 몇 개 있을까요?` : `${FL[c]}에는 뾰족한 부분이 몇 군데 있을까요?`, [0, 2, 3, 4], ans, { visual: card(M.flat(c, FC[c], 170)), tag: c, hint: line ? '곧은 선을 하나씩 짚으며 세어 봐요.' : '뾰족한 부분을 하나씩 짚으며 세어 봐요.' });
          }
          const [say, c] = freshQ(ctx, [['뾰족한 부분이 3군데 있는 모양을 눌러요.', 'tri'], ['뾰족한 부분이 4군데 있는 모양을 눌러요.', 'quad'], ['뾰족한 부분이 없는 모양을 눌러요.', 'circle'], ['곧은 선이 3개 있는 모양을 눌러요.', 'tri'], ['곧은 선이 4개 있는 모양을 눌러요.', 'quad'], ['곧은 선이 없고 둥근 모양을 눌러요.', 'circle']], g);
          return picQ(say, fbins(130), c, { tag: c, hint: fhint(c) });
        },
      },
      {
        id: 'b3a4', name: '꾸민 모양 세기', gen(i, ctx, g) {
          const ns = shuffle(pick([[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4], [2, 3, 5], [1, 4, 5]])), cnt = { quad: ns[0], tri: ns[1], circle: ns[2] }, cs = shuffle(COLORS);
          const pic = M.scatterOf(shuffle(FK.flatMap((c, j) => Array.from({ length: cnt[c] }, (_, n) => M.flat(c, cs[(j * 2 + n) % 6], 84, c === 'quad' ? n % 2 : 0, c === 'circle' ? 0 : pick([0, 0, 90, 180]))))));
          if (i % 5 >= 3) { const most = i % 5 === 3, want = most ? Math.max(...ns) : Math.min(...ns), ans = FK.find(c => cnt[c] === want); return picQ(most ? '가장 많은 모양을 눌러요.' : '가장 적은 모양을 눌러요.', fbins(84), ans, { visual: pic, tag: ans, hint: '모양마다 몇 개인지 세어서 비교해 봐요.' }); }
          const c = g || pick(FK); return listQ(`${jo(FL[c], '은', '는')} 모두 몇 개일까요?`, [1, 2, 3, 4, 5], cnt[c], { visual: pic, tag: c, hint: `${FL[c]}만 골라서 하나씩 세어 봐요.` });
        },
      },
      {
        id: 'b3a5', name: '몇 시', gen(i, ctx) {
          const h = fresh(ctx, HOURS), k = ['read', 'read', 'pick', 'digital', 'read'][i % 5], hs = [h, nextH(h), prevH(h)];
          if (k === 'pick') return picQ(`${T(h, 0)}를 나타내는 시계를 눌러요.`, shuffle(hs).map(x => clockOpt(x, 0)), h * 100, { hint: `긴바늘이 12, 짧은바늘이 ${jn(h, '을', '를')} 가리켜요.` });
          return wordQ('시계가 나타내는 시각을 눌러요.', hs.map(x => T(x, 0)), T(h, 0), { visual: k === 'digital' ? M.digital(h, 0) : M.clock(h, 0, 250), hint: k === 'digital' ? '앞의 수가 시를 나타내요.' : `긴바늘이 12를 가리키면 몇 시예요. 짧은바늘을 봐요.` });
        },
      },
      {
        id: 'b3a6', name: '몇 시 30분', gen(i, ctx) {
          const h = fresh(ctx, HOURS), k = ['read', 'read', 'pick', 'digital', 'read'][i % 5];
          if (k === 'pick') return picQ(`${T(h, 30)}을 나타내는 시계를 눌러요.`, shuffle([[h, 30], [nextH(h), 30], [h, 0]]).map(x => clockOpt(x[0], x[1])), h * 100 + 30, { hint: `긴바늘이 6, 짧은바늘이 ${jn(h, '과', '와')} ${nextH(h)} 사이를 가리켜요.` });
          return wordQ('시계가 나타내는 시각을 눌러요.', [T(h, 30), T(nextH(h), 30), T(h, 0)], T(h, 30), { visual: k === 'digital' ? M.digital(h, 30) : M.clock(h, 30, 250), hint: k === 'digital' ? '앞의 수가 시, 뒤의 수가 분을 나타내요.' : `긴바늘이 6이면 30분이에요. 짧은바늘은 ${jn(h, '을', '를')} 지났어요.` });
        },
      },
      {
        id: 'b3a7', name: '알맞은 시계 찾기', gen(i, ctx) {
          // 긴바늘과 짧은바늘을 바꾸어 놓은 시계를 함께 보여 준다
          const h = fresh(ctx, HOURS2), half = i % 2 === 1, m = half ? 30 : 0, opts = half ? [[h, 30], [6, h * 5], [nextH(h), 30]] : [[h, 0], [12, h * 5], [h, 30]];
          return picQ(`${T(h, m)}${half ? '을' : '를'} 나타내는 시계를 눌러요.`, shuffle(opts).map(x => clockOpt(x[0], x[1])), h * 100 + m, { visual: i % 5 >= 3 ? M.digital(h, m) : '', hint: half ? `짧은바늘이 ${jn(h, '과', '와')} ${nextH(h)} 사이, 긴바늘이 6을 가리켜요.` : `짧은바늘이 ${h}, 긴바늘이 12를 가리켜요.` });
        },
      },
      {
        id: 'b3a8', name: '긴바늘과 짧은바늘', gen(i, ctx) {
          const h = fresh(ctx, HOURS2), k = ['long0', 'short0', 'long30', 'between', 'what'][i % 5], four = [6, 12, h, nextH(h)], bt = x => `${jn(x, '과', '와')} ${nextH(x)} 사이`;
          if (k === 'long0') return listQ(`${h}시일 때 긴바늘이 가리키는 수는 무엇일까요?`, four, 12, { visual: M.clock(h, 0, 240), hint: '몇 시일 때 긴바늘은 언제나 12를 가리켜요.' });
          if (k === 'short0') return listQ(`${h}시일 때 짧은바늘이 가리키는 수는 무엇일까요?`, four, h, { visual: M.clock(h, 0, 240), hint: '짧고 굵은 바늘이 가리키는 수를 읽어요.' });
          if (k === 'long30') return listQ(`${h}시 30분일 때 긴바늘이 가리키는 수는 무엇일까요?`, four, 6, { visual: M.clock(h, 30, 240), hint: '몇 시 30분일 때 긴바늘은 언제나 6을 가리켜요.' });
          if (k === 'between') return wordQ(`${h}시 30분일 때 짧은바늘은 어디에 있을까요?`, [bt(h), bt(prevH(h)), bt(nextH(h))], bt(h), { visual: M.clock(h, 30, 240), hint: `${h}시를 지나 ${nextH(h)}시로 가는 중이에요.` });
          const half = Math.random() < .5;
          return wordQ(half ? `긴바늘이 6, 짧은바늘이 ${bt(h)}에 있어요. 몇 시 몇 분일까요?` : `긴바늘이 12, 짧은바늘이 ${jn(h, '을', '를')} 가리켜요. 몇 시일까요?`, half ? [T(h, 30), T(nextH(h), 30), T(6, 0)] : [T(h, 0), T(12, 0), T(h, 30)], T(h, half ? 30 : 0), { visual: M.clock(h, half ? 30 : 0, 240), hint: half ? '긴바늘이 6을 가리키면 몇 시 30분이에요.' : '긴바늘이 12를 가리키면 몇 시예요.' });
        },
      },
    ],
  };

  /* ===== 4단계: 덧셈과 뺄셈 (2) — 세 수의 계산, 10 만들기 ===== */
  const dots3 = (a, b, c) => `<div class="story">${M.dots(a, COLORS[0], 30)}<span class="gap"></span>${M.dots(b, COLORS[2], 30)}<span class="gap"></span>${M.dots(c, COLORS[3], 30)}</div>`;
  const small3 = () => { let a, b, c; do { a = R(1, 6); b = R(1, 5); c = R(1, 5); } while (a + b + c > 9); return [a, b, c]; };
  const plus = ok => { for (; ;) { const p = R(1, 9), q = R(1, 9); if ((p + q === 10) === ok && p + q >= 7 && p + q <= 13) return `${p} + ${q}`; } };
  const b4 = {
    id: 'b4', name: '덧셈과 뺄셈 (2)', color: '#7ccf8a', icon: 'mushroom',
    acts: [
      { id: 'b4a1', name: '세 수의 덧셈', gen(i) { const [a, b, c] = small3(); return digQ('세 수를 더하면 얼마일까요?', a + b + c, { visual: (i < 2 ? dots3(a, b, c) : '') + M.expr(a, '+', b, '+', c, '=', '?'), eq: `${a}+${b}+${c}`, hint: `${a} + ${b} = ${a + b}, 여기에 ${jn(c, '을', '를')} 더해요.` }); } },
      {
        id: 'b4a2', name: '세 수의 뺄셈', gen(i) {
          const a = R(5, 9), b = R(1, a - 2), c = R(1, a - b);
          return digQ('앞에서부터 차례로 빼면 얼마일까요?', a - b - c, { visual: (i < 2 ? `<div class="story">${M.rowsOf(a, pick(IK), 60, b + c)}</div>` : '') + M.expr(a, '−', b, '−', c, '=', '?'), eq: `${a}-${b}-${c}`, hint: `${a} − ${b} = ${a - b}, 여기에서 ${jn(c, '을', '를')} 빼요.` });
        },
      },
      {
        id: 'b4a3', name: '10이 되는 더하기', gen(i) {
          const a = R(1, 9), b = 10 - a, k = ['fill', 'pair', 'fill2', 'sum', 'fill'][i % 5];
          if (k === 'sum') return listQ(`${a} 더하기 ${jn(b, '은', '는')} 얼마일까요?`, [8, 9, 10, 11], 10, { visual: M.stack(M.frame2(a, b), M.expr(a, '+', b, '=', '?')), eq: `${a}+${b}`, hint: '10칸이 모두 찼어요.' });
          if (k === 'pair') return digQ(`더해서 10이 되는 두 수를 찾아요. ${jn(a, '과', '와')} 짝이 되는 수는 무엇일까요?`, b, { visual: `<div class="frames">${M.tenFrame(a)}</div>`, eq: `${a}+${b}=10`, hint: '빈칸이 몇 칸인지 세어 봐요.' });
          return digQ(BOX, b, { visual: k === 'fill' ? M.expr(a, '+', '?', '=', 10) : M.expr('?', '+', a, '=', 10), eq: `${a}+${b}=10`, hint: `${a}에서 10까지 몇 번 더 세어야 할까요?` });
        },
      },
      {
        id: 'b4a4', name: '10에서 빼기', gen(i) {
          const a = R(1, 9), k = ['pic', 'fill', 'story', 'sub', 'fill'][i % 5], hint = `${jn(a, '과', '와')} 더해서 10이 되는 수를 생각해요.`;
          if (k === 'fill') return digQ(BOX, a, { visual: M.expr(10, '−', '?', '=', 10 - a), eq: `10-${a}=${10 - a}`, hint: `${10 - a}에 얼마를 더하면 10이 될까요?` });
          const say = k === 'story' ? pick([`풍선 10개 중에서 ${a}개가 터졌어요. 남은 풍선은 몇 개일까요?`, `쿠키 10개 중에서 ${a}개를 먹었어요. 남은 쿠키는 몇 개일까요?`, `새 10마리 중에서 ${a}마리가 날아갔어요. 남은 새는 몇 마리일까요?`]) : `10 빼기 ${jn(a, '은', '는')} 얼마일까요?`;
          return digQ(say, 10 - a, { visual: (k === 'pic' ? `<div class="story">${M.rowsOf(10, pick(IK), 56, a)}</div>` : '') + M.expr(10, '−', a, '=', '?'), eq: `10-${a}`, hint });
        },
      },
      {
        id: 'b4a5', name: '10을 만들어 더하기', gen(i) {
          const a = R(1, 9), b = 10 - a, c = R(1, 9), [x, y, z] = [[a, b, c], [c, a, b], [a, c, b]][i % 3];
          return numQ('10이 되는 두 수를 먼저 더해요. 모두 얼마일까요?', 10 + c, { min: 10, max: 19, visual: M.expr(x, '+', y, '+', z, '=', '?'), eq: `${x}+${y}+${z}`, hint: `${jn(a, '과', '와')} ${jn(b, '을', '를')} 더하면 10이에요. 10에 ${jn(c, '을', '를')} 더해요.` });
        },
      },
      {
        id: 'b4a6', name: '10이 되는 두 수', gen() {
          let x, y; do { x = R(1, 9); y = R(1, 9); } while (x === 5 || y === x || y === 10 - x);
          const nums = shuffle([x, 10 - x, y]), pairs = [[0, 1], [0, 2], [1, 2]].map(([p, q]) => [`${jn(nums[p], '과', '와')} ${nums[q]}`, nums[p] + nums[q]]);
          return wordQ('세 수 가운데 더해서 10이 되는 두 수를 눌러요.', pairs.map(p => p[0]), pairs.find(p => p[1] === 10)[0], { visual: M.numCards(nums).replace(/<i><\/i>/g, ''), hint: `${jn(x, '과', '와')} 더해서 10이 되는 수를 찾아봐요.` });
        },
      },
      {
        id: 'b4a7', name: '세 수 이야기', gen(i) {
          const k = ['add', 'sub', 'add', 'sub', 'ten'][i % 5];
          if (k === 'ten') { const a = R(1, 9), c = R(1, 9); return numQ(`연필이 ${a}자루, ${10 - a}자루, ${c}자루 있어요. 모두 몇 자루일까요?`, 10 + c, { min: 10, max: 19, visual: M.expr(a, '+', 10 - a, '+', c, '=', '?'), eq: `${a}+${10 - a}+${c}`, hint: `${jn(a, '과', '와')} ${jn(10 - a, '을', '를')} 먼저 더하면 10이에요.` }); }
          if (k === 'add') { const [a, b, c] = small3(); return digQ(pick([`사과 ${a}개, 귤 ${b}개, 감 ${c}개가 있어요. 과일은 모두 몇 개일까요?`, `빨간 꽃 ${a}송이, 노란 꽃 ${b}송이, 흰 꽃 ${c}송이가 있어요. 모두 몇 송이일까요?`, `개 ${a}마리, 고양이 ${b}마리, 토끼 ${c}마리가 있어요. 모두 몇 마리일까요?`]), a + b + c, { visual: M.expr(a, '+', b, '+', c, '=', '?'), eq: `${a}+${b}+${c}`, hint: '세 수를 차례로 더해요.' }); }
          const a = R(6, 9), b = R(1, a - 3), c = R(1, a - b - 1);
          return digQ(pick([`사탕 ${a}개 중에서 ${b}개를 먹고, 또 ${c}개를 먹었어요. 남은 사탕은 몇 개일까요?`, `버스에 ${a}명이 있었는데 ${b}명이 내리고, 또 ${c}명이 내렸어요. 몇 명이 남았을까요?`, `풍선 ${a}개 중에서 ${b}개가 터지고, 또 ${c}개가 날아갔어요. 몇 개가 남았을까요?`]), a - b - c, { visual: M.expr(a, '−', b, '−', c, '=', '?'), eq: `${a}-${b}-${c}`, hint: '앞에서부터 차례로 빼요.' });
        },
      },
      {
        id: 'b4a8', name: '10을 만드는 식', gen(i) {
          const k = ['ten', 'not', 'sub', 'ten', 'sub'][i % 5];
          if (k === 'ten') { const good = plus(true); return wordQ('계산한 값이 10이 되는 식을 눌러요.', [good, ...uniq(2, () => plus(false))], good, { hint: '더해서 10이 되는 두 수를 떠올려 봐요.' }); }
          if (k === 'not') { const bad = plus(false); return wordQ('계산한 값이 10이 아닌 식을 눌러요.', [bad, ...uniq(2, () => plus(true))], bad, { hint: '식을 하나씩 계산해 봐요.' }); }
          const v = R(1, 9), ws = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== v)).slice(0, 2);
          return wordQ(`계산한 값이 ${jn(v, '이', '가')} 되는 식을 눌러요.`, [v, ...ws].map(x => `10 − ${10 - x}`), `10 − ${10 - v}`, { hint: `10에서 얼마를 빼면 ${jn(v, '이', '가')} 될까요?` });
        },
      },
    ],
  };

  /* ===== 5단계: 규칙 찾기 ===== */
  const rep = (core, n) => Array.from({ length: n }, (_, j) => core[j % core.length]);
  // 자리에 따라 무늬가 어려워진다: AB → AAB·ABB → ABC → 가운데 빈칸 → AABB
  const patt = i => { const core = [[0, 1], pick([[0, 0, 1], [0, 1, 1]]), [0, 1, 2], pick([[0, 0, 1], [0, 1, 1], [0, 1, 2]]), [0, 0, 1, 1]][i % 5], n = core.length * 2 + 2; return { core, n, list: rep(core, n), blank: i % 5 < 3 ? n - 1 : R(core.length, n - 2) }; };
  const pHint = '처음부터 소리 내어 읽으며 되풀이되는 부분을 찾아봐요.';
  const b5 = {
    id: 'b5', name: '규칙 찾기', color: '#b79cff', icon: 'butterfly',
    acts: [
      { id: 'b5a1', name: '물건 규칙', gen(i) { const { list, blank } = patt(i), ks = shuffle(IK).slice(0, 3); return picQ('규칙에 따라 빈칸에 알맞은 것을 눌러요.', ks.map(k => ({ html: M.icon(k, 96), value: k })), ks[list[blank]], { visual: M.seq(list.map((v, j) => (j === blank ? null : M.icon(ks[v], 76)))), hint: pHint }); } },
      { id: 'b5a2', name: '모양 규칙', gen(i) { const { list, blank } = patt(i), ks = shuffle(FK); return picQ('규칙에 따라 빈칸에 알맞은 모양을 눌러요.', ks.map(k => ({ html: M.flat(k, FC[k], 96), value: k })), ks[list[blank]], { visual: M.seq(list.map((v, j) => (j === blank ? null : M.flat(ks[v], FC[ks[v]], 72)))), hint: pHint }); } },
      {
        id: 'b5a3', name: '되풀이되는 부분', gen(i) {
          const core = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2], pick([[0, 0, 1], [0, 1, 1]])][i % 5], L = core.length, ks = shuffle(IK).slice(0, 3), list = rep(core, L * 3);
          const alt = L === 2 ? [0, 0, 1] : core.join() === '0,0,1' ? [0, 1, 1] : core.join() === '0,1,1' ? [0, 0, 1] : [0, 2, 1];
          const draw = a => `<div class="grp">${a.map(v => M.icon(ks[v], 70)).join('')}</div>`;
          return picQ('되풀이되는 부분을 눌러요.', shuffle([core, list.slice(0, L + 1), alt].map((a, j) => ({ html: draw(a), value: j }))), 0, { visual: M.seq(list.map(v => M.icon(ks[v], 66)), 'sm'), hint: '처음부터 읽어 보고, 어디에서 다시 시작하는지 찾아봐요.' });
        },
      },
      {
        id: 'b5a4', name: '수 뛰어 세기 규칙', gen(i) {
          const step = [2, 5, 10, -2, pick([3, -5, -10])][i % 5];
          const st = step === 2 ? R(1, 20) : step === 5 ? R(1, 6) * 5 : step === 10 ? R(1, 5) * 10 + pick([0, 0, R(1, 9)]) : step === -2 ? R(12, 30) : step === 3 ? R(1, 10) : step === -5 ? R(6, 12) * 5 : R(5, 9) * 10 + R(0, 9);
          const seq = [0, 1, 2, 3, 4].map(j => st + step * j), b = i % 5 < 2 ? 4 : R(1, 3);
          return numQ('규칙에 따라 빈칸에 알맞은 수는 무엇일까요?', seq[b], { min: 0, max: 100, near: [step, -step], visual: M.numCards(seq.map((v, j) => (j === b ? null : v))), hint: `${Math.abs(step)}씩 ${step > 0 ? '커지고' : '작아지고'} 있어요.` });
        },
      },
      {
        id: 'b5a5', name: '되풀이되는 수', gen(i) {
          const { list, blank } = patt(i), ns = distinct(3, 1, 9);
          return listQ('수가 되풀이돼요. 빈칸에 알맞은 수는 무엇일까요?', ns, ns[list[blank]], { visual: M.seq(list.map((v, j) => (j === blank ? null : ns[v]))), hint: pHint });
        },
      },
      {
        id: 'b5a6', name: '수 배열표 규칙', gen(i) {
          const from = pick([1, 11, 21, 31, 41, 51, 61]), k = ['right', 'down', 'blank', 'diag', 'blank'][i % 5];
          if (k === 'blank') { const v = from + R(11, 38); return numQ('수 배열표의 빈칸에 알맞은 수는 무엇일까요?', v, { min: 1, max: 100, near: [10, -10], visual: M.chart(from, 4, { blank: v }), hint: '오른쪽으로 1씩, 아래로 10씩 커져요.' }); }
          if (k === 'right') { const r = R(0, 3); return listQ('색칠한 수는 오른쪽으로 갈수록 몇씩 커질까요?', [1, 2, 5, 10], 1, { visual: M.chart(from, 4, { hi: Array.from({ length: 10 }, (_, j) => from + r * 10 + j) }), hint: '색칠한 수를 차례로 읽어 봐요.' }); }
          if (k === 'down') { const c = R(0, 9); return listQ('색칠한 수는 아래로 내려갈수록 몇씩 커질까요?', [1, 2, 5, 10], 10, { visual: M.chart(from, 4, { hi: [0, 1, 2, 3].map(j => from + c + j * 10) }), hint: '10개씩 묶음의 수가 1씩 커져요.' }); }
          const c = R(0, 6); return listQ('색칠한 수는 몇씩 커질까요?', [1, 9, 10, 11], 11, { visual: M.chart(from, 4, { hi: [0, 1, 2, 3].map(j => from + c + j * 11) }), hint: '아래로 한 칸(10), 오른쪽으로 한 칸(1)씩 가요.' });
        },
      },
      {
        id: 'b5a7', name: '규칙을 바꾸어 나타내기', gen(i) {
          const core = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2], pick([[0, 0, 1], [0, 1, 2]])][i % 5], n = core.length === 2 ? 6 : 8, list = rep(core, n), b = R(core.length, n - 1);
          const ks = shuffle(IK).slice(0, 3), toNum = i % 2 === 0, ns = pick([[1, 2, 3], [2, 4, 6], [0, 1, 2], [1, 3, 5]]), fs = shuffle(FK);
          const visual = `<div class="seq sm two">${list.map((v, j) => `<span>${M.icon(ks[v], 62)}</span>` + (j === b ? '<span class="q">?</span>' : `<span>${toNum ? ns[v] : M.flat(fs[v], FC[fs[v]], 56)}</span>`)).join('')}</div>`;
          if (toNum) return listQ('규칙을 수로 나타냈어요. 빈칸에 알맞은 수는 무엇일까요?', ns, ns[list[b]], { visual, hint: '같은 물건은 같은 수로 나타냈어요.' });
          return picQ('규칙을 모양으로 나타냈어요. 빈칸에 알맞은 모양을 눌러요.', fs.map(k => ({ html: M.flat(k, FC[k], 90), value: k })), fs[list[b]], { visual, hint: '같은 물건은 같은 모양으로 나타냈어요.' });
        },
      },
      {
        id: 'b5a8', name: '무늬 꾸미기', gen(i) {
          const m = [2, 2, 3, 3, 2][i % 5], shift = [1, 1, 1, 2, 1][i % 5], cs = shuffle(COLORS).slice(0, 3), nr = i % 5 >= 2 ? 3 : 2;
          const rows = Array.from({ length: nr }, (_, r) => Array.from({ length: 6 }, (_, x) => cs[(x + r * shift) % m]));
          const by = R(0, nr - 1), bx = R(1, 5), ans = rows[by][bx]; rows[by][bx] = null;
          return picQ('규칙에 따라 색칠하고 있어요. 빈칸에 알맞은 색을 눌러요.', cs.map(c => ({ html: M.flat('circle', c, 84), value: c })), ans, { visual: card(M.colorGrid(rows)), hint: '옆으로 한 줄씩 읽어 보고, 되풀이되는 색을 찾아봐요.' });
        },
      },
    ],
  };

  /* ===== 6단계: 덧셈과 뺄셈 (3) — 받아올림·받아내림이 있는 한 자리 수 ===== */
  const carry = () => { const a = R(2, 9); return [a, R(11 - a, 9)]; };
  const borrow = () => { const n = R(11, 18); return [n, R(n - 9, 9)]; };
  const line = (...t) => M.expr(...t).replace('class="eq"', 'class="eq sm"');
  const b6 = {
    id: 'b6', name: '덧셈과 뺄셈 (3)', color: '#ff9a4d', icon: 'fish',
    acts: [
      { id: 'b6a1', name: '이어 세어 더하기', gen() { const [a, b] = carry(); return calcQ(a, '+', b, { visual: M.stack(M.frame2(a, b), M.expr(a, '+', b, '=', '?')), hint: `${a}에서 ${b}만큼 이어서 세어 봐요.` }); } },
      {
        id: 'b6a2', name: '10을 만들어 더하기', gen(i) {
          const [a, b] = carry(), need = 10 - a, rest = b - need, k = ['split', 'ten', 'sum', 'ten', 'sum'][i % 5];
          if (k === 'split') return digQ(`${a} + ${jn(b, '을', '를')} 계산하려고 해요. ${jn(b, '을', '를')} ${jn(need, '과', '와')} 얼마로 가르면 될까요?`, rest, { visual: M.bond([b], [need, '?']), eq: `${need}+${rest}=${b}`, hint: `${a}에 ${jn(need, '을', '를')} 더하면 10이 돼요.` });
          if (k === 'ten') return digQ(BOX, rest, { visual: M.stack(M.frame2(a, b), M.expr(a, '+', b, '=', 10, '+', '?')), eq: `${a}+${b}=10+${rest}`, hint: `${a}에 ${jn(need, '을', '를')} 더해 10을 만들면 ${jn(rest, '이', '가')} 남아요.` });
          return calcQ(a, '+', b, { visual: M.stack(M.frame2(a, b), M.expr(a, '+', b, '=', '?')), hint: `${a}에 ${jn(need, '을', '를')} 더해 10을 만들고, 남은 ${jn(rest, '을', '를')} 더해요.` });
        },
      },
      {
        id: 'b6a3', name: '덧셈하기', gen(i) {
          const [a, b] = carry();
          if (i % 5 === 4) return digQ(BOX, b, { visual: M.expr(a, '+', '?', '=', a + b), eq: `${a}+${b}=${a + b}`, hint: `${a}에서 ${a + b}까지 몇 번 더 세어야 할까요?` });
          return calcQ(a, '+', b, { vert: i % 5 === 3, hint: `${a}에 ${jn(10 - a, '을', '를')} 더하면 10이에요. 10을 만들어 더해 봐요.` });
        },
      },
      { id: 'b6a4', name: '거꾸로 세어 빼기', gen() { const [n, b] = borrow(); return digQ(`${n} 빼기 ${jn(b, '은', '는')} 얼마일까요?`, n - b, { visual: `<div class="story">${M.rowsOf(n, pick(IK), 44, b)}</div>` + M.expr(n, '−', b, '=', '?'), eq: `${n}-${b}`, hint: `${n}에서 ${b}만큼 거꾸로 세어 봐요.` }); } },
      {
        id: 'b6a5', name: '10을 만들어 빼기', gen(i) {
          const [n, b] = borrow(), o = n - 10, rest = b - o, k = ['split', 'ten', 'sub', 'ten', 'sub'][i % 5];
          if (k === 'split') return digQ(`${n} − ${jn(b, '을', '를')} 계산하려고 해요. ${jn(b, '을', '를')} ${jn(o, '과', '와')} 얼마로 가르면 될까요?`, rest, { visual: M.bond([b], [o, '?']), eq: `${o}+${rest}=${b}`, hint: `${n}에서 ${jn(o, '을', '를')} 먼저 빼면 10이 돼요.` });
          if (k === 'ten') return digQ(BOX, rest, { visual: M.expr(n, '−', b, '=', 10, '−', '?'), eq: `${n}-${b}=10-${rest}`, hint: `${n}에서 ${jn(o, '을', '를')} 빼면 10이에요. 얼마를 더 빼야 할까요?` });
          return digQ(`${n} 빼기 ${jn(b, '은', '는')} 얼마일까요?`, n - b, { visual: M.expr(n, '−', b, '=', '?'), eq: `${n}-${b}`, hint: `${n}에서 ${jn(o, '을', '를')} 빼서 10을 만들고, ${jn(rest, '을', '를')} 더 빼요.` });
        },
      },
      {
        id: 'b6a6', name: '뺄셈하기', gen(i) {
          const [n, b] = borrow();
          if (i % 5 === 4) return digQ(BOX, b, { visual: M.expr(n, '−', '?', '=', n - b), eq: `${n}-${b}=${n - b}`, hint: `${n - b}에 얼마를 더하면 ${jn(n, '이', '가')} 될까요?` });
          return digQ(`${n} 빼기 ${jn(b, '은', '는')} 얼마일까요?`, n - b, { visual: i % 5 === 3 ? M.vert(n, '−', b) : M.expr(n, '−', b, '=', '?'), eq: `${n}-${b}`, hint: `${n}에서 ${jn(n - 10, '을', '를')} 먼저 빼서 10을 만들어 봐요.` });
        },
      },
      {
        id: 'b6a7', name: '덧셈과 뺄셈 이야기', gen(i) {
          if (i % 2 === 0) { const [a, b] = carry(); return padQ(pick([`어항에 금붕어 ${a}마리가 있어요. ${b}마리를 더 넣으면 모두 몇 마리일까요?`, `동화책을 어제 ${a}쪽, 오늘 ${b}쪽 읽었어요. 모두 몇 쪽 읽었을까요?`, `빨간 색종이 ${a}장과 파란 색종이 ${b}장이 있어요. 모두 몇 장일까요?`]), a + b, { visual: M.expr(a, '+', b, '=', '?'), eq: `${a}+${b}`, hint: `${a} 더하기 ${jn(b, '을', '를')} 계산해요.` }); }
          const [n, b] = borrow();
          return digQ(pick([`딸기 ${n}개 중에서 ${b}개를 먹었어요. 남은 딸기는 몇 개일까요?`, `연필 ${n}자루 중에서 ${b}자루를 동생에게 주었어요. 몇 자루가 남았을까요?`, `참새 ${n}마리 중에서 ${b}마리가 날아갔어요. 남은 참새는 몇 마리일까요?`]), n - b, { visual: M.expr(n, '−', b, '=', '?'), eq: `${n}-${b}`, hint: `${n} 빼기 ${jn(b, '을', '를')} 계산해요.` });
        },
      },
      {
        id: 'b6a8', name: '규칙이 있는 계산', gen(i) {
          const k = ['seqAdd', 'same', 'seqSub', 'fill', 'same'][i % 5];
          if (k === 'seqAdd') { const a = R(5, 9), b = R(11 - a, 7); return padQ('덧셈식의 규칙을 보고 □에 알맞은 수를 써요.', a + b + 2, { visual: `<div class="lines">${line(a, '+', b, '=', a + b)}${line(a, '+', b + 1, '=', a + b + 1)}${line(a, '+', b + 2, '=', '?')}</div>`, eq: `${a}+${b + 2}`, hint: '더하는 수가 1씩 커지면 합도 1씩 커져요.' }); }
          if (k === 'seqSub') { const n = R(13, 16), b = R(n - 9, 7); return digQ('뺄셈식의 규칙을 보고 □에 알맞은 수를 눌러요.', n - b - 2, { visual: `<div class="lines">${line(n, '−', b, '=', n - b)}${line(n, '−', b + 1, '=', n - b - 1)}${line(n, '−', b + 2, '=', '?')}</div>`, eq: `${n}-${b + 2}`, hint: '빼는 수가 1씩 커지면 차는 1씩 작아져요.' }); }
          if (k === 'fill') { const [a, b] = carry(); return digQ(BOX, a, { visual: M.expr('?', '+', b, '=', a + b), eq: `${a}+${b}=${a + b}`, hint: `${b}에 얼마를 더하면 ${jn(a + b, '이', '가')} 될까요?` }); }
          let a, b; do { [a, b] = carry(); } while (a === b);
          const swap = Math.random() < .5 || a === 9, good = swap ? `${b} + ${a}` : `${a + 1} + ${b - 1}`;
          return wordQ(`${a} + ${jn(b, '과', '와')} 계산한 값이 같은 식을 눌러요.`, [good, `${a - 1} + ${b}`, `${a} + ${b - 1}`], good, { visual: M.expr(a, '+', b), hint: swap ? '두 수를 바꾸어 더해도 합은 같아요.' : '한 수가 1 커지고 다른 수가 1 작아지면 합은 같아요.' });
        },
      },
    ],
  };

  P.addSemester({ id: 's12', name: '1학년 2학기', short: '1-2', units: [b1, b2, b3, b4, b5, b6] });
})(typeof window !== 'undefined' ? window : globalThis);
