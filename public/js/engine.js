// Scoring only. Nothing in here touches the page, so it is easy to test.
// A "run" is { a: answers, i: position, f: final pick, d: duel winners }.

export const newRun = () => ({ a: [], i: 0, f: null, d: [] });

const ROUNDS = [[0, 3, 1, 2], [2, 0, 3, 1], [1, 0, 2, 3]];   // each finalist plays once a round

export function items(q) {                                   // the 36 Enneagram statements in order
  return q.order.flatMap((row, n) => row.map(t => ({ t: String(t), s: q.items[t][n] })));
}

export function scores(q, run) {
  const s = Object.fromEntries(Object.keys(q.results).map(k => [k, 0]));
  if (q.type === 'pick') {
    q.questions.forEach((x, n) => run.a[n] != null && x[run.a[n] + 1][1].split(' ').forEach(k => s[k]++));
    if (run.f) s[run.f] += 2;                                // the final question is worth double
  }
  if (q.type === 'rate') {
    items(q).forEach((x, n) => { s[x.t] += run.a[n] || 0; });
    run.d.forEach(k => { s[k] += 2; });
  }
  return s;
}

const order = (s, first) => Object.keys(s).sort((x, y) => s[y] - s[x] || (y === first) - (x === first));

// Everyone level with fourth place gets into the final, so nobody is cut by list order.
export function finalists(q, run) {
  const s = scores(q, { ...run, f: null }), r = order(s), line = Math.max(1, s[r[Math.min(3, r.length - 1)]]);
  const inFinal = r.filter(k => s[k] >= line);
  if (inFinal.length <= 6) return inFinal.sort();
  const top = r.filter(k => s[k] > line);
  return (top.length >= 2 ? top : inFinal).sort();
}

export function enneaFour(q, run) {
  const s = scores(q, { ...run, d: [] }), list = items(q);
  const strong = k => list.filter((x, n) => x.t === k && run.a[n] === 4).length;
  return Object.keys(s).sort((x, y) => s[y] - s[x] || strong(y) - strong(x)).slice(0, 4);
}
export function duelPair(four, k) {
  const r = ROUNDS[k >> 1], o = (k % 2) * 2;
  return [four[r[o]], four[r[o + 1]]];
}

export function length(q) {
  if (q.type === 'rate') return 36 + 6;
  return q.questions.length + (q.final ? 1 : 0);
}

export function result(q, run) {
  if (q.type === 'axis') {
    const sum = ax => q.questions.reduce((t, x, n) => t + (x[0] === ax ? x[run.a[n] + 2][1] : 0), 0);
    const law = sum('L'), good = sum('G');
    const k = (law >= 6 ? 'L' : law <= -6 ? 'C' : 'N') + (good >= 6 ? 'G' : good <= -6 ? 'E' : 'N');
    return { k: [k], law, good, label: q.results[k].n, sub: '', rank: [] };
  }
  const s = scores(q, run);
  const r = order(s, run.f), rank = r.map(k => [k, s[k]]);
  if (q.type === 'rate') {
    const a = r[0], n = +a, left = String(n === 1 ? 9 : n - 1), right = String(n === 9 ? 1 : n + 1);
    const wing = r.indexOf(left) < r.indexOf(right) ? left : right;
    const tri = [['8', '9', '1'], ['2', '3', '4'], ['5', '6', '7']].map(c => r.find(k => c.includes(k)))
      .sort((x, y) => r.indexOf(x) - r.indexOf(y)).join('');
    return { k: [a], wing, tri, rank, label: `Type ${a}, ${q.results[a].n}`, sub: `${a}w${wing}, tritype ${tri}` };
  }
  // Your final pick breaks a tie. Quizzes without a final question share it.
  const k = q.final ? [r[0]] : r.filter(x => s[x] === s[r[0]]);
  const even = q.id === 'faction' && (k.length > 2 || s[r[0]] <= 3);
  return {
    k, rank, even,
    label: even ? 'Divergent' : k.map(x => q.results[x].n).join(' and '),
    sub: even ? `leaning ${k.map(x => q.results[x].n).join(' and ')}` : ''
  };
}
