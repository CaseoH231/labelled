import { QUIZZES, byId } from './quizzes.js';
import * as E from './engine.js';
import * as S from './store.js';
import { ask, esc } from './play.js';
import { scene, backdrop } from './scenes.js';
import * as Life from './life.js';
import { tidy, autoTidy } from './text.js';
import { artFor, animalIn, wandArt, patronusArt, daemonArt } from './draw.js';

const nice = s => esc(tidy(s));
const $ = s => document.querySelector(s), view = $('#view');
const RUNS = 'labelled-runs-2', SCALE = ['No', 'Not really', 'Kind of', 'Mostly', 'So me'];
let runs = {};
try { runs = JSON.parse(localStorage.getItem(RUNS)) || {}; } catch { /* private window */ }
for (const q of QUIZZES) if (runs[q.id] && runs[q.id].v !== q.v) delete runs[q.id];   // the questions have changed since then
const keep = () => { try { localStorage.setItem(RUNS, JSON.stringify(runs)); } catch { /* private window */ } };

const look = t => `--bg:${t.bg};--ink:${t.ink};--card:${t.card || t.bg};--cardInk:${t.cardInk || t.ink};--hot:${t.hot || t.ink};--on:${t.on || t.bg};--font:'${t.font}'`;
// The picture on a label. Labels added by hand may only have a name, so look that up.
function emblem(q, l) {
  if (q.id === 'mbti') return esc(l.label.slice(0, 4));
  if (q.pairs) return (q.pairs[l.k?.[0]] || Object.values(q.pairs).find(x => x.n === l.label) || { e: '?' }).e;
  const R = q.results, known = Object.keys(R).find(k => l.label === R[k].n || (q.id === 'wand' && l.label.startsWith(R[k].n)));
  const ks = (l.k?.length ? l.k : known ? [known] : []).filter(k => R[k]);
  if (l.even && q.id === 'faction' || (l.even && !ks.length)) return '◇';
  return ks.length ? ks.slice(0, l.even ? 2 : 1).map(k => R[k].i || R[k].e).join('') : esc((l.label || '?')[0]);
}
const tidied = l => ({ ...l, label: tidy(l.label), sub: tidy(l.sub) });
const markClass = (q, l) => `mark ${q.id === 'mbti' || (l.even && q.id !== 'faction' && l.k?.length > 1) ? 'two' : ''}`;

/* ---------- pages ---------- */

function tag(q, l) {
  return `<article class="tag" style="${look(q.theme)}"><p class="kind">${esc(q.name)}</p>${artFor(q.id, tidied(l)) || `<div class="${markClass(q, l)}">${emblem(q, l)}</div>`}
    <h3>${nice(l.label)}</h3>${l.sub ? `<p class="sub">${nice(l.sub)}</p>` : ''}</article>`;
}
const about = (q, l) => {
  const R = q.results, k = l.k?.[0];
  if (q.pairs) return (q.pairs[k] || Object.values(q.pairs).find(x => x.n === l.label))?.d || '';
  if (q.types) return q.types[l.label.slice(0, 4).toUpperCase()] || '';
  if (l.even && q.stall) return q.stall.d;
  return R[k]?.d || Object.values(R).find(x => l.label === x.n || (q.id === 'wand' && l.label.startsWith(x.n)))?.d || 'You added this one yourself.';
};
// A tag on a string. Tap to turn it over, drag to swing it.
const hanger = (q, l, edit) => `<div class="hang"><div class="flip"><div class="side front">${tag(q, l)}<button class="over" aria-label="Turn over ${nice(l.label)}"></button></div>
  <div class="side backside" inert><article class="tag" style="${look(q.theme)}"><button class="over" aria-label="Turn back"></button><h3>${nice(l.label)}</h3><p>${esc(about(q, l))}</p><div class="under">${edit ? `<button data-edit="${q.id}">Edit</button><a href="#quiz-${q.id}" data-portal="${q.theme.bg}">Quiz</a><button data-gone="${q.id}">Remove</button>` : `<a href="#quiz-${q.id}" data-portal="${q.theme.bg}">See the quiz</a>`}</div></article></div></div></div>`;
