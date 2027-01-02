// Scoring only. Nothing in here touches the page, so it is easy to test.
// A "run" is { a: answers, t: tie-breaker picks, i: how many steps are done }.
import { TIES as T1, EDGE } from './ties.js';
import { TIES2 } from './more2.js';
const TIES = { ...T1, ...TIES2 };

export const newRun = q => ({ a: [], t: [], i: 0, v: q?.v });
const WIN = 3;                    // you need to be this far ahead to skip the tie-breakers
const keysOf = o => o[1].split(' ');
const groups = q => q.groups || [Object.keys(q.results)];

export const enneaItems = q => q.order.flatMap((row, n) => row.map(t => ({ t: String(t), s: q.items[t][n] })));
export const count = q => q.type === 'rate' ? 36 : q.questions.length;

/* ---------- points from the main questions ---------- */

export function base(q, run) {
  const s = Object.fromEntries(Object.keys(q.results).map(k => [k, 0]));
  if (q.type === 'pick' || q.type === 'pair') q.questions.forEach((x, n) => { if (!x.s && run.a[n] != null) keysOf(x[run.a[n] + 1]).forEach(k => s[k]++); });
  if (q.type === 'tug') q.questions.forEach((x, n) => { const v = run.a[n] || 0; if (v) s[(v < 0 ? x.l : x.r)[0]] += Math.abs(v); });
  if (q.type === 'rate') enneaItems(q).forEach((x, n) => { s[x.t] += run.a[n] || 0; });
  return s;
}

const order = (s, keys, last) => [...keys].sort((x, y) => s[y] - s[x] || (y === last) - (x === last));

// Who is still in it: everyone close enough to catch up, or fewer if that is a crowd. Nobody level with the top is ever dropped.
function close(s, r, most) {
  for (let gap = most; gap >= 0; gap--) { const c = r.filter(k => s[k] >= s[r[0]] - gap); if (c.length >= 2 && c.length <= 6) return c.sort(); }
  const c = r.filter(k => s[k] >= s[r[0]] - 1); return (c.length >= 2 ? c : r.slice(0, 2)).sort();
}

/* ---------- tie-breakers ---------- */
// Plays back the picks made so far. Returns the scores, plus `ask` if another tie-breaker is needed.

const ROUNDS = [[0, 3, 1, 2], [2, 0, 3, 1], [1, 0, 2, 3]];   // Enneagram finals: each of the top four plays once a round

function playBack(q, run, picks) {
  const s = base(q, run), left = [...picks], last = {}, stalled = {};
  if (q.type === 'rate') {
    const list = enneaItems(q), strong = k => list.filter((x, n) => x.t === k && run.a[n] === 4).length;
    const four = Object.keys(s).sort((x, y) => s[y] - s[x] || strong(y) - strong(x)).slice(0, 4);
    for (let k = 0; k < 6; k++) {
      const r = ROUNDS[k >> 1], o = (k % 2) * 2, keys = [four[r[o]], four[r[o + 1]]];
      if (!left.length) return { s, last, stalled, ask: { text: q.ask[k >> 1], keys, opts: keys.map(x => q.duel[x][k >> 1]) } };
      last[0] = left.shift(); s[last[0]] += 2;
    }
  }
  const T = TIES[q.id], win = q.win || WIN;
  if (q.type === 'pair') {                                     // only the gap between second and third place matters
    const keys = Object.keys(q.results);
    for (let n = 0; n < T.ask.length; n++) {
      const r = order(s, keys, last[0]); if (s[r[1]] - s[r[2]] >= WIN) break;
      let c = keys.filter(k => s[k] >= s[r[1]] - 2 && !(s[k] - s[r[2]] >= WIN)); if (c.length < 2) c = [r[1], r[2]];
      if (!left.length) return { s, last, stalled, ask: { text: T.ask[n], keys: c, opts: c.map(k => T.lines[k][n]) } };
      last[0] = left.shift(); s[last[0]] += 2;
    }
    return { s, last, stalled };
  }
  for (const [g, keys] of groups(q).entries()) {
    for (let n = 0; ; n++) {
      const r = order(s, keys, last[g]), gap = s[r[0]] - s[r[1]];
      if (gap >= win) break;
      if (n >= T.ask.length) {
        if (q.stall && gap <= 1) {
          const stuck = r.filter(k => s[k] >= s[r[0]] - 1);
          if (q.choice) {
            if (!left.length) return { s, last, stalled, ask: { text: q.choice, keys: [...stuck, '_'], opts: [...stuck.map(k => q.results[k].n), 'Leave me as a hatstall'] } };
            const c = left.shift();
            if (c !== '_') { s[c] += win; last[g] = c; break; }
          }
          stalled[g] = stuck;
        }
        break;
      }
      const c = close(s, r, win - 1);
      if (!left.length) return { s, last, stalled, ask: { text: T.ask[n], keys: c, opts: c.map(k => T.lines[k][n]) } };
      last[g] = left.shift(); s[last[g]] += 2;
    }
  }
  return { s, last, stalled };
}

