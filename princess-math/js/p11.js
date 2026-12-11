/* 1학년 1학기에 더한 활동 — 단계마다 4개씩 (problems.js 뒤에 읽는다) */
(function (root) {
  const P = root.Problems, M = root.MathArt;
  const { R, pick, shuffle, hasBatchim, jo, jn, ORD, COLORS, numOpts, digits, card, distinct, CLS, OBJ, OKEYS, ofCls, bins, fresh, shapeHint, native, sino, words, wordQ, numQ } = P.kit;
  const IK = M.ICON_KEYS, IC = M.ICONS;
  const big = v => `<div class="bignum">${v}</div>`;
  const quote = (w, a, b) => `‘${w}’${hasBatchim(w) ? a : b}`;
  const near = (n, min, max, gap = 3) => shuffle(Array.from({ length: max - min + 1 }, (_, k) => min + k).filter(x => x !== n && Math.abs(x - n) <= gap)).slice(0, 2); // 헷갈리는 수 둘

  /* ----- 1단계: 9까지의 수 ----- */
  P.addActs('u1', [
    {
      id: 'u1a5', name: '수 읽기', gen(i) {
        const n = R(1, 9), t = ['nat', 'natN', 'sino', 'sinoN', 'same'][i % 5], f = t.startsWith('nat') ? native : sino, three = [n, ...near(n, 1, 9)];
        if (t === 'nat' || t === 'sino') return wordQ(`${jn(n, '은', '는')} 어떻게 읽을까요?`, three.map(f), f(n), { visual: big(n) + card(M.dots(n, '#ff8fb0', 26)), hint: t === 'nat' ? '하나, 둘, 셋… 하고 세어 봐요.' : '일, 이, 삼, 사… 하고 읽어 봐요.' });
        if (t === 'same') return wordQ(`${quote(native(n), '과', '와')} 같은 수를 나타내는 말을 눌러요.`, three.map(sino), sino(n), { visual: M.bigWord(native(n)), hint: '일, 이, 삼, 사… 하고 읽는 말을 찾아봐요.' });
        return numQ(`${quote(f(n), '은', '는')} 어떤 수일까요?`, n, { min: 1, max: 9, visual: M.bigWord(f(n)), hint: t === 'natN' ? '하나, 둘, 셋… 하고 손가락으로 세어 봐요.' : '일, 이, 삼, 사… 하고 차례로 읽어 봐요.' });
      },
    },
    {
      id: 'u1a6', name: '수의 순서', gen(i) {
        const t = ['next', 'prev', 'between', 'back', 'zero'][i % 5];
        if (t === 'next') { const n = R(1, 8); return numQ(`${n} 다음 수는 무엇일까요?`, n + 1, { min: 1, max: 9, visual: M.numCards([n, null]), hint: `${n}보다 1 큰 수예요.` }); }
        if (t === 'prev') { const n = R(2, 9); return numQ(`${n} 바로 앞의 수는 무엇일까요?`, n - 1, { min: 1, max: 9, visual: M.numCards([null, n]), hint: `${n}보다 1 작은 수예요.` }); }
        if (t === 'between') { const n = R(2, 8); return numQ(`${jn(n - 1, '과', '와')} ${n + 1} 사이에 있는 수는 무엇일까요?`, n, { min: 1, max: 9, visual: M.numCards([n - 1, null, n + 1]), hint: `${n - 1} 바로 다음 수예요.` }); }
        if (t === 'back') { const st = R(5, 9); return numQ('수를 거꾸로 세고 있어요. 다음에 올 수는 무엇일까요?', st - 3, { min: 0, max: 9, visual: M.numCards([st, st - 1, st - 2, null]), hint: '하나씩 작아지고 있어요.' }); }
        const k = pick(IK), ic = IC[k];
        return { say: `접시에 ${jo(ic.name, '이', '가')} 하나도 없어요. ${ic.name}의 수를 눌러요.`, visual: M.scatter(0, k), kind: 'choice', options: numOpts(0, 0, 3), answer: 0, hint: '아무것도 없는 것을 0이라고 해요.' };
      },
    },
    {
      id: 'u1a7', name: '몇째일까요', gen(i) {
        const k = R(5, 7), keys = shuffle(IK).slice(0, k), left = i % 2 === 0, pos = R(1, 5), dir = left ? '왼쪽' : '오른쪽', t = keys[left ? pos - 1 : k - pos];
        const set = new Set([pos]); while (set.size < 4) set.add(R(1, 5));
        return {
          say: `${jo(IC[t].name, '은', '는')} ${dir}에서 몇째일까요?`, visual: `<div class="lineup"><span class="end">왼쪽</span>${keys.map(key => M.icon(key, 92)).join('')}<span class="end">오른쪽</span></div>`,
          kind: 'choice', layout: 'words', options: [...set].sort((a, b) => a - b).map(v => ({ label: ORD[v - 1], value: v })), answer: pos, hint: `${dir}부터 첫째, 둘째, 셋째… 하고 세어 봐요.`,
        };
      },
    },
    {
      id: 'u1a8', name: '수의 크기 비교', gen(i) {
        const t = ['more', 'less', 'big3', 'small3', 'word'][i % 5];
        if (t === 'more' || t === 'less') {
          const [a, b] = distinct(2, 1, 9), ks = shuffle(IK), more = t === 'more';
          return { say: more ? '더 많은 쪽을 눌러요.' : '더 적은 쪽을 눌러요.', kind: 'choice', layout: 'pics', options: [a, b].map((v, j) => ({ html: `<div class="grp">${M.rowsOf(v, ks[j], 58)}</div>`, value: v })), answer: more ? Math.max(a, b) : Math.min(a, b), hint: '하나씩 짝을 지어 봐요. 남는 쪽이 더 많아요.' };
        }
        if (t === 'word') {
          const [a, b] = distinct(2, 1, 9);
          return wordQ(`${jn(a, '은', '는')} ${b}보다 어떤 수일까요?`, ['큽니다', '작습니다'], a > b ? '큽니다' : '작습니다', { visual: [a, b].map((v, j) => card(`<strong>${v}</strong>` + M.dots(v, COLORS[j * 2]))).join(''), hint: '동그라미가 더 많은 쪽이 더 큰 수예요.' });
        }
        const ns = distinct(3, 1, 9), bigger = t === 'big3';
        return { say: bigger ? '가장 큰 수를 눌러요.' : '가장 작은 수를 눌러요.', kind: 'choice', options: ns.map(v => ({ label: String(v), value: v })), answer: bigger ? Math.max(...ns) : Math.min(...ns), hint: '1, 2, 3… 하고 셀 때 나중에 나오는 수가 더 큰 수예요.' };
      },
    },
  ], ['u1a1', 'u1a5', 'u1a2', 'u1a7', 'u1a3', 'u1a6', 'u1a4', 'u1a8']);

  /* ----- 2단계: 여러 가지 모양 ----- */
  const PEEK = OKEYS.filter(k => !['candle', 'tissue', 'gift', 'cake', 'battery'].includes(k)); // 윗부분만 봐도 모양을 알 수 있는 물건
  const solids = cnt => { const cs = shuffle(COLORS); return [Array.from({ length: cnt.ball }, (_, j) => M.solid('ball', cs[j % 3], 86)), Array.from({ length: cnt.cyl }, (_, j) => M.solid('cyl', cs[(j + 1) % 3 + 3], 86)), Array.from({ length: cnt.box }, (_, j) => M.solid('box', cs[(j + 2) % 6], 86))]; };
  P.addActs('u2', [
    {
      id: 'u2a5', name: '보이는 부분으로 알아요', gen(i, ctx, g) {
        const t = fresh(ctx, g ? PEEK.filter(k => OBJ[k].cls === g) : PEEK), c = OBJ[t].cls;
        return { say: '물건의 윗부분만 보여요. 어떤 모양일까요?', visual: M.peek(M.obj(t, 230)), kind: 'choice', layout: 'pics', options: bins(), answer: c, tag: c, hint: c === 'ball' ? '위가 둥글게 솟아 있어요.' : c === 'cyl' ? '위가 평평하고 둥근 모양이에요.' : '위가 평평하고 뾰족한 부분이 있어요.' };
      },
    },
    {
      id: 'u2a6', name: '만든 모양 세기', gen(i, ctx, g) {
        const cnt = { box: R(1, 4), cyl: R(1, 4), ball: R(1, 3) }, c = g || pick(CLS), nm = M.SHAPES[c].name;
        return { say: `${jo(nm, '을', '를')} 몇 개 사용했을까요?`, visual: M.build(solids(cnt)), kind: 'choice', options: numOpts(cnt[c], 1, 5), answer: cnt[c], tag: c, hint: `${nm}만 골라서 하나씩 세어 봐요.` };
      },
    },
    {
      id: 'u2a7', name: '가장 많은 모양', gen(i) {
        const ns = shuffle(pick([[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4]])), cnt = { box: ns[0], cyl: ns[1], ball: ns[2] }, most = i % 2 === 0;
        const want = most ? Math.max(...ns) : Math.min(...ns), ans = CLS.find(c => cnt[c] === want);
        return { say: most ? '가장 많이 사용한 모양은 무엇일까요?' : '가장 적게 사용한 모양은 무엇일까요?', visual: M.build(solids(cnt)), kind: 'choice', layout: 'pics', options: bins(110), answer: ans, tag: ans, hint: '모양마다 몇 개인지 세어서 비교해 봐요.' };
      },
    },
    {
      id: 'u2a8', name: '같은 모양끼리', gen(i, ctx, g) {
        const c = g || pick(CLS), good = shuffle(ofCls(c)).slice(0, 3);
        const bad = () => { const [x, y] = shuffle(CLS); return shuffle([...shuffle(ofCls(x)).slice(0, 2), pick(ofCls(y))]); };
        const groups = shuffle([{ ks: good, ok: true }, { ks: bad() }, { ks: bad() }]);
        return { say: '같은 모양끼리 모은 것을 눌러요.', kind: 'choice', layout: 'pics', options: groups.map((gr, j) => ({ html: `<div class="grp">${gr.ks.map(k => M.obj(k, 92)).join('')}</div>`, value: j })), answer: groups.findIndex(gr => gr.ok), tag: c, hint: '세 물건이 모두 같은 모양인 것을 찾아봐요.' };
      },
    },
  ], ['u2a1', 'u2a2', 'u2a8', 'u2a5', 'u2a3', 'u2a4', 'u2a6', 'u2a7']);

  /* ----- 3단계: 덧셈과 뺄셈 ----- */
  const sign = [{ label: '+', value: '+' }, { label: '−', value: '-' }];
  P.addActs('u3', [
    {
      id: 'u3a5', name: '덧셈 이야기', gen(i) {
        const sum = i < 2 ? R(3, 6) : R(5, 9), a = R(1, sum - 1), b = sum - a, k = pick(IK), ic = IC[k], u = ic.unit;
        const say = i % 2 === 0 ? `${ic.name} ${a}${u}가 있었는데 ${b}${u}가 더 생겼어요. 모두 몇 ${u}일까요?` : `${jo(ic.name, '이', '가')} 왼쪽에 ${a}${u}, 오른쪽에 ${b}${u} 있어요. 모두 몇 ${u}일까요?`;
        return { say, visual: `<div class="story">${M.rowsOf(a, k, 64)}<span class="gap"></span>${M.rowsOf(b, k, 64)}</div>`, kind: 'choice', layout: 'pad10', options: digits(), answer: sum, eq: `${a}+${b}`, hint: `${a} 더하기 ${b}를 해 봐요. ${a}에서 ${b}만큼 더 세어요.` };
      },
    },
    {
      id: 'u3a6', name: '뺄셈 이야기', gen(i) {
        const a = i < 2 ? R(3, 6) : R(5, 9), b = R(1, a - 1);
        if (i % 2 === 0) {
          const k = pick(IK), ic = IC[k], u = ic.unit;
          return { say: `${ic.name} ${a}${u} 중에서 ${b}${u}가 없어졌어요. 남은 ${jo(ic.name, '은', '는')} 몇 ${u}일까요?`, visual: `<div class="story">${M.rowsOf(a, k, 68, b)}</div>`, kind: 'choice', layout: 'pad10', options: digits(), answer: a - b, eq: `${a}-${b}`, hint: `${a} 빼기 ${b}를 해 봐요. 지우고 남은 것을 세어요.` };
        }
        const [k1, k2] = shuffle(IK.filter(k => IC[k].unit === '개')), n1 = IC[k1].name, n2 = IC[k2].name;
        return { say: `${n1} ${a}개, ${n2} ${b}개가 있어요. ${jo(n1, '은', '는')} ${n2}보다 몇 개 더 많을까요?`, visual: `<div class="story col">${M.rowsOf(a, k1, 52).replace(/width:\d+px"/, 'width:auto"')}${M.rowsOf(b, k2, 52).replace(/width:\d+px"/, 'width:auto"')}</div>`, kind: 'choice', layout: 'pad10', options: digits(), answer: a - b, eq: `${a}-${b}`, hint: '하나씩 짝을 지어 보고, 짝이 없는 것을 세어 봐요.' };
      },
    },
    {
      id: 'u3a7', name: '0을 더하고 빼요', gen(i) {
        const n = R(1, 9), t = ['n+0', '0+n', 'n-0', 'n-n', pick(['n+0', '0+n', 'n-0', 'n-n'])][i % 5];
        const [a, op, b, ans, hint] = t === 'n+0' ? [n, '+', 0, n, '아무것도 더하지 않으면 그대로예요.'] : t === '0+n' ? [0, '+', n, n, `아무것도 없는 데에 ${jn(n, '을', '를')} 더하면 ${jn(n, '이에요', '예요')}.`] : t === 'n-0' ? [n, '−', 0, n, '아무것도 빼지 않으면 그대로예요.'] : [n, '−', n, 0, '있는 것을 모두 빼면 아무것도 남지 않아요.'];
        return { say: `${a} ${op === '+' ? '더하기' : '빼기'} ${jn(b, '은', '는')} 얼마일까요?`, visual: M.eq(a, op, b), kind: 'choice', layout: 'pad10', options: digits(), answer: ans, eq: `${a}${op === '+' ? '+' : '-'}${b}`, hint };
      },
    },
    {
      id: 'u3a8', name: '+일까 −일까', gen(i) {
        if (i % 2 === 0) {
          const plus = Math.random() < .5, c = R(2, 9), b = R(1, c - 1), a = plus ? c - b : c, r = plus ? c : c - b;
          return { say: '□ 안에 알맞은 것을 눌러요. +일까요, −일까요?', visual: `<div class="eq"><span>${a}</span><span class="box">?</span><span>${b}</span><b>=</b><span>${r}</span></div>`, kind: 'choice', options: sign, answer: plus ? '+' : '-', eq: `${a}${plus ? '+' : '-'}${b}=${r}`, hint: r > a ? '수가 커졌으니 더한 것이에요.' : '수가 작아졌으니 뺀 것이에요.' };
        }
        const target = R(2, 8), mk = v => { const plus = Math.random() < .5; if (plus) { const a = R(0, v); return [`${a} + ${v - a}`, v]; } const b = R(0, 9 - v); return [`${v + b} − ${b}`, v]; };
        const vals = [target, ...shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== target)).slice(0, 2)], ex = vals.map(mk);
        return wordQ(`계산한 값이 ${jn(target, '이', '가')} 되는 식을 눌러요.`, ex.map(e => e[0]), ex[0][0], { eq: `${ex[0][0].replace('−', '-').replace(/ /g, '')}=${target}`, hint: '식을 하나씩 계산해 봐요.' });
      },
    },
  ], ['u3a1', 'u3a2', 'u3a5', 'u3a3', 'u3a6', 'u3a4', 'u3a7', 'u3a8']);

  /* ----- 4단계: 비교하기 ----- */
  const pair = (a, b, col) => `<div class="pair${col ? ' col' : ''}"><div><em>가</em>${a}</div><div><em>나</em>${b}</div></div>`;
  P.addActs('u4', [
    {
      id: 'u4a5', name: '무게 비교 (셋)', gen(i) {
        const [h, m, l] = shuffle(IK), heavy = i % 2 === 0;
        const see = (x, y) => (Math.random() < .5 ? M.resize(M.seesaw(x, y, 'a'), .62) : M.resize(M.seesaw(y, x, 'b'), .62)); // x가 더 무겁다
        return { say: heavy ? '시소 두 개를 봐요. 가장 무거운 것을 눌러요.' : '시소 두 개를 봐요. 가장 가벼운 것을 눌러요.', visual: shuffle([see(h, m), see(m, l)]).join(''), kind: 'choice', layout: 'pics', options: shuffle([h, m, l]).map(k => ({ html: card(M.icon(k, 92), IC[k].name), value: k })), answer: heavy ? h : l, hint: heavy ? '한 번도 위로 올라가지 않은 것을 찾아봐요.' : '한 번도 아래로 내려가지 않은 것을 찾아봐요.' };
      },
    },
    {
      id: 'u4a6', name: '넓이 비교', gen(i) {
        const n = i < 2 ? 2 : 3, wide = Math.random() < .5, cs = shuffle(COLORS), all = shuffle([[2, 2], [3, 2], [3, 3], [4, 2], [4, 3], [1, 3], [5, 2], [5, 3], [2, 1]]), sh = [];
        all.forEach(s => { if (sh.length < n && sh.every(x => x[0] * x[1] !== s[0] * s[1])) sh.push(s); });
        const ar = sh.map(s => s[0] * s[1]);
        return { say: n === 2 ? (wide ? '더 넓은 것을 눌러요.' : '더 좁은 것을 눌러요.') : (wide ? '가장 넓은 것을 눌러요.' : '가장 좁은 것을 눌러요.'), kind: 'choice', layout: 'pics', options: sh.map((s, j) => ({ html: M.gridShape(s[0], s[1], cs[j]), value: s[0] * s[1] })), answer: wide ? Math.max(...ar) : Math.min(...ar), hint: '색칠한 칸이 몇 칸인지 세어 봐요.' };
      },
    },
    {
      id: 'u4a7', name: '담는 양 비교', gen(i) {
        const more = Math.random() < .5, cs = shuffle(COLORS);
        if (i % 2 === 0) { const ls = shuffle([.15, .35, .55, .75, .95]).slice(0, 3); return { say: more ? '물이 가장 많이 담긴 컵을 눌러요.' : '물이 가장 적게 담긴 컵을 눌러요.', kind: 'choice', layout: 'bottom', options: ls.map(l => ({ html: M.cup(l, 1.25), value: l })), answer: more ? Math.max(...ls) : Math.min(...ls), hint: '컵의 크기가 같아요. 물의 높이를 비교해 봐요.' }; }
        const ss = shuffle([.7, 1.05, 1.4, 1.75]).slice(0, 3);
        return { say: more ? '물을 가장 많이 담을 수 있는 그릇을 눌러요.' : '물을 가장 적게 담을 수 있는 그릇을 눌러요.', kind: 'choice', layout: 'bottom', options: ss.map((s, j) => ({ html: M.jar(s, cs[j]), value: s })), answer: more ? Math.max(...ss) : Math.min(...ss), hint: '그릇이 클수록 물을 더 많이 담을 수 있어요.' };
      },
    },
    {
      id: 'u4a8', name: '알맞은 말 고르기', gen(i) {
        const t = ['len', 'high', 'heavy', 'wide', 'much'][i % 5], first = Math.random() < .5, cs = shuffle(COLORS); // first: 가가 더 큰 쪽인지
        const two = (big, small) => (first ? [big, small] : [small, big]);
        if (t === 'len') { const [x, y] = two(R(42, 56) * 10, R(22, 36) * 10); return wordQ('가는 나보다 더 □. □에 알맞은 말을 눌러요.', ['깁니다', '짧습니다'], first ? '깁니다' : '짧습니다', { visual: pair(M.pencil(x, cs[0]), M.pencil(y, cs[1]), true), hint: '왼쪽 끝을 맞추었어요. 오른쪽 끝을 봐요.' }); }
        if (t === 'high') { const [x, y] = two(R(5, 6), R(2, 3)); return wordQ('가는 나보다 더 □. □에 알맞은 말을 눌러요.', ['높습니다', '낮습니다'], first ? '높습니다' : '낮습니다', { visual: pair(M.resize(M.tower(x, 0), .8), M.resize(M.tower(y, 3), .8)), hint: '아래쪽을 맞추었어요. 위쪽 끝을 봐요.' }); }
        if (t === 'wide') { const [x, y] = two(190, 110); return wordQ('가는 나보다 더 □. □에 알맞은 말을 눌러요.', ['넓습니다', '좁습니다'], first ? '넓습니다' : '좁습니다', { visual: pair(M.blanket(Math.round(x * 1.2), x, cs[0]), M.blanket(Math.round(y * 1.2), y, cs[1])), hint: '겹쳐 보았을 때 남는 쪽이 더 넓어요.' }); }
        if (t === 'much') { const [x, y] = two(.85, .3); return wordQ('가 컵은 나 컵보다 물이 더 □. □에 알맞은 말을 눌러요.', ['많습니다', '적습니다'], first ? '많습니다' : '적습니다', { visual: pair(M.cup(x, 1.15), M.cup(y, 1.15)), hint: '물의 높이를 비교해 봐요.' }); }
        const [a, b] = shuffle(IK), n1 = IC[a].name, n2 = IC[b].name;
        return wordQ(`${jo(n1, '은', '는')} ${n2}보다 더 □. □에 알맞은 말을 눌러요.`, ['무겁습니다', '가볍습니다'], first ? '무겁습니다' : '가볍습니다', { visual: M.resize(M.seesaw(a, b, first ? 'a' : 'b'), .86), hint: '시소는 무거운 쪽이 아래로 내려가요.' });
      },
    },
  ], ['u4a1', 'u4a2', 'u4a3', 'u4a5', 'u4a6', 'u4a7', 'u4a4', 'u4a8']);

  /* ----- 5단계: 50까지의 수 ----- */
  const framesOf = (n, c = 26) => `<div class="frames sm">${Array.from({ length: Math.ceil(n / 10) }, (_, j) => M.tenFrame(Math.min(10, n - j * 10), j % 2 ? '#7fb8ff' : '#ff8fb0', c)).join('')}</div>`;
  const wrongNums = n => { const c = new Set([n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10)]); return shuffle([...c].filter(v => v !== n && v >= 11 && v <= 59 && v % 10 !== 0 === (n % 10 !== 0))).slice(0, 2); };
  P.addActs('u5', [
    {
      id: 'u5a5', name: '10 모으기와 가르기', gen(i) {
        const a = R(1, 9), t = ['frame', 'join', 'split', 'frame', 'split'][i % 5];
        if (t === 'frame') return { say: `동그라미가 ${a}개 있어요. 10개가 되려면 몇 개 더 있어야 할까요?`, visual: `<div class="frames">${M.tenFrame(a)}</div>`, kind: 'choice', layout: 'pad10', options: digits(), answer: 10 - a, eq: `10-${a}`, hint: '빈칸이 몇 칸인지 세어 봐요.' };
        if (t === 'join') return { say: `${jn(a, '과', '와')} 얼마를 모으면 10이 될까요?`, visual: M.bond([a, '?'], [10]), kind: 'choice', layout: 'pad10', options: digits(), answer: 10 - a, eq: `10-${a}`, hint: `${a}에서 10까지 몇 번 더 세어야 할까요?` };
        return { say: `10은 ${jn(a, '과', '와')} 얼마로 가를 수 있을까요?`, visual: M.bond([10], Math.random() < .5 ? [a, '?'] : ['?', a]), kind: 'choice', layout: 'pad10', options: digits(), answer: 10 - a, eq: `10-${a}`, hint: `${a}에서 10까지 몇 번 더 세어야 할까요?` };
      },
    },
    {
      id: 'u5a6', name: '십몇 모으기와 가르기', gen(i) {
        const n = R(11, 18), a = R(n - 9, 9), b = n - a;
        if (i % 2 === 0) return numQ(`${jn(a, '과', '와')} ${jn(b, '을', '를')} 모으면 얼마일까요?`, n, { min: 10, max: 19, visual: `<div class="story">${M.dots(a, '#ff8fb0', 30)}<span class="gap"></span>${M.dots(b, '#7fb8ff', 30)}</div>`, eq: `${a}+${b}`, hint: `${a}에서 ${b}만큼 이어서 세어 봐요.` });
        return { say: `${jn(n, '은', '는')} ${jn(a, '과', '와')} 얼마로 가를 수 있을까요?`, visual: M.bond([n], [a, '?']), kind: 'choice', layout: 'pad10', options: digits(), answer: b, eq: `${n}-${a}`, hint: `${a}에서 ${n}까지 몇 번 더 세어야 할까요?` };
      },
    },
    {
      id: 'u5a7', name: '수 읽기 (50까지)', gen(i) {
        const n = i === 0 ? R(2, 5) * 10 : R(11, 49), t = ['sino', 'nat', 'sinoN', 'natN', 'sino'][i % 5], f = t.startsWith('nat') ? native : sino;
        if (t === 'sino' || t === 'nat') { const w = n % 10 === 0 ? shuffle([20, 30, 40, 50].filter(v => v !== n)).slice(0, 2) : wrongNums(n); return wordQ(`${jn(n, '은', '는')} 어떻게 읽을까요?`, [n, ...w].map(f), f(n), { visual: big(n), hint: t === 'sino' ? '십, 이십, 삼십, 사십, 오십 하고 읽어요.' : '열, 스물, 서른, 마흔, 쉰 하고 읽어요.' }); }
        return numQ(`${quote(f(n), '은', '는')} 어떤 수일까요?`, n, { min: 10, max: 59, near: [10, -10], visual: M.bigWord(f(n)), hint: t === 'sinoN' ? '십, 이십, 삼십, 사십, 오십 하고 읽어요.' : '열, 스물, 서른, 마흔, 쉰 하고 읽어요.' });
      },
    },
    {
      id: 'u5a8', name: '몇십몇 세기', gen(i) {
        const n = i < 2 ? R(2, 5) * 10 : R(21, 49);
        return numQ('동그라미는 모두 몇 개일까요?', n, { min: 11, max: 50, near: [10, -10], visual: framesOf(n), hint: n % 10 ? `10개씩 ${Math.floor(n / 10)}판과 낱개 ${n % 10}개예요.` : `10개씩 ${n / 10}판이에요. 십, 이십, 삼십… 하고 세어 봐요.` });
      },
    },
  ], ['u5a1', 'u5a5', 'u5a6', 'u5a2', 'u5a8', 'u5a7', 'u5a3', 'u5a4']);
})(typeof window !== 'undefined' ? window : globalThis);