const perRow = () => Math.max(2, Math.min(6, Math.floor(innerWidth / 205)));
// Hangs tags along a sagging washing line.
function line(tags, n) {
  const y = i => { const t = (i + .5) / n; return Math.round(4 * 44 * t * (1 - t)); };
  return `<div class="line" style="--n:${n}"><svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0Q50 40 100 0" vector-effect="non-scaling-stroke"/></svg>${tags.map((t, i) => `<div class="peg" style="--y:${y(i)}px;--i:${i}">${t}</div>`).join('')}</div>`;
}
const lines = (tags, n) => { let h = ''; for (let i = 0; i < tags.length; i += n) h += line(tags.slice(i, i + n), n); return h; };
function liven() {
  Life.hang(view.querySelectorAll('.hang')); Life.tilt(view.querySelectorAll('.poster'));
  view.querySelectorAll('.over').forEach(b => { b.onclick = () => { const f = b.closest('.flip'), on = f.classList.toggle('turned'); f.querySelector('.front').inert = on; f.querySelector('.backside').inert = !on; Life.play('flip'); f.querySelector(on ? '.backside .over' : '.front .over').focus({ preventScroll: true }); }; });
}

function home() {
  const done = S.me.labels, mine = QUIZZES.filter(q => done[q.id]), n = innerWidth < 700 ? 3 : perRow();
  const sample = [['house', { k: ['Ra'], label: 'Ravenclaw' }], ['patronus', { k: ['Fo'], label: 'Fox' }], ['cabin', { k: ['Hm'], label: 'Hermes' }], ['nation', { k: ['E'], label: 'Earth' }], ['wand', { label: 'Yew, dragon heartstring', sub: '12½ inches' }], ['class', { k: ['Bd'], label: 'Bard' }]].map(([id, l]) => [byId(id), l]);
  const show = (mine.length >= 3 ? mine.map(q => [q, done[q.id]]) : sample).slice(0, n);
  view.innerHTML = `<section class="stage" aria-label="Welcome">${line(show.map(([q, l]) => hanger(q, l)), show.length)}
    <div class="hello"><h1 aria-label="What are you, then?"><span class="tape" id="t1">What are</span> <span class="tape pop" id="t2">you, then?</span></h1>
    <p>Take a quiz, get a label, hang it on your line. ${S.user ? '' : 'You can start without an account.'}${mine.length >= 3 ? '' : ' The tags up there are examples.'}</p>
    <div class="row"><button class="btn" id="lucky">Surprise me</button><a class="btn ghost" href="#quizzes">See the quizzes</a></div></div></section>
  <section id="all"><h2>Quizzes</h2><div class="sift" role="group" aria-label="Show">${Object.entries(SIFT).map(([k, n]) => `<button data-sift="${k}" aria-pressed="${k === sift}">${n}</button>`).join('')}</div><div class="posters">${QUIZZES.map(poster).join('')}</div><p id="none" hidden>You’ve done every one of these!</p></section>`;
  liven();
  if (!home.seen) { home.seen = true; const a = $('#t1'), b = $('#t2'); b.style.visibility = 'hidden'; Life.print(a, 'What are').then(() => { b.style.visibility = ''; return Life.print(b, 'you, then?'); }); }
  $('#lucky').onclick = lucky;
  view.querySelectorAll('[data-sift]').forEach(b => { b.onclick = () => { sift = b.dataset.sift; Life.play('flip'); sieve(); }; });
  sieve();
}
// The buttons above the quizzes.
const SIFT = { all: 'All', todo: 'Not done yet', stories: 'Books and shows', games: 'Games', you: 'Personality' };
let sift = 'all';
function sieve() {
  let shown = 0;
  view.querySelectorAll('.poster').forEach((c, i) => { const q = QUIZZES[i], on = sift === 'all' || (sift === 'todo' ? !S.me.labels[q.id] : q.kind === sift); c.hidden = !on; shown += on; });
  view.querySelectorAll('[data-sift]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sift === sift)); $('#none').hidden = shown > 0;
}
// Lights run across the quizzes and slow down on one.
async function lucky() {
  const cards = [...view.querySelectorAll('.poster')], open = QUIZZES.filter(q => !S.me.labels[q.id]), from = open.length ? open : QUIZZES, pick = from[Math.floor(Math.random() * from.length)];
  const end = QUIZZES.indexOf(pick), steps = cards.length + end;
  $('#lucky').disabled = true; sift = 'all'; sieve(); $('#all').scrollIntoView({ behavior: Life.still() ? 'auto' : 'smooth' }); await Life.wait(450);
  for (let i = 0; i <= steps; i++) { if (!cards[0].isConnected) return; cards.forEach((c, n) => c.classList.toggle('lit', n === i % cards.length)); Life.play('tick'); await Life.wait(45 + 230 * (i / steps) ** 3); }
  await Life.wait(350); const b = cards[end].getBoundingClientRect(); Life.portal(pick.theme.bg, b.left + b.width / 2, b.top + b.height / 2, () => go(`quiz-${pick.id}`));
}
const going = q => { const r = runs[q.id]; return r?.i && !E.finished(q, r); };
function poster(q) {
  const l = S.me.labels[q.id], r = runs[q.id];
  const state = going(q) ? `Carry on from question ${r.i + 1}` : l ? `You got ${nice(l.label)}` : `${E.count(q)} questions, plus tie-breakers`;
  return `<a class="poster" href="#quiz-${q.id}" data-portal="${q.theme.bg}" style="${look(q.theme)}">${scene(q.id)}<span class="glare"></span><span class="from">${q.from}</span><h3>${q.name}</h3><div class="mini">${Object.values(q.pairs || q.results).filter((x, i, a) => a.findIndex(y => y.e === x.e) === i).slice(0, 5).map((x, i) => `<i style="--i:${i}">${x.e}</i>`).join('')}</div><b class="${l ? 'got' : ''}">${state}</b></a>`;
}

function intro(q) {
  const r = runs[q.id];
  if (r && !going(q)) { delete runs[q.id]; keep(); }          // finished last time, so start fresh
  view.innerHTML = `<section class="intro"><div class="words"><p class="from">${q.from}</p><h1>${q.title}</h1><p>${q.about}</p><p><b>${q.how}</b></p><p>${E.count(q)} questions. If it’s close at the end, you’ll get tie-breakers until there’s a clear answer.</p>
    <div class="row"><a class="btn" href="#play-${q.id}">${going(q) ? 'Carry on' : 'Start'}</a>${going(q) ? '<button class="btn ghost" id="fresh">Start over</button>' : ''}<button class="btn ghost" id="know">I know mine</button></div></div>
    <div class="show" aria-hidden="true">${showcase(q)}</div><div id="manual"></div><div class="rest">
    <h2>What you could get</h2><ul class="could">${(q.types ? q.options.map(o => `<li>${o}</li>`) : Object.values(q.pairs || q.results).map(x => `<li>${q.id === 'wand' ? '' : `<i>${x.e}</i>`}${x.n}</li>`)).join('')}${q.stall ? `<li><i>◇</i>${q.stall.label}</li>` : ''}</ul>${q.src ? `<h2>Where the questions come from</h2><p class="src">${q.src}</p>` : ''}</div></section>`;
  parade(q);
  $('#fresh')?.addEventListener('click', () => { delete runs[q.id]; keep(); location.hash = `play-${q.id}`; });
  $('#know').onclick = () => manual(q, $('#manual'));
}

// Beside the title: your possible results going round in a ring, or wands and animals appearing one after another.
function showcase(q) {
  if (['wand', 'patronus', 'daemon'].includes(q.id)) return '<div class="parade"></div>';
  const all = q.types ? 'EISNTFJP'.split('') : Object.values(q.pairs || q.results).map(x => x.i || x.e);
  return `<div class="ring" style="--n:${all.length}">${all.map((e, i) => `<i style="--i:${i}"><b>${e}</b></i>`).join('')}</div>`;
}
function parade(q) {
  const box = view.querySelector('.parade'); if (!box) return;
  const list = q.id === 'wand' ? ['Fir, phoenix, 11 inches', 'Ebony, dragon, 14 inches, unbending', 'Holly, unicorn, 9 inches, supple', 'Yew, phoenix, 13 inches', 'Cherry, dragon, 10 inches'] : Object.values(q.results).map(x => x.n);
  let i = Math.floor(Math.random() * list.length);
  const next = () => { if (!box.isConnected) return clearInterval(timer); box.innerHTML = (q.id === 'wand' ? wandArt : q.id === 'daemon' ? daemonArt : patronusArt)(list[i % list.length]); i++; };
  const timer = setInterval(() => { if (!Life.still()) next(); }, 2600); next();
}

// Add a label by hand.
function manual(q, box) {
  const opts = q.free ? null : q.options ? q.options.map(o => [o, o]) : Object.entries(q.pairs || q.results).map(([k, x]) => [k, q.id === 'enneagram' ? `Type ${k}, ${x.n}` : x.n]);
  if (q.stall) opts.push(['_', q.stall.label]);
  const old = S.me.labels[q.id];
  box.innerHTML = `<form class="form"><label for="mLabel">Your ${esc(['house', 'patronus', 'mbti', 'enneagram', 'pokemon'].includes(q.id) ? q.name : q.name.toLowerCase())}</label>
    ${opts ? `<select id="mLabel">${opts.map(([v, n]) => `<option value="${esc(v)}" ${old?.label === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>` : `<input id="mLabel" maxlength="60" required placeholder="${esc(q.hint)}" value="${nice(old?.label)}">`}
    <label for="mSub">Anything to add? <small>Optional, like ${q.id === 'wand' ? 'its length and bend: 10 3/4 inches, supple' : q.free ? 'when you got it' : 'a wing or a close second'}</small></label><input id="mSub" maxlength="60" value="${nice(old?.sub)}">
    ${q.free ? `<div id="sketch" style="background:${q.theme.bg}"></div><p id="sketchNote" aria-live="polite"></p>` : ''}<button class="btn">Save label</button><p class="err" aria-live="polite"></p></form>`;
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const v = q.free ? tidy($('#mLabel').value) : $('#mLabel').value; if (!v) return;
    const pair = opts?.find(o => o[0] === v);
    store(box.querySelector('.err'), () => S.setLabel(q.id, { label: pair ? pair[1] : v, sub: tidy($('#mSub').value), ...(v === '_' ? { even: true } : pair && !q.options ? { k: [v] } : {}) }), () => go('labels'));
  };
  autoTidy($('#mSub'));
  if (opts) $('#mLabel').addEventListener('change', () => { if ($('#mSub').value === nice(old?.sub)) $('#mSub').value = ''; });   // the old note was about the old label
  if (q.free) {                                              // draw it as they type
    autoTidy($('#mLabel'));
    const sketch = () => {
      const l = tidied({ label: $('#mLabel').value, sub: $('#mSub').value });
      $('#sketch').innerHTML = artFor(q.id, l.label ? l : { label: q.hint, sub: '' });
      $('#sketchNote').textContent = q.id !== 'wand' && l.label && !animalIn(l.label) ? 'I don’t know how to draw that one yet, so it’ll be a wisp of mist.' : '';
    };
    $('#mLabel').addEventListener('input', sketch); $('#mSub').addEventListener('input', sketch); sketch();
  }
  $('#mLabel').focus(); box.scrollIntoView({ block: 'nearest' });
}
async function store(err, work, then) {
  try { await work(); nav(); then(); } catch (e) { console.error(e); err.textContent = e?.code?.startsWith('auth/') ? S.explain(e) : 'That didn’t save. Check your connection and try again.'; }
}
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

function play(q) {
  const run = runs[q.id] || (runs[q.id] = E.newRun(q)), n = E.count(q);
  if (E.finished(q, run)) return go(`result-${q.id}`);
  view.innerHTML = `<section class="play m-${q.mode}"><div class="bar"><i></i></div><div class="top"><button class="btn ghost" id="back">Back</button><span id="count"></span><a class="btn ghost" href="#quiz-${q.id}">Leave</a></div>
    ${q.type === 'rate' ? '<svg id="sym" viewBox="-125 -125 250 250" aria-hidden="true"></svg>' : ''}<h1 id="ask" tabindex="-1" aria-live="polite"></h1><div id="box"></div></section>`;
  const next = () => { run.i++; keep(); if (E.finished(q, run)) { run.fresh = true; keep(); reveal(q); } else draw(); };
  $('#back').onclick = () => { if (run.i) { run.i--; keep(); draw(); } };
  function draw() {
    const i = run.i, box = $('#box'), was = run.a[i];
    const set = v => { if (run.a[i] !== v) { run.a[i] = v; run.t = []; } next(); };   // changing an answer clears the tie-breakers
    $('.bar i').style.width = `${Math.min(1, i / n) * 100}%`;
    $('#count').textContent = i < n ? `${i + 1} of ${n}` : `Tie-breaker ${i - n + 1}`;
    $('#back').style.visibility = i ? 'visible' : 'hidden';
    if (q.type === 'rate') $('#sym').innerHTML = symbol(i);
    if (i >= n) {
      const t = E.tieAt(q, run), j = i - n;
      $('#ask').textContent = t.text;
      ask(q.mode === 'deal' ? 'deal' : 'list', box, t.opts, v => { if (run.t[j] !== t.keys[v]) run.t = [...run.t.slice(0, j), t.keys[v]]; next(); });
    } else if (q.type === 'rate') { $('#ask').textContent = E.enneaItems(q)[i].s; ask('slide', box, SCALE, set, was); }
    else if (q.type === 'tug') { const x = q.questions[i]; $('#ask').textContent = 'Which side pulls harder?'; ask('tug', box, [x.l[1], x.r[1]], v => set(v - 2), was == null ? undefined : was + 2); }
    else if (q.questions[i].s) { $('#ask').textContent = q.questions[i].s; ask('slide', box, SCALE, set, was); }
    else { const x = q.questions[i], from = q.type === 'axis' ? 2 : 1; $('#ask').textContent = x[from - 1]; ask(q.mode, box, x.slice(from).map(o => o[0]), set, was, i / n); if (was != null) box.querySelector(`[data-i="${was}"]`)?.classList.add('before'); }
    scrollTo(0, 0); if (i) $('#ask').focus({ preventScroll: true });
  }
  draw();
}

function symbol(i, r) {
  const at = (n, d) => { const g = (n * 40 - 90) * Math.PI / 180; return [d * Math.cos(g), d * Math.sin(g)].map(v => v.toFixed(1)); };
  const line = ([a, b], on) => { const [x, y] = at(a, 100), [u, v] = at(b, 100); return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="currentColor" stroke-width="${on ? 3 : 1}" opacity="${on ? 1 : .35}"/>`; };
  let h = '';
  for (let k = 0; k < 36; k++) { const [x, y] = at(k / 4 + .03, 100), [u, v] = at(k / 4 + .22, 100); h += `<path d="M${x} ${y}A100 100 0 0 1 ${u} ${v}" fill="none" stroke="currentColor" stroke-width="${k < i ? 6 : 2}" opacity="${k < i ? 1 : .35}"/>`; }
  [[1, 4], [4, 2], [2, 8], [8, 5], [5, 7], [7, 1]].forEach((p, k) => { h += line(p, k < i - 36); });
  [[3, 6], [6, 9], [9, 3]].forEach(p => { h += line(p, !!r); });
  for (let t = 1; t <= 9; t++) { const [x, y] = at(t, 100), top = r === String(t); h += `<circle cx="${x}" cy="${y}" r="${top ? 22 : 11}" fill="${top ? 'var(--hot)' : 'var(--bg)'}" stroke="currentColor" stroke-width="2"/><text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="${top ? 24 : 13}" fill="${top ? 'var(--on)' : 'currentColor'}">${t}</text>`; }
  return h;
}

// Press the seal to find out.
function reveal(q) {
  view.innerHTML = `<section class="reveal"><h1 tabindex="-1">${q.reveal[0]}</h1><button id="seal"><span>${q.reveal[1]}</span></button></section>`;
  view.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0);
  $('#seal').onclick = e => { const b = e.currentTarget.getBoundingClientRect(); Life.burst(b.left + b.width / 2, b.top + b.height / 2, 60, [q.theme.hot, q.theme.ink], 13); Life.play('thunk'); e.currentTarget.classList.add('broken'); setTimeout(() => go(`result-${q.id}`), Life.still() ? 0 : 650); };
}

