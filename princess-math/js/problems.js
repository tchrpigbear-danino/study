/* 1학년 1학기 다섯 단계 × 활동 4개. 활동마다 문제를 그때그때 새로 만든다.
   문제 한 개 = { say(읽어 줄 글), visual(그림 HTML), kind, options, answer, hint }
   kind: 'choice'(고르기) · 'collect'(수만큼 담기) · 'pad'(수 쓰기) */
(function (root) {
  const M = root.MathArt;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 조사 고르기: 받침이 있으면 첫째, 없으면 둘째
  const hasBatchim = w => { const c = w.charCodeAt(w.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0; };
  const jo = (w, a, b) => w + (hasBatchim(w) ? a : b);
  const NUM_BATCHIM = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0]; // 영 일 이 삼 사 오 육 칠 팔 구
  const jn = (n, a, b) => n + (NUM_BATCHIM[n % 10] ? a : b); // 10, 20… 은 '십'으로 끝나 받침 있음
  const ORD = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째'];
  const COLORS = ['#ff8fb0', '#ffd84d', '#7fb8ff', '#7ccf8a', '#b79cff', '#ffa53c'];
  // 답 주변의 수로 보기 만들기 (작은 수부터 차례로)
  function numOpts(ans, min, max, n = 4) {
    const set = new Set([ans]); let guard = 0;
    while (set.size < n && guard++ < 200) { const v = ans + pick([-3, -2, -1, 1, 2, 3]); if (v >= min && v <= max) set.add(v); }
    for (let v = min; set.size < n && v <= max; v++) set.add(v);
    return [...set].sort((a, b) => a - b).map(v => ({ label: String(v), value: v }));
  }
  const digits = () => Array.from({ length: 10 }, (_, v) => ({ label: String(v), value: v }));
  const card = (inner, label) => `<div class="piccard">${inner}${label ? `<em>${label}</em>` : ''}</div>`;
  const distinct = (n, min, max, gap = 1) => { for (; ;) { const a = Array.from({ length: n }, () => R(min, max)); if (a.every((v, i) => a.every((w, j) => i === j || Math.abs(v - w) >= gap))) return a; } };

  /* ===== 1단계: 9까지의 수 ===== */
  const u1 = {
    id: 'u1', name: '9까지의 수', color: '#ff8fb0', icon: 'apple',
    acts: [
      {
        id: 'u1a1', name: '몇 개일까요', gen(i) {
          const n = i < 2 ? R(1, 5) : R(4, 9), k = pick(M.ICON_KEYS), ic = M.ICONS[k];
          return { say: `${jo(ic.name, '은', '는')} 모두 몇 ${ic.unit}일까요?`, visual: M.scatter(n, k), kind: 'choice', options: numOpts(n, 1, 9), answer: n, hint: '하나씩 짚으면서 하나, 둘, 셋… 세어 봐요.' };
        },
      },
      {
        id: 'u1a2', name: '수만큼 담아요', gen(i) {
          const n = i < 2 ? R(2, 5) : R(5, 9), k = pick(M.ICON_KEYS), ic = M.ICONS[k];
          return { say: `바구니에 ${jo(ic.name, '을', '를')} ${n}${ic.unit} 담아요.`, kind: 'collect', icon: k, total: Math.min(10, n + R(1, 3)), answer: n, hint: `바구니 안을 세어서 ${n}${ic.unit}가 되게 해요.` };
        },
      },
      {
        id: 'u1a3', name: '순서를 알아요', gen(i) {
          if (i % 2 === 0) {
            const k = R(5, 7), keys = shuffle(M.ICON_KEYS).slice(0, k), left = Math.random() < .5, pos = R(1, 5), dir = left ? '왼쪽' : '오른쪽';
            return { say: `${dir}에서 ${ORD[pos - 1]}에 있는 것을 눌러요.`, kind: 'choice', layout: 'line', options: keys.map((key, j) => ({ html: M.icon(key, 108), value: j })), answer: left ? pos - 1 : k - pos, hint: `${dir}부터 첫째, 둘째, 셋째… 하고 세어 봐요.` };
          }
          const back = i === 3, st = R(1, 5), seq = [0, 1, 2, 3, 4].map(d => back ? st + 4 - d : st + d), b = R(0, 4), ans = seq[b];
          return { say: back ? '수를 거꾸로 세고 있어요. 빈칸에 알맞은 수는 무엇일까요?' : '빈칸에 알맞은 수는 무엇일까요?', visual: M.numCards(seq.map((v, j) => j === b ? null : v)), kind: 'choice', options: numOpts(ans, 1, 9), answer: ans, hint: back ? '큰 수부터 하나씩 작아져요.' : '수를 차례대로 읽어 봐요.' };
        },
      },
      {
        id: 'u1a4', name: '1 큰 수 찾기', gen(i) {
          const t = ['more', 'less', 'big', 'small', 'zero'][i % 5];
          if (t === 'more') { const n = R(1, 8); return { say: `${n}보다 1 큰 수는 무엇일까요?`, visual: M.numberLine(0, 9, n), kind: 'choice', options: numOpts(n + 1, 0, 9), answer: n + 1, hint: `${n} 바로 다음 수예요.` }; }
          if (t === 'less' || t === 'zero') { const n = t === 'zero' ? 1 : R(2, 9); return { say: `${n}보다 1 작은 수는 무엇일까요?`, visual: M.numberLine(0, 9, n), kind: 'choice', options: numOpts(n - 1, 0, 9), answer: n - 1, hint: t === 'zero' ? '아무것도 없는 것을 0이라고 해요.' : `${n} 바로 앞의 수예요.` }; }
          const [a, b] = distinct(2, 1, 9), big = t === 'big';
          return { say: big ? '더 큰 수를 눌러요.' : '더 작은 수를 눌러요.', kind: 'choice', layout: 'pics', options: [a, b].map((v, j) => ({ html: card(`<strong>${v}</strong>` + M.dots(v, COLORS[j * 2])), value: v })), answer: big ? Math.max(a, b) : Math.min(a, b), hint: '동그라미가 더 많은 쪽이 더 큰 수예요.' };
        },
      },
    ],
  };

  /* ===== 2단계: 여러 가지 모양 ===== */
  const OBJ = M.OBJECTS, OKEYS = Object.keys(OBJ), CLS = ['box', 'cyl', 'ball'];
  const ofCls = c => OKEYS.filter(k => OBJ[k].cls === c);
  const bins = (size = 110) => CLS.map(c => ({ html: card(M.shapeIcon(c, size), M.SHAPES[c].name), value: c }));
  // 한 판 안에서 같은 물건이 두 번 나오지 않게 고른다
  const fresh = (ctx, keys) => { ctx.used = ctx.used || []; const k = pick(keys.filter(x => !ctx.used.includes(x))) || pick(keys); ctx.used.push(k); return k; };
  // 모양의 성질을 묻는 말 [질문, 답 모양, 도움말]
  const PROPS = [
    ['어느 쪽으로 굴려도 잘 굴러가는 모양은 무엇일까요?', 'ball', '둥글둥글해서 어디로든 굴러가요.'],
    ['평평한 부분이 없어서 쌓기 어려운 모양은 무엇일까요?', 'ball', '어디를 봐도 둥근 모양이에요.'],
    ['둥근 부분만 있는 모양은 무엇일까요?', 'ball', '평평한 부분도, 뾰족한 부분도 없어요.'],
    ['위에 다른 것을 올려놓기 어려운 모양은 무엇일까요?', 'ball', '평평한 부분이 없으면 올려놓기 어려워요.'],
    ['잘 쌓을 수 있지만 굴러가지 않는 모양은 무엇일까요?', 'box', '평평한 부분만 있는 모양이에요.'],
    ['뾰족한 부분이 있는 모양은 무엇일까요?', 'box', '모서리가 뾰족뾰족해요.'],
    ['평평한 부분만 있는 모양은 무엇일까요?', 'box', '둥근 부분이 하나도 없어요.'],
    ['둥근 부분이 없는 모양은 무엇일까요?', 'box', '어디를 만져도 평평해요.'],
    ['어느 쪽으로 놓아도 잘 쌓을 수 있는 모양은 무엇일까요?', 'box', '모든 쪽이 평평한 모양이에요.'],
    ['세우면 쌓을 수 있고, 눕히면 굴러가는 모양은 무엇일까요?', 'cyl', '위아래는 평평하고 옆은 둥글어요.'],
    ['평평한 부분과 둥근 부분이 모두 있는 모양은 무엇일까요?', 'cyl', '음료수 캔을 떠올려 봐요.'],
    ['한쪽 방향으로만 잘 굴러가는 모양은 무엇일까요?', 'cyl', '눕혀서 굴리면 앞으로만 굴러가요.'],
  ];
  // 물건으로 묻는 말
  const PROP_OBJS = [
    ['어느 쪽으로 굴려도 잘 굴러가는 물건을 눌러요.', 'ball', '공 모양을 찾아봐요.'],
    ['위에 다른 물건을 올려놓기 어려운 물건을 눌러요.', 'ball', '평평한 부분이 없는 물건을 찾아봐요.'],
    ['밀어도 잘 굴러가지 않는 물건을 눌러요.', 'box', '둥근 부분이 없는 물건을 찾아봐요.'],
    ['어느 쪽으로 놓아도 잘 쌓을 수 있는 물건을 눌러요.', 'box', '상자 모양을 찾아봐요.'],
    ['세우면 쌓을 수 있고, 눕히면 굴러가는 물건을 눌러요.', 'cyl', '둥근 기둥 모양을 찾아봐요.'],
    ['한쪽 방향으로만 잘 굴러가는 물건을 눌러요.', 'cyl', '눕히면 굴러가는 둥근 기둥 모양을 찾아봐요.'],
  ];
  // 맞으면 ○, 틀리면 ×를 누르는 문제 [말, 모양, 맞는지, 도움말]
  const PROP_OX = [
    ['상자 모양은 잘 굴러가요.', 'box', false, '상자 모양은 둥근 부분이 없어서 잘 굴러가지 않아요.'],
    ['상자 모양은 잘 쌓을 수 있어요.', 'box', true, '상자 모양은 평평한 부분이 있어서 잘 쌓을 수 있어요.'],
    ['상자 모양에는 둥근 부분이 있어요.', 'box', false, '상자 모양에는 평평한 부분과 뾰족한 부분만 있어요.'],
    ['상자 모양에는 뾰족한 부분이 있어요.', 'box', true, '상자 모양의 모서리는 뾰족해요.'],
    ['둥근 기둥 모양은 눕히면 굴러가요.', 'cyl', true, '옆이 둥글어서 눕히면 굴러가요.'],
    ['둥근 기둥 모양은 세우면 쌓을 수 있어요.', 'cyl', true, '위아래가 평평해서 세우면 쌓을 수 있어요.'],
    ['둥근 기둥 모양에는 평평한 부분이 없어요.', 'cyl', false, '둥근 기둥 모양은 위와 아래가 평평해요.'],
    ['둥근 기둥 모양은 어느 쪽으로 굴려도 잘 굴러가요.', 'cyl', false, '둥근 기둥 모양은 눕혔을 때 한쪽 방향으로만 굴러가요.'],
    ['공 모양은 잘 쌓을 수 있어요.', 'ball', false, '공 모양은 평평한 부분이 없어서 쌓기 어려워요.'],
    ['공 모양은 어느 쪽으로 굴려도 잘 굴러가요.', 'ball', true, '공 모양은 둥글둥글해서 어디로든 굴러가요.'],
    ['공 모양에는 평평한 부분이 있어요.', 'ball', false, '공 모양은 어디를 봐도 둥글어요.'],
    ['공 모양에는 뾰족한 부분이 없어요.', 'ball', true, '공 모양은 둥근 부분만 있어요.'],
  ];
  const OX = [
    { html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="150" height="150"><circle cx="50" cy="50" r="32" fill="none" stroke="#4b86cc" stroke-width="13"/></svg>`, value: true },
    { html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="150" height="150"><path d="M22,22L78,78M78,22L22,78" fill="none" stroke="#e8456b" stroke-width="13" stroke-linecap="round"/></svg>`, value: false },
  ];
  const STEADY = OKEYS.filter(k => !['candle', 'cake', 'tissue'].includes(k)); // 굴리고 쌓는 이야기에 어울리는 물건만
  // 한 판 안에서 같은 질문이 되풀이되지 않게 고른다. g가 있으면 그 모양에 대한 질문만
  const freshQ = (ctx, list, g) => { ctx.q = ctx.q || []; const ok = list.filter(x => !g || x[1] === g), q = pick(ok.filter(x => !ctx.q.includes(x[0]))) || pick(ok); ctx.q.push(q[0]); return q; };
  const oneEach = keys => shuffle(CLS.map(c => pick(keys.filter(k => OBJ[k].cls === c)))); // 모양마다 물건 하나씩
  const shapeHint = c => c === 'ball' ? '어디를 봐도 둥글어요.' : c === 'cyl' ? '위아래는 평평하고 옆은 둥글어요.' : '평평한 부분과 뾰족한 부분이 있어요.';
  const u2 = {
    id: 'u2', name: '여러 가지 모양', color: '#7fb8ff', icon: 'gift',
    acts: [
      {
        id: 'u2a1', name: '같은 모양 찾기', gen(i, ctx, g) {
          const t = fresh(ctx, g ? ofCls(g) : OKEYS), c = OBJ[t].cls, same = pick(ofCls(c).filter(k => k !== t)), others = CLS.filter(x => x !== c).map(x => pick(ofCls(x)));
          return { say: `${jo(OBJ[t].name, '과', '와')} 같은 모양을 찾아 눌러요.`, visual: card(M.obj(t, 190), OBJ[t].name), kind: 'choice', layout: 'pics', options: shuffle([same, ...others]).map(k => ({ html: card(M.obj(k, 120), OBJ[k].name), value: k })), answer: same, tag: c, hint: `${jo(M.SHAPES[c].name, '을', '를')} 찾아봐요.` };
        },
      },
      {
        // 자리마다 묻는 방법이 다르다: 물건→모양, 모양→물건, 다른 하나 찾기, 물건→모양, 모은 것→모양
        id: 'u2a2', name: '모양 나누기', gen(i, ctx, g) {
          const t = ['name', 'find', 'odd', 'name', 'group'][i % 5], c = g || pick(CLS), nm = M.SHAPES[c].name;
          if (t === 'find') {
            const opts = oneEach(OKEYS), ans = opts.find(k => OBJ[k].cls === c);
            return { say: `${nm}인 물건을 눌러요.`, kind: 'choice', layout: 'pics', options: opts.map(k => ({ html: card(M.obj(k, 150), OBJ[k].name), value: k })), answer: ans, tag: c, hint: shapeHint(c) };
          }
          if (t === 'odd') {
            const other = pick(CLS.filter(x => x !== c)), odd = pick(ofCls(c)), rest = shuffle(ofCls(other)).slice(0, 3);
            return { say: '모양이 다른 하나를 눌러요.', kind: 'choice', layout: 'pics', options: shuffle([odd, ...rest]).map(k => ({ html: card(M.obj(k, 130), OBJ[k].name), value: k })), answer: odd, tag: c, hint: `세 개는 ${M.SHAPES[other].name}이에요. 나머지 하나를 찾아봐요.` };
          }
          if (t === 'group') {
            const ks = shuffle(ofCls(c)).slice(0, 3);
            return { say: '같은 모양끼리 모았어요. 어떤 모양일까요?', visual: `<div class="objrow">${ks.map(k => M.obj(k, 120)).join('')}</div>`, kind: 'choice', layout: 'pics', options: bins(), answer: c, tag: c, hint: shapeHint(c) };
          }
          const o = fresh(ctx, g ? ofCls(g) : OKEYS), oc = OBJ[o].cls;
          return { say: `${jo(OBJ[o].name, '은', '는')} 어떤 모양일까요?`, visual: card(M.obj(o, 190), OBJ[o].name), kind: 'choice', layout: 'pics', options: bins(), answer: oc, tag: oc, hint: shapeHint(oc) };
        },
      },
      {
        // 자리마다 묻는 방법이 다르다: 성질→모양, 성질→물건, ○×, 성질→모양, 성질→물건
        id: 'u2a3', name: '굴리고 쌓아요', gen(i, ctx, g) {
          const t = ['shape', 'obj', 'ox', 'shape', 'obj'][i % 5];
          if (t === 'obj') {
            const q = freshQ(ctx, PROP_OBJS, g), opts = oneEach(STEADY);
            return { say: q[0], kind: 'choice', layout: 'pics', options: opts.map(k => ({ html: card(M.obj(k, 150), OBJ[k].name), value: k })), answer: opts.find(k => OBJ[k].cls === q[1]), tag: q[1], hint: q[2] };
          }
          if (t === 'ox') {
            const q = freshQ(ctx, PROP_OX, g);
            return { say: `${q[0]} 맞을까요?`, visual: card(M.shapeIcon(q[1], 150), M.SHAPES[q[1]].name), kind: 'choice', layout: 'pics', options: OX, answer: q[2], tag: q[1], hint: q[3] };
          }
          const q = freshQ(ctx, PROPS, g);
          return { say: q[0], kind: 'choice', layout: 'pics', options: bins(170), answer: q[1], tag: q[1], hint: q[2] };
        },
      },
      {
        id: 'u2a4', name: '모양을 세어요', gen() {
          const cnt = shuffle([R(1, 4), R(1, 3), R(1, 3)]), c = pick(CLS); let all = [];
          CLS.forEach((x, j) => { for (let n = 0; n < cnt[j]; n++) all.push(pick(ofCls(x))); });
          const ans = cnt[CLS.indexOf(c)];
          return { say: `${jo(M.SHAPES[c].name, '은', '는')} 모두 몇 개일까요?`, visual: `<div class="objrow">${shuffle(all).map(k => M.obj(k, 104)).join('')}</div>`, kind: 'choice', options: numOpts(ans, 1, 6), answer: ans, hint: `${jo(M.SHAPES[c].name, '만', '만')} 골라서 세어 봐요.` };
        },
      },
    ],
  };

  /* ===== 3단계: 덧셈과 뺄셈 ===== */
  const u3 = {
    id: 'u3', name: '덧셈과 뺄셈', color: '#ffb24d', icon: 'star',
    acts: [
      {
        id: 'u3a1', name: '모으기', gen(i) {
          const sum = i < 2 ? R(2, 5) : R(5, 9), a = R(1, sum - 1), b = sum - a;
          return { say: `${jn(a, '과', '와')} ${jn(b, '을', '를')} 모으면 얼마일까요?`, visual: M.bond([a, b], ['?']), kind: 'choice', options: numOpts(sum, 1, 9), answer: sum, hint: '점을 모두 세어 봐요.' };
        },
      },
      {
        id: 'u3a2', name: '가르기', gen(i) {
          const n = i < 2 ? R(2, 5) : R(5, 9), a = R(1, n - 1), b = n - a, left = Math.random() < .5;
          return { say: `${jn(n, '은', '는')} ${jn(a, '과', '와')} 얼마로 가를 수 있을까요?`, visual: M.bond([n], left ? [a, '?'] : ['?', a]), kind: 'choice', options: numOpts(b, 1, 9), answer: b, hint: `${a}에서 ${n}까지 몇 번 더 세어야 하는지 생각해 봐요.` };
        },
      },
      {
        id: 'u3a3', name: '덧셈', gen(i) {
          const sum = i < 2 ? R(2, 5) : R(5, 9), zero = i === 4 && Math.random() < .4, a = zero ? sum : R(1, sum - 1), b = sum - a, k = pick(M.ICON_KEYS);
          const pic = i < 3 ? `<div class="story">${M.rowsOf(a, k)}<b>+</b>${b ? M.rowsOf(b, k) : '<div class="none">없음</div>'}</div>` : `<div class="story">${M.dots(a, '#ff8fb0', 30)}<b>+</b>${b ? M.dots(b, '#7fb8ff', 30) : '<div class="none">없음</div>'}</div>`;
          return { say: `${a} 더하기 ${jn(b, '은', '는')} 얼마일까요?`, visual: pic + M.eq(a, '+', b), kind: 'choice', layout: 'pad10', options: digits(), answer: sum, hint: `${a}에서 시작해서 ${b}만큼 더 세어 봐요.` };
        },
      },
      {
        id: 'u3a4', name: '뺄셈', gen(i) {
          const a = i < 2 ? R(2, 5) : R(5, 9), b = i === 4 && Math.random() < .3 ? a : R(1, a - 1), k = pick(M.ICON_KEYS);
          return { say: `${a} 빼기 ${jn(b, '은', '는')} 얼마일까요?`, visual: `<div class="story">${M.rowsOf(a, k, 76, b)}</div>` + M.eq(a, '−', b), kind: 'choice', layout: 'pad10', options: digits(), answer: a - b, hint: '지우고 남은 것을 세어 봐요.' };
        },
      },
    ],
  };

  /* ===== 4단계: 비교하기 ===== */
  const u4 = {
    id: 'u4', name: '비교하기', color: '#7ccf8a', icon: 'balloon',
    acts: [
      {
        id: 'u4a1', name: '길이 비교', gen(i) {
          const n = i < 2 ? 2 : 3, lens = shuffle([220, 300, 380, 460, 540, 620]).slice(0, n), long = Math.random() < .5, draw = pick([M.pencil, M.ribbon]), cs = shuffle(COLORS);
          return { say: n === 2 ? (long ? '더 긴 것을 눌러요.' : '더 짧은 것을 눌러요.') : (long ? '가장 긴 것을 눌러요.' : '가장 짧은 것을 눌러요.'), kind: 'choice', layout: 'rows', options: lens.map((l, j) => ({ html: draw(l, cs[j]), value: l })), answer: long ? Math.max(...lens) : Math.min(...lens), hint: '왼쪽 끝이 맞춰져 있어요. 오른쪽 끝을 비교해 봐요.' };
        },
      },
      {
        id: 'u4a2', name: '높이 비교', gen(i) {
          const n = i < 2 ? 2 : 3, hi = Math.random() < .5, flower = i % 2 === 1;
          const hs = flower ? shuffle([80, 120, 160, 200, 240]).slice(0, n) : shuffle([2, 3, 4, 5, 6, 7]).slice(0, n), cs = shuffle(COLORS), hue = R(0, 6);
          const say = flower ? (n === 2 ? (hi ? '키가 더 큰 꽃을 눌러요.' : '키가 더 작은 꽃을 눌러요.') : (hi ? '키가 가장 큰 꽃을 눌러요.' : '키가 가장 작은 꽃을 눌러요.'))
            : (n === 2 ? (hi ? '더 높은 탑을 눌러요.' : '더 낮은 탑을 눌러요.') : (hi ? '가장 높은 탑을 눌러요.' : '가장 낮은 탑을 눌러요.'));
          return { say, kind: 'choice', layout: 'bottom', options: hs.map((h, j) => ({ html: flower ? M.tallFlower(h, cs[j]) : M.tower(h, hue + j * 2), value: h })), answer: hi ? Math.max(...hs) : Math.min(...hs), hint: '아래쪽이 맞춰져 있어요. 위쪽 끝을 비교해 봐요.' };
        },
      },
      {
        id: 'u4a3', name: '무게 비교', gen() {
          const [a, b] = shuffle(M.ICON_KEYS), heavy = Math.random() < .5 ? 'a' : 'b', askHeavy = Math.random() < .6;
          return { say: askHeavy ? '시소를 봐요. 더 무거운 것을 눌러요.' : '시소를 봐요. 더 가벼운 것을 눌러요.', visual: M.seesaw(a, b, heavy), kind: 'choice', layout: 'pics', options: [a, b].map((k, j) => ({ html: card(M.icon(k, 96), M.ICONS[k].name), value: 'ab'[j] })), answer: askHeavy ? heavy : (heavy === 'a' ? 'b' : 'a'), hint: '시소는 무거운 쪽이 아래로 내려가요.' };
        },
      },
      {
        id: 'u4a4', name: '넓이와 담는 양', gen(i) {
          const t = ['area', 'cups', 'jars', 'area', 'cups'][i % 5], more = Math.random() < .5, cs = shuffle(COLORS);
          if (t === 'area') {
            const n = i < 3 ? 2 : 3, ss = shuffle([90, 130, 170, 210]).slice(0, n);
            return { say: n === 2 ? (more ? '더 넓은 것을 눌러요.' : '더 좁은 것을 눌러요.') : (more ? '가장 넓은 것을 눌러요.' : '가장 좁은 것을 눌러요.'), kind: 'choice', layout: 'bottom', options: ss.map((s, j) => ({ html: M.blanket(Math.round(s * 1.2), s, cs[j]), value: s })), answer: more ? Math.max(...ss) : Math.min(...ss), hint: '겹쳐 보았을 때 남는 쪽이 더 넓어요.' };
          }
          if (t === 'cups') {
            const n = i < 3 ? 2 : 3, ls = shuffle([.2, .4, .6, .8, 1]).slice(0, n);
            return { say: n === 2 ? (more ? '물이 더 많이 담긴 컵을 눌러요.' : '물이 더 적게 담긴 컵을 눌러요.') : (more ? '물이 가장 많이 담긴 컵을 눌러요.' : '물이 가장 적게 담긴 컵을 눌러요.'), kind: 'choice', layout: 'bottom', options: ls.map(l => ({ html: M.cup(l, 1.3), value: l })), answer: more ? Math.max(...ls) : Math.min(...ls), hint: '컵의 모양과 크기가 같아요. 물의 높이를 비교해 봐요.' };
          }
          const ss = shuffle([.8, 1.25, 1.7]).slice(0, 2);
          return { say: more ? '물을 더 많이 담을 수 있는 그릇을 눌러요.' : '물을 더 적게 담을 수 있는 그릇을 눌러요.', kind: 'choice', layout: 'bottom', options: ss.map((s, j) => ({ html: M.jar(s, cs[j]), value: s })), answer: more ? Math.max(...ss) : Math.min(...ss), hint: '그릇이 클수록 더 많이 담을 수 있어요.' };
        },
      },
    ],
  };

  /* ===== 5단계: 50까지의 수 ===== */
  const frames = n => `<div class="frames">${M.tenFrame(Math.min(n, 10))}${n > 10 ? M.tenFrame(n - 10, '#7fb8ff') : ''}</div>`;
  const u5 = {
    id: 'u5', name: '50까지의 수', color: '#b79cff', icon: 'gem',
    acts: [
      {
        id: 'u5a1', name: '10과 십몇', gen(i) {
          if (i === 0) return { say: '9보다 1 큰 수는 무엇일까요?', visual: frames(10), kind: 'choice', options: numOpts(10, 8, 12), answer: 10, hint: '칸이 모두 찼어요. 9 다음 수는 10(십, 열)이에요.' };
          if (i === 4) { const a = R(1, 9); return { say: `10은 ${jn(a, '과', '와')} 얼마로 가를 수 있을까요?`, visual: M.bond([10], [a, '?']), kind: 'choice', layout: 'pad10', options: digits(), answer: 10 - a, hint: `${a}에서 10까지 몇 번 더 세어야 할까요?` }; }
          const n = R(11, 19);
          return { say: '동그라미는 모두 몇 개일까요?', visual: frames(n), kind: 'choice', options: numOpts(n, 10, 19), answer: n, hint: `10개와 ${n - 10}개예요. 십… 하고 이어서 세어 봐요.` };
        },
      },
      {
        id: 'u5a2', name: '묶음과 낱개', gen(i) {
          if (i < 2) { const t = R(2, 5); return { say: `10개씩 묶음이 ${t}개예요. 모두 몇 개일까요?`, visual: M.rods(t, 0), kind: 'pad', answer: t * 10, hint: '십, 이십, 삼십… 10씩 뛰어 세어 봐요.' }; }
          const t = R(1, 4), o = R(1, 9), n = t * 10 + o;
          if (i === 4) return { say: `${jn(n, '은', '는')} 10개씩 묶음 몇 개와 낱개 ${o}개일까요?`, visual: `<div class="bignum">${n}</div>`, kind: 'choice', options: numOpts(t, 1, 5), answer: t, hint: `${n}의 앞자리 수가 10개씩 묶음의 수예요.` };
          return { say: `10개씩 묶음 ${t}개와 낱개 ${o}개예요. 모두 몇 개일까요?`, visual: M.rods(t, o), kind: 'pad', answer: n, hint: `10개씩 묶음 ${t}개는 ${t * 10}, 여기에 낱개 ${o}개를 더해요.` };
        },
      },
      {
        id: 'u5a3', name: '수의 순서', gen(i) {
          const t = ['seq', 'next', 'seq', 'prev', 'mid'][i % 5];
          if (t === 'seq') { const st = R(10, 46), b = R(0, 4), seq = [0, 1, 2, 3, 4].map(d => st + d); return { say: '빈칸에 알맞은 수는 무엇일까요?', visual: M.numCards(seq.map((v, j) => j === b ? null : v)), kind: 'choice', options: numOpts(seq[b], 1, 50), answer: seq[b], hint: '수를 차례대로 읽어 봐요.' }; }
          if (t === 'next') { const n = R(10, 49); return { say: `${n}보다 1 큰 수는 무엇일까요?`, visual: M.numCards([n, null]), kind: 'choice', options: numOpts(n + 1, 1, 50), answer: n + 1, hint: `${n} 바로 다음 수예요.` }; }
          if (t === 'prev') { const n = R(11, 50); return { say: `${n}보다 1 작은 수는 무엇일까요?`, visual: M.numCards([null, n]), kind: 'choice', options: numOpts(n - 1, 1, 50), answer: n - 1, hint: `${n} 바로 앞의 수예요.` }; }
          const n = R(11, 49);
          return { say: `${jn(n - 1, '과', '와')} ${n + 1} 사이에 있는 수는 무엇일까요?`, visual: M.numCards([n - 1, null, n + 1]), kind: 'choice', options: numOpts(n, 1, 50), answer: n, hint: `${n - 1} 바로 다음 수예요.` };
        },
      },
      {
        id: 'u5a4', name: '수의 크기 비교', gen(i) {
          const n = i < 3 ? 2 : 3, big = Math.random() < .5; let ns;
          do { ns = distinct(n, 11, 50, i < 2 ? 8 : 1); } while (i >= 2 && i < 3 && Math.floor(ns[0] / 10) !== Math.floor(ns[1] / 10) && Math.random() < .7);
          return { say: n === 2 ? (big ? '더 큰 수를 눌러요.' : '더 작은 수를 눌러요.') : (big ? '가장 큰 수를 눌러요.' : '가장 작은 수를 눌러요.'), kind: 'choice', layout: 'bottom', options: ns.map(v => ({ html: card(M.rods(Math.floor(v / 10), v % 10, 13) + `<strong>${v}</strong>`), value: v })), answer: big ? Math.max(...ns) : Math.min(...ns), hint: '10개씩 묶음의 수를 먼저 비교해요. 같으면 낱개를 비교해요.' };
        },
      },
    ],
  };

  /* ===== 학기 · 단계 · 활동 차례 ===== */
  const SEMS = [{ id: 's11', name: '1학년 1학기', short: '1-1', units: [u1, u2, u3, u4, u5] }];
  const UNITS = [], ALL = []; // 모든 학기의 단계와 활동을 차례대로 늘어놓은 것
  function index() {
    UNITS.length = 0; ALL.length = 0;
    SEMS.forEach((sem, si) => sem.units.forEach((unit, ui) => { const gi = UNITS.length; UNITS.push(unit); unit.acts.forEach((act, ai) => ALL.push({ sem, si, unit, ui, gi, act, ai, index: ALL.length })); }));
  }
  index();
  const ROUND = 5; // 한 판에 푸는 문제 수
  // 문제마다 src(어느 활동의 몇째 자리, 세부 유형)를 붙여 둔다. 틀리면 이것으로 비슷한 문제를 다시 만든다
  function build(list) {
    const ctxs = {}, out = [], seen = new Set();
    list.forEach(({ act, i, g }) => {
      const ctx = ctxs[act.id] || (ctxs[act.id] = {}); let p, key, tries = 0;
      do { p = act.gen(i, ctx, g); key = p.say + '|' + p.answer + '|' + (p.visual || '').length; } while (seen.has(key) && ++tries < 12);
      seen.add(key); p.src = { a: act.id, i, g: p.tag || '' }; out.push(p);
    });
    return out;
  }
  const makeRound = act => build(Array.from({ length: ROUND }, (_, i) => ({ act, i })));
  const find = id => ALL.find(x => x.act.id === id);
  // 복습 한 판: 오래된 것부터 최대 5유형. 유형이 적으면 한 유형을 두 번씩 내서 3~5문제를 채운다
  function makeReview(entries) {
    const es = entries.filter(e => find(e.a)).slice(0, ROUND); if (!es.length) return [];
    const len = Math.min(ROUND, Math.max(3, es.length * 2));
    return build(Array.from({ length: len }, (_, j) => { const e = es[j % es.length]; return { act: find(e.a).act, i: e.i, g: e.g }; }));
  }

  /* ===== 다른 파일(더한 활동, 다른 학기)에서 함께 쓰는 도구 ===== */
  const NATIVE = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'], TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'], SINO = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const native = n => TENS[Math.floor(n / 10)] + NATIVE[n % 10];                         // 1~99: 하나, 열둘, 서른다섯
  const sino = n => { if (n === 0) return '영'; let s = ''; [[1000, '천'], [100, '백'], [10, '십'], [1, '']].forEach(([v, w]) => { const d = Math.floor(n / v) % 10; if (d) s += (d === 1 && v > 1 ? '' : SINO[d]) + w; }); return s; }; // 삼십이, 팔백오, 천이백
  const words = list => list.map(w => ({ label: w, value: w }));
  const wordQ = (say, list, answer, o = {}) => Object.assign({ say, kind: 'choice', layout: 'words', options: words(shuffle(list)), answer }, o);
  // 수 고르기 문제. o.near 로 헷갈리는 수(±10, ±100 같은)를 더 넣을 수 있다
  function numQ(say, ans, o = {}) {
    const min = o.min != null ? o.min : Math.max(0, ans - 6), max = o.max != null ? o.max : ans + 6, set = new Set([ans]);
    shuffle(o.near || []).forEach(d => { const v = ans + d; if (set.size < 3 && v >= min && v <= max) set.add(v); });
    let guard = 0; while (set.size < 4 && guard++ < 200) { const v = ans + pick([-3, -2, -1, 1, 2, 3]); if (v >= min && v <= max) set.add(v); }
    for (let v = min; set.size < 4 && v <= max; v++) set.add(v);
    return Object.assign({ say, kind: 'choice', options: [...set].sort((a, b) => a - b).map(v => ({ label: String(v), value: v })), answer: ans }, max > 999 ? { layout: 'nums wide' } : {}, o.more || {}, { visual: o.visual, hint: o.hint, eq: o.eq });
  }
  // 수 쓰기 문제 (자릿수는 답보다 한 자리 넉넉하게, 가장 많이 4자리)
  const padQ = (say, ans, o = {}) => ({ say, kind: 'pad', answer: ans, digits: o.digits || Math.min(4, Math.max(2, String(ans).length)), visual: o.visual, hint: o.hint, eq: o.eq });
  // 정해 준 수들 가운데 고르기 · 0~9 가운데 고르기 · 그림 가운데 고르기
  const listQ = (say, vals, ans, o = {}) => Object.assign({ say, kind: 'choice', options: [...new Set(vals)].sort((a, b) => a - b).map(v => ({ label: String(v), value: v })), answer: ans }, vals.some(v => v > 999) ? { layout: 'nums wide' } : {}, o);
  const digQ = (say, ans, o = {}) => Object.assign({ say, kind: 'choice', layout: 'pad10', options: digits(), answer: ans }, o);
  const picQ = (say, options, answer, o = {}) => Object.assign({ say, kind: 'choice', layout: 'pics', options, answer }, o);
  // 계산 문제 (op: + - *). o.vert 세로셈, o.visual 다른 그림, o.say 다른 글
  const OPS = { '+': '+', '-': '−', '*': '×' }, OPW = { '+': '더하기', '-': '빼기', '*': '곱하기' };
  const calcQ = (a, op, b, o = {}) => padQ(o.say || `${a} ${OPW[op]} ${jn(b, '은', '는')} 얼마일까요?`, op === '+' ? a + b : op === '-' ? a - b : a * b, { visual: o.visual || (o.vert ? M.vert(a, OPS[op], b) : M.expr(a, OPS[op], b, '=', '?')), hint: o.hint, eq: `${a}${op}${b}`, digits: o.digits });
  const time = (h, m) => (m ? `${h}시 ${m}분` : `${h}시`);
  const kit = { R, pick, shuffle, hasBatchim, jo, jn, ORD, COLORS, numOpts, digits, card, distinct, CLS, OBJ, OKEYS, ofCls, bins, fresh, freshQ, oneEach, shapeHint, native, sino, words, wordQ, numQ, padQ, listQ, digQ, picQ, calcQ, OPS, time };

  const api = {
    SEMS, UNITS, ALL, ROUND, makeRound, makeReview, find, kit,
    // 있는 단계에 활동을 더하고 차례를 정한다
    addActs(unitId, acts, order) { const u = UNITS.find(x => x.id === unitId); u.acts.push(...acts); if (order) u.acts.sort((p, q) => order.indexOf(p.id) - order.indexOf(q.id)); index(); },
    addSemester(sem) { SEMS.push(sem); index(); },
  };
  root.Problems = api;
})(typeof window !== 'undefined' ? window : globalThis);