/* ---------- alignment ---------- */

function axes(q, run, picks) {
  const v = { L: 0, G: 0 }, left = [...picks];
  q.questions.forEach((x, n) => { if (run.a[n] != null) v[x[0]] += x[run.a[n] + 2][1]; });
  for (const ax of ['L', 'G']) {
    for (const x of EDGE[ax]) {                       // 4 and 6 are either side of the line
      if (Math.abs(v[ax]) < 4 || Math.abs(v[ax]) > 6) break;
      if (!left.length) return { v, ask: { text: x[0], keys: x.slice(1).map(o => o[1]), opts: x.slice(1).map(o => o[0]) } };
      v[ax] += left.shift();
    }
  }
  return { v };
}

/* ---------- used by the pages ---------- */

const state = (q, run, picks) => q.type === 'axis' ? axes(q, run, picks) : playBack(q, run, picks);
// The tie-breaker to show at a step, or null when the quiz is finished.
export const tieAt = (q, run) => state(q, run, run.t.slice(0, run.i - count(q))).ask || null;
export const finished = (q, run) => run.i >= count(q) && !tieAt(q, run);

function slideTotal(q, run, as) { return q.questions.reduce((t, x, n) => t + (x.as === as ? run.a[n] || 0 : 0), 0); }
function inches(v) {
  const x = Math.round((9 + v * .625) * 4) / 4, w = Math.floor(x);
  return `${w}${{ 0: '', .25: '¼', .5: '½', .75: '¾' }[x - w]}`;
}

export function result(q, run) {
  const end = state(q, run, run.t);
  if (q.type === 'axis') {
    const { L: law, G: good } = end.v;
    const k = (law >= 6 ? 'L' : law <= -6 ? 'C' : 'N') + (good >= 6 ? 'G' : good <= -6 ? 'E' : 'N');
    return { k: [k], law, good, label: q.results[k].n, sub: '', rank: [], ties: run.t.length };
  }
  const { s, last, stalled } = end, ranks = groups(q).map((keys, g) => order(s, keys, last[g]));
  const rank = ranks[0].map(k => [k, s[k]]), top = ranks.map(r => r[0]), ties = run.t.length;
  if (q.type === 'pair') {
    const two = Object.keys(q.results).filter(k => top[0] === k || ranks[0][1] === k).join(''), P = q.pairs[two];
    return { k: [two], rank, ties, two: [top[0], ranks[0][1]], label: P.n, d: P.d, sub: `${q.results[top[0]].n} and ${q.results[ranks[0][1]].n.toLowerCase()}` };
  }
  if (q.type === 'tug') {
    const type = top.slice(0, 4).join(''), tail = top[4] === 'A' ? 'A' : 'T';
    return { k: [type], label: `${type}-${tail}`, sub: '', d: q.types[type], ties, pairs: q.groups.map(([x, y]) => ({ x, y, sx: s[x], sy: s[y] })), rank: [] };
  }
  if (q.type === 'rate') {
    const r = ranks[0], a = r[0], n = +a, l = String(n === 1 ? 9 : n - 1), h = String(n === 9 ? 1 : n + 1);
    const wing = r.indexOf(l) < r.indexOf(h) ? l : h;
    const tri = [['8', '9', '1'], ['2', '3', '4'], ['5', '6', '7']].map(c => r.find(k => c.includes(k))).sort((x, y) => r.indexOf(x) - r.indexOf(y)).join('');
    return { k: [a], wing, tri, rank, ties, label: `Type ${a}, ${q.results[a].n}`, sub: `${a}w${wing}, tritype ${tri}` };
  }
  if (q.id === 'wand') {
    const [w, c] = top;
    return { k: [w], rank, ties, label: `${q.results[w].n}, ${q.results[c].n}`, d: `${q.results[w].d} ${q.results[c].d}`,
      sub: `${inches(slideTotal(q, run, 'len'))} inches, ${q.bends[Math.round(slideTotal(q, run, 'bend') / 2)]}` };
  }
  if (stalled[0]) {
    const names = stalled[0].map(k => q.results[k].n), list = names.length > 2 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names.join(' and ');
    return { k: stalled[0], even: true, rank, ties, label: q.stall.label, sub: `${list}`, d: q.stall.d };
  }
  return { k: [top[0]], rank, ties, label: q.results[top[0]].n, sub: q.second ? `${q.second} ${q.results[ranks[0][1]].n}` : '' };
}