function results(q) {
  const run = runs[q.id];
  if (!run || !E.finished(q, run)) return go(`quiz-${q.id}`);
  const r = E.result(q, run), old = S.me.labels[q.id], same = old && tidy(old.label) === tidy(r.label) && tidy(old.sub) === tidy(r.sub);
  const label = { label: r.label, sub: r.sub, k: r.k, even: !!r.even };
  const text = r.d || q.results[r.k[0]].d;
  const max = r.rank[0]?.[1] || 1;
  view.innerHTML = `<section class="result r-${q.id}"><div class="badge"><span class="rays"></span>${q.type === 'rate' ? `<svg viewBox="-125 -125 250 250" role="img" aria-label="Enneagram symbol with type ${r.k[0]} highlighted">${symbol(42, r.k[0])}</svg>` : artFor(q.id, r) || `<div class="${markClass(q, r)}">${emblem(q, r)}</div>`}</div>
    <div><p class="from">${q.name}</p><h1 tabindex="-1"><span class="tape" id="won">${esc(r.label)}</span></h1>${r.sub ? `<p class="sub">${nice(r.sub)}</p>` : ''}<p>${text}</p>
    ${r.wing ? `<p>Your wing is ${r.wing}, the ${q.results[r.wing].n}, which adds ${q.results[r.wing].wing}. Your tritype is your top type from each group: gut (8, 9, 1), heart (2, 3, 4) and head (5, 6, 7).</p>` : ''}
    ${r.ties > (q.type === 'rate' ? 6 : 0) ? `<p>It was close, so it took ${r.ties} tie-breaker${r.ties > 1 ? 's' : ''} to settle it.</p>` : ''}${r.two ? `<p>${r.two.map(k => q.colours[k]).join('. ')}.</p>` : ''}<p id="saved" aria-live="polite"></p><div class="row" id="acts"></div></div>
    <div class="more">${q.type === 'axis' ? grid(q, r) : q.type === 'tug' ? pairs(q, r) : `<h2>How close it was</h2><div class="bars">${r.rank.map(([k, v]) => `<div class="${(r.two || r.k).includes(k) ? 'me' : ''}"><span>${q.results[k].n}</span><i style="width:${v / max * 100}%"></i><em>${v}</em></div>`).join('')}</div>`}${q.note ? `<p class="note">${q.note}</p>` : ''}</div></section>`;
  Life.print($('#won'), r.label); if (run.fresh) { delete run.fresh; keep(); Life.confetti([q.theme.hot, q.theme.ink, q.theme.card]); Life.play('win'); }
  const acts = $('#acts'), said = $('#saved');
  const links = `<a class="btn" href="#labels">See my labels</a><button class="btn ghost" id="redo">Take it again</button>`;
  const saved = () => { said.textContent = S.user ? 'Saved to your profile.' : 'Saved on this device.'; acts.innerHTML = links + (S.user || !S.online ? '' : '<a class="btn ghost" href="#login">Make an account to keep it</a>'); redo(); };
  const redo = () => { $('#redo').onclick = () => { delete runs[q.id]; keep(); go(`play-${q.id}`); }; };
  if (same) saved();
  else if (old) {
    said.textContent = `Your profile says ${tidy(old.label)}. Which one do you want to keep?`;
    acts.innerHTML = `<button class="btn" id="swap">Change to ${esc(r.label)}</button><button class="btn ghost" id="stay">Keep ${nice(old.label)}</button>`;
    $('#swap').onclick = () => store(said, () => S.setLabel(q.id, label), saved);
    $('#stay').onclick = () => { said.textContent = `Okay, you’re still ${tidy(old.label)}.`; acts.innerHTML = links; redo(); };
  } else store(said, () => S.setLabel(q.id, label), saved);
}
function pairs(q, r) {
  return `<h2>How hard each side pulled</h2><div class="pairs">${r.pairs.map(p => { const all = p.sx + p.sy || 1, x = Math.round(p.sx / all * 100); return `<div><span class="${p.sx > p.sy ? 'me' : ''}">${q.results[p.x].n}</span><i><b style="width:${x}%"></b></i><span class="${p.sy > p.sx ? 'me' : ''}">${q.results[p.y].n}</span></div>`; }).join('')}</div>`;
}
function grid(q, r) {
  const say = (v, a, b) => v > 0 ? `${v} towards ${a}` : v < 0 ? `${-v} towards ${b}` : 'right in the middle';
  return `<h2>Where you landed</h2><div class="nine">${Object.entries(q.results).map(([k, x]) => `<div class="${k === r.k[0] ? 'me' : ''}">${x.n}</div>`).join('')}</div><p>Law and chaos: ${say(r.law, 'law', 'chaos')}. Good and evil: ${say(r.good, 'good', 'evil')}. Both are out of 16, and 6 tips you out of neutral.</p>`;
}

function labels() {
  const have = QUIZZES.filter(q => S.me.labels[q.id]), need = QUIZZES.filter(q => !S.me.labels[q.id]), n = perRow();
  view.innerHTML = `<section class="board"><div class="who"><svg class="ringbar" viewBox="0 0 64 64" role="img" aria-label="${have.length} of ${QUIZZES.length} labels collected"><circle cx="32" cy="32" r="27"/><circle class="done" cx="32" cy="32" r="27" pathLength="100" style="--done:${have.length / QUIZZES.length * 100}"/><text x="32" y="33" dy=".34em" text-anchor="middle">${have.length}</text></svg>
      <h1><span class="tape">${nice(S.me.name || 'My labels')}</span></h1><p>${have.length} of ${QUIZZES.length} labels collected</p><button class="btn ghost" id="rename">${S.me.name ? 'Change name' : 'Add your name'}</button></div><div id="nameBox"></div>
    ${have.length ? `<p class="hint">Tap a tag to turn it over. Drag it to give it a swing.</p><div class="tags">${lines(have.map(q => hanger(q, S.me.labels[q.id], true)), n)}</div>` : '<p class="empty">Your line’s empty. Take a quiz, or add one you already know.</p>'}
    <div id="manual"></div>
    ${need.length ? `<h2>Still to collect</h2><ul class="gaps">${need.map(q => `<li style="${look(q.theme)}"><b>${q.name}</b><span>${q.from}</span><a class="btn" href="#quiz-${q.id}" data-portal="${q.theme.bg}">Take the quiz</a><button class="btn ghost" data-edit="${q.id}">I know mine</button></li>`).join('')}</ul>` : '<h2>You’ve got the full set!</h2>'}
    ${S.user ? `<h2>Account</h2><p>Logged in as ${esc(S.user.email)}</p><div class="row"><button class="btn ghost" id="out">Log out</button><button class="btn ghost" id="del">Delete account</button></div><div id="delBox"></div>` : S.online ? '<p class="push">These are only saved on this device. <a href="#login">Make an account</a> to keep them.</p>' : ''}</section>`;
  liven();
  view.querySelectorAll('[data-edit]').forEach(b => { b.onclick = () => manual(byId(b.dataset.edit), $('#manual')); });
  view.querySelectorAll('[data-gone]').forEach(b => { b.onclick = () => { if (b.dataset.sure) store($('.who p'), () => S.removeLabel(b.dataset.gone), labels); else { b.dataset.sure = 1; b.textContent = 'Really remove?'; } }; });
  $('#rename').onclick = () => {
    $('#nameBox').innerHTML = `<form class="form"><label for="nm">Name on your profile</label><input id="nm" maxlength="24" required value="${nice(S.me.name)}"><button class="btn">Save name</button><p class="err" aria-live="polite"></p></form>`;
    autoTidy($('#nm')); $('#nm').focus(); $('#nameBox form').onsubmit = e => { e.preventDefault(); store($('#nameBox .err'), () => S.setName(tidy($('#nm').value)), labels); };
  };
  if (S.user) {
    $('#out').onclick = () => S.logOut().then(() => go('home'));
    $('#del').onclick = () => {
      $('#delBox').innerHTML = `<form class="form"><p>This deletes your account and every label for good.</p><label for="pw">Type your password to confirm</label><input id="pw" type="password" autocomplete="current-password" required><button class="btn">Delete everything</button><p class="err" aria-live="polite"></p></form>`;
      $('#delBox form').onsubmit = e => { e.preventDefault(); store($('#delBox .err'), () => S.deleteAccount($('#pw').value), () => go('home')); };
    };
  }
}

function login(join = true) {
  if (S.user) return go('labels');
  if (!S.online) { view.innerHTML = `<section class="door-in"><h1><span class="tape">Log in</span></h1><p>Accounts aren’t switched on in this copy yet. Everything you do still saves on this device.</p><a class="btn" href="#labels">My labels</a></section>`; return; }
  view.innerHTML = `<section class="door-in"><h1><span class="tape">${join ? 'Make an account' : 'Log in'}</span></h1>
    <form class="form">${join ? '<label for="nm">Name</label><input id="nm" maxlength="24" autocomplete="nickname" required>' : ''}
    <label for="em">Email</label><input id="em" type="email" autocomplete="email" required>
    <label for="pw">Password ${join ? '<small>At least 8 characters</small>' : ''}</label><input id="pw" type="password" autocomplete="${join ? 'new-password' : 'current-password'}" ${join ? 'minlength="8"' : ''} required>
    <button class="btn">${join ? 'Make my account' : 'Log in'}</button><p class="err" aria-live="polite"></p></form>
    <p><button class="link" id="swap">${join ? 'I already have an account' : 'I need an account'}</button>${join ? '' : ' <button class="link" id="forgot">I forgot my password</button>'}</p></section>`;
  const err = $('.err');
  if (join) autoTidy($('#nm'));
  $('#swap').onclick = () => login(!join);
  $('form').onsubmit = async e => {
    e.preventDefault(); const b = $('form .btn'); b.disabled = true; err.textContent = '';
    try { if (join) await S.signUp(tidy($('#nm').value), $('#em').value.trim(), $('#pw').value); else await S.logIn($('#em').value.trim(), $('#pw').value); if (join) go('labels'); } catch (x) { console.error(x); err.textContent = S.explain(x); b.disabled = false; }
  };
  $('#forgot')?.addEventListener('click', async () => {
    if (!$('#em').value.trim()) { err.textContent = 'Type your email above first.'; return; }
    try { await S.resetPassword($('#em').value.trim()); err.textContent = 'If that email has an account, a reset link is on its way.'; } catch (x) { err.textContent = S.explain(x); }
  });
}

/* ---------- getting around ---------- */

function nav() { $('#who').textContent = S.user ? tidy(S.me.name || 'My profile') : S.online ? 'Log in' : ''; $('#who').hidden = !S.user && !S.online; $('#who').href = S.user ? '#labels' : '#login'; }

const AIR = { forest: ['fireflies', '#ffe08a'], sage: ['petals', '#fbfff4'], lavender: ['petals', '#fff3fb'], plum: ['fireflies', '#ffb8dc'], ocean: ['embers', '#d8f6ff'], peach: ['petals', '#fff6ef'] };
const QUIZ_AIR = { enneagram: 'petals', faction: 'rain', mbti: 'motes', patronus: 'fireflies' };
function atmosphere(q) {
  const [kind, color] = q ? [QUIZ_AIR[q.id] || q.theme.dust, q.theme.hot] : AIR[Life.settings.look];
  Life.specks(kind, color);
  $('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--bg').trim();
}
function lookMenu() {
  const box = $('#looks'), b = $('#lookBtn'), set = Life.settings;
  box.innerHTML = `<fieldset><legend>Colours</legend>${Object.entries(Life.LOOKS).map(([k, n]) => `<label><input type="radio" name="look" value="${k}" ${set.look === k ? 'checked' : ''}><i data-look="${k}"></i>${n}</label>`).join('')}</fieldset>
    <label><input type="checkbox" id="sound" ${set.sound ? 'checked' : ''}>Sounds</label><label><input type="checkbox" id="calm" ${set.calm ? 'checked' : ''}>Calm mode, no moving bits</label>`;
  const open = on => { box.hidden = !on; b.setAttribute('aria-expanded', on); };
  b.onclick = () => open(box.hidden);
  box.onchange = e => { if (e.target.name === 'look') set.look = e.target.value; set.sound = $('#sound').checked; set.calm = $('#calm').checked; Life.apply(); atmosphere(document.body.className ? QUIZZES.find(q => q.id === location.hash.split('-')[1]) : null); if (e.target.id === 'calm') route(); else Life.play('tick'); };
  addEventListener('pointerdown', e => { if (!box.hidden && !box.contains(e.target) && e.target !== b) open(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) { open(false); b.focus(); } });
}
// Links to a quiz open in a growing circle. Answers give off a few sparks.
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-portal]');
  if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); const b = a.getBoundingClientRect(); Life.portal(a.dataset.portal, e.clientX || b.left + b.width / 2, e.clientY || b.top + b.height / 2, () => go(a.getAttribute('href').slice(1))); return; }
  const o = e.target.closest('#box button');
  if (o) { const b = o.getBoundingClientRect(); Life.play('tick'); Life.burst(e.clientX || b.left + b.width / 2, e.clientY || b.top + b.height / 2, 14); }
}, true);
let columns = perRow();
addEventListener('resize', () => { if (perRow() !== columns) { columns = perRow(); if (/^(#?$|#home|#quizzes|#labels)/.test(location.hash) && !$('.form')) route(); } });

function route() {
  const h = location.hash.slice(1), [page, id] = h.split('-'), q = QUIZZES.find(x => x.id === id);
  const t = q?.theme;
  document.body.className = q ? 'themed' : '';
  document.body.style.cssText = t ? look(t) : '';
  const where = q?.id || 'home', B = $('#backdrop');
  if (B.dataset.at !== where) { B.dataset.at = where; B.innerHTML = backdrop(where); }
  atmosphere(q);
  if (q && page === 'quiz') intro(q); else if (q && page === 'play') play(q); else if (q && page === 'result') results(q);
  else if (page === 'labels') labels(); else if (page === 'login') login(); else home();
  document.title = q ? `${q.name} quiz, Labelled` : 'Labelled';
  if (page === 'quizzes') $('#all').scrollIntoView(); else scrollTo(0, 0);
}
addEventListener('hashchange', route);
$('#skip').onclick = e => { e.preventDefault(); view.focus(); };
lookMenu(); nav(); route();
let wasIn = false;
S.start(msg => {
  nav();
  const busy = /^#(play|result)/.test(location.hash) || (!S.user && !wasIn && $('.form'));   // don't wipe what someone is typing
  wasIn = !!S.user;
  if (!busy) route();
  if (msg) { const n = $('#notice'); n.textContent = msg; n.hidden = false; }
})
  .catch(e => { console.error(e); const n = $('#notice'); n.textContent = 'Couldn’t reach the login service. You can still do quizzes.'; n.hidden = false; });
if (navigator.serviceWorker && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
