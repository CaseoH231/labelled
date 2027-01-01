import { QUIZZES, SOON, ALL, byId } from './quizzes.js';
import * as E from './engine.js';
import * as S from './store.js';
import { ask, dust, esc } from './play.js';

const $ = s => document.querySelector(s), view = $('#view');
const RUNS = 'labelled-runs';
let runs = {};
try { runs = JSON.parse(localStorage.getItem(RUNS)) || {}; } catch { /* private window */ }
const keep = () => { try { localStorage.setItem(RUNS, JSON.stringify(runs)); } catch { /* private window */ } };

const look = t => `--bg:${t.bg};--ink:${t.ink};--card:${t.card || t.bg};--cardInk:${t.cardInk || t.ink};--hot:${t.hot || t.ink};--on:${t.on || t.bg};--font:'${t.font}'`;
const emblem = (q, l) => l.k && q.results ? l.k.slice(0, 3).map(k => q.results[k]?.e || '').join('') : esc((l.label || '?').replace(/^District /, '').match(/^\d+|./)[0]);

/* ---------- pages ---------- */

function tag(q, l, i = 0) {
  return `<article class="tag" style="${look(q.theme)};--tilt:${[-1.4, .9, -.6, 1.5, -1][i % 5]}deg">
    <p class="kind">${esc(q.name)}</p><div class="mark ${l.k?.length > 1 && !l.even ? 'two' : ''}">${l.even ? '◇' : emblem(q, l)}</div>
    <h3>${esc(l.label)}</h3>${l.sub ? `<p class="sub">${esc(l.sub)}</p>` : ''}</article>`;
}

function home() {
  const done = S.me.labels, mine = ALL.filter(q => done[q.id]).slice(0, 5);
  const show = mine.length >= 3 ? mine.map(q => [q, done[q.id]]) : [
    ['cabin', { k: ['Hm'], label: 'Hermes' }], ['nation', { k: ['E'], label: 'Earth' }], ['class', { k: ['Bd'], label: 'Bard' }], ['enneagram', { k: ['7'], label: 'Type 7, Enthusiast' }], ['alignment', { k: ['CG'], label: 'Chaotic good' }]
  ].map(([id, l]) => [byId(id), l]);
  view.innerHTML = `<section class="hero"><div><h1><span class="tape">What are</span><span class="tape red">you, then?</span></h1>
    <p>Take a quiz, get a label, and collect the whole set on your profile. ${S.user ? '' : 'You can start without an account.'}</p>
    <a class="btn" href="#quizzes">Pick a quiz</a> <a class="btn ghost" href="#labels">My labels</a></div>
    <div class="pile" aria-label="${mine.length >= 3 ? 'Some of your labels' : 'Example labels'}">${show.map(([q, l], i) => tag(q, l, i)).join('')}</div></section>
  <section id="all"><h2>Quizzes</h2><div class="posters">${QUIZZES.map(poster).join('')}</div>
  <h2>Being built next</h2><p>You can already add these to your profile if you know yours.</p>
  <ul class="soon">${SOON.map(q => `<li style="${look(q.theme)}"><b>${q.name}</b><span>${q.from}</span></li>`).join('')}</ul></section>`;
}
function poster(q) {
  const l = S.me.labels[q.id], r = runs[q.id];
  const state = r?.i ? `Carry on, ${r.i} of ${E.length(q)} done` : l ? `You got ${esc(l.label)}` : `${E.length(q)} questions`;
  return `<a class="poster" href="#quiz-${q.id}" style="${look(q.theme)}"><span>${q.from}</span><h3>${q.name}</h3><div class="mini">${Object.values(q.results).slice(0, 5).map(x => `<i>${x.e}</i>`).join('')}</div><b>${state}</b></a>`;
}

function intro(q) {
  const r = runs[q.id];
  view.innerHTML = `<section class="intro"><p class="from">${q.from}</p><h1>${q.title}</h1><p>${q.about}</p><p><b>${q.how}</b></p>
    <div class="row"><a class="btn" href="#play-${q.id}">${r?.i ? 'Carry on' : 'Start'}</a>${r?.i ? '<button class="btn ghost" id="fresh">Start over</button>' : ''}<button class="btn ghost" id="know">I know mine</button></div>
    <div id="manual"></div>
    <h2>What you could get</h2><ul class="could">${Object.values(q.results).map(x => `<li><i>${x.e}</i>${x.n}</li>`).join('')}</ul></section>`;
  $('#fresh')?.addEventListener('click', () => { delete runs[q.id]; keep(); location.hash = `play-${q.id}`; });
  $('#know').onclick = () => manual(q, $('#manual'));
}

// Add a label by hand.
function manual(q, box) {
  const opts = q.results ? Object.entries(q.results).map(([k, x]) => [k, q.id === 'enneagram' ? `Type ${k}, ${x.n}` : x.n]) : q.options?.map(o => [o, o]);
  const old = S.me.labels[q.id];
  box.innerHTML = `<form class="form"><label for="mLabel">Your ${esc(q.name.toLowerCase().replace('mbti', 'MBTI').replace('hogwarts', 'Hogwarts'))}</label>
    ${opts ? `<select id="mLabel">${opts.map(([v, n]) => `<option value="${esc(v)}" ${old?.label === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>` : `<input id="mLabel" maxlength="60" required placeholder="${esc(q.hint)}" value="${esc(old?.label || '')}">`}
    <label for="mSub">Anything to add? <small>Optional, like a wing or a close second</small></label><input id="mSub" maxlength="60" value="${esc(old?.sub || '')}">
    <button class="btn">Save label</button><p class="err" aria-live="polite"></p></form>`;
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const v = $('#mLabel').value.trim(); if (!v) return;
    const pair = opts?.find(o => o[0] === v);
    store(box.querySelector('.err'), () => S.setLabel(q.id, { label: pair ? pair[1] : v, sub: $('#mSub').value.trim(), ...(q.results ? { k: [v] } : {}) }), () => go('labels'));
  };
  $('#mLabel').focus(); box.scrollIntoView({ block: 'nearest' });
}
async function store(err, work, then) {
  try { await work(); nav(); then(); } catch (e) { console.error(e); err.textContent = e?.code?.startsWith('auth/') ? S.explain(e) : 'That didn’t save. Check your connection and try again.'; }
}
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

function play(q) {
  const run = runs[q.id] ||= E.newRun(), total = E.length(q);
  if (run.i >= total) return go(`result-${q.id}`);
  view.innerHTML = `<section class="play m-${q.mode}"><div class="bar"><i></i></div><div class="top"><button class="btn ghost" id="back">Back</button><span id="count"></span><a class="btn ghost" href="#quiz-${q.id}">Leave</a></div>
    ${q.type === 'rate' ? '<svg id="sym" viewBox="-125 -125 250 250" aria-hidden="true"></svg>' : ''}<h1 id="ask" tabindex="-1" aria-live="polite"></h1><div id="box"></div></section>`;
  const next = () => { run.i++; keep(); if (run.i >= total) reveal(q); else draw(); };
  $('#back').onclick = () => { if (run.i) { run.i--; keep(); draw(); } };
  function draw() {
    const i = run.i, n = q.type === 'rate' ? 36 : q.questions.length;
    $('.bar i').style.width = `${i / total * 100}%`; $('#count').textContent = `${i + 1} of ${total}`;
    $('#back').style.visibility = i ? 'visible' : 'hidden';
    if (q.type === 'rate') $('#sym').innerHTML = symbol(i);
    const set = (arr, v) => { if (arr[i] !== v) { arr[i] = v; run.f = null; run.d = []; } next(); };
    let was;
    if (q.type === 'rate' && i < n) {
      $('#ask').textContent = E.items(q)[i].s; ask('slide', $('#box'), q.scale, v => set(run.a, v), run.a[i]);
    } else if (q.type === 'rate') {
      const k = i - n, pair = E.duelPair(E.enneaFour(q, run), k);
      $('#ask').textContent = q.ask[k >> 1];
      ask('list', $('#box'), pair.map(t => q.duel[t][k >> 1]), v => { run.d[k] = pair[v]; next(); });
    } else if (i < n) {
      const x = q.questions[i], from = q.type === 'axis' ? 2 : 1; was = run.a[i];
      $('#ask').textContent = x[from - 1]; ask(q.mode, $('#box'), x.slice(from).map(o => o[0]), v => set(run.a, v), was);
    } else {
      const f = E.finalists(q, run);
      $('#ask').textContent = q.final; ask('list', $('#box'), f.map(k => q.results[k].line), v => { run.f = f[v]; next(); });
    }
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
  view.innerHTML = `<section class="reveal"><h1 tabindex="-1">It’s decided.</h1><button id="seal"><span>Tap to find out</span></button></section>`;
  view.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0);
  $('#seal').onclick = e => { e.currentTarget.classList.add('broken'); setTimeout(() => go(`result-${q.id}`), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650); };
}

function results(q) {
  const run = runs[q.id];
  if (!run || run.i < E.length(q)) return go(`quiz-${q.id}`);
  const r = E.result(q, run), old = S.me.labels[q.id], same = old && old.label === r.label && (old.sub || '') === r.sub;
  const label = { label: r.label, sub: r.sub, k: r.k, even: !!r.even };
  const text = r.even ? `You don’t fit in just one faction. You lean towards ${r.k.map(k => q.results[k].n).join(' and ')}, but only just.` : r.k.map(k => q.results[k].d).join(' ');
  const max = r.rank[0]?.[1] || 1;
  view.innerHTML = `<section class="result"><div class="badge">${q.type === 'rate' ? `<svg viewBox="-125 -125 250 250" role="img" aria-label="Enneagram symbol with type ${r.k[0]} highlighted">${symbol(42, r.k[0])}</svg>` : `<div class="mark ${r.k.length > 1 && !r.even ? 'two' : ''}">${r.even ? '◇' : emblem(q, r)}</div>`}</div>
    <div><p class="from">${q.name}</p><h1 tabindex="-1">${esc(r.label)}</h1>${r.sub ? `<p class="sub">${esc(r.sub)}</p>` : ''}<p>${text}</p>
    ${r.wing ? `<p>Your wing is ${r.wing}, the ${q.results[r.wing].n}, which adds ${q.results[r.wing].wing}. Your tritype is your top type from each group: gut (8, 9, 1), heart (2, 3, 4) and head (5, 6, 7).</p>` : ''}
    <p id="saved" aria-live="polite"></p><div class="row" id="acts"></div></div>
    <div class="more">${q.type === 'axis' ? grid(q, r) : `<h2>How close it was</h2><div class="bars">${r.rank.map(([k, v]) => `<div class="${r.k.includes(k) ? 'me' : ''}"><span>${q.results[k].n}</span><i style="width:${v / max * 100}%"></i><em>${v}</em></div>`).join('')}</div>`}${q.note ? `<p class="note">${q.note}</p>` : ''}</div></section>`;
  const acts = $('#acts'), said = $('#saved');
  const links = `<a class="btn" href="#labels">See my labels</a><button class="btn ghost" id="redo">Take it again</button>`;
  const saved = () => { said.textContent = S.user ? 'Saved to your profile.' : 'Saved on this device.'; acts.innerHTML = links + (S.user || !S.online ? '' : '<a class="btn ghost" href="#login">Make an account to keep it</a>'); redo(); };
  const redo = () => { $('#redo').onclick = () => { delete runs[q.id]; keep(); go(`play-${q.id}`); }; };
  if (same) saved();
  else if (old) {
    said.textContent = `Your profile says ${old.label}. Which one do you want to keep?`;
    acts.innerHTML = `<button class="btn" id="swap">Change to ${esc(r.label)}</button><button class="btn ghost" id="stay">Keep ${esc(old.label)}</button>`;
    $('#swap').onclick = () => store(said, () => S.setLabel(q.id, label), saved);
    $('#stay').onclick = () => { said.textContent = `Okay, you’re still ${old.label}.`; acts.innerHTML = links; redo(); };
  } else store(said, () => S.setLabel(q.id, label), saved);
}
function grid(q, r) {
  const say = (v, a, b) => v > 0 ? `${v} towards ${a}` : v < 0 ? `${-v} towards ${b}` : 'right in the middle';
  return `<h2>Where you landed</h2><div class="nine">${Object.entries(q.results).map(([k, x]) => `<div class="${k === r.k[0] ? 'me' : ''}">${x.n}</div>`).join('')}</div><p>Law and chaos: ${say(r.law, 'law', 'chaos')}. Good and evil: ${say(r.good, 'good', 'evil')}. Both are out of 16, and 6 tips you out of neutral.</p>`;
}

function labels() {
  const have = ALL.filter(q => S.me.labels[q.id]), need = ALL.filter(q => !S.me.labels[q.id]);
  view.innerHTML = `<section class="board"><div class="who"><h1><span class="tape">${esc(S.me.name || 'My labels')}</span></h1><p>${have.length} of ${ALL.length} labels collected</p><button class="btn ghost" id="rename">${S.me.name ? 'Change name' : 'Add your name'}</button></div><div id="nameBox"></div>
    ${have.length ? `<div class="tags">${have.map((q, i) => `<div>${tag(q, S.me.labels[q.id], i)}<div class="under"><button data-edit="${q.id}">Edit</button>${q.results ? `<a href="#quiz-${q.id}">Quiz</a>` : ''}<button data-gone="${q.id}">Remove</button></div></div>`).join('')}</div>` : '<p class="empty">Nothing here yet. Take a quiz, or add one you already know.</p>'}
    <div id="manual"></div>
    ${need.length ? `<h2>Still to collect</h2><ul class="gaps">${need.map(q => `<li><b>${q.name}</b><span>${q.from}</span>${q.results ? `<a class="btn" href="#quiz-${q.id}">Take the quiz</a>` : ''}<button class="btn ghost" data-edit="${q.id}">I know mine</button></li>`).join('')}</ul>` : '<h2>You’ve got the full set!</h2>'}
    ${S.user ? `<h2>Account</h2><p>Logged in as ${esc(S.user.email)}</p><div class="row"><button class="btn ghost" id="out">Log out</button><button class="btn ghost" id="del">Delete account</button></div><div id="delBox"></div>` : S.online ? '<p class="push">These are only saved on this device. <a href="#login">Make an account</a> to keep them.</p>' : ''}</section>`;
  view.querySelectorAll('[data-edit]').forEach(b => { b.onclick = () => manual(byId(b.dataset.edit), $('#manual')); });
  view.querySelectorAll('[data-gone]').forEach(b => { b.onclick = () => { if (b.dataset.sure) store($('.who p'), () => S.removeLabel(b.dataset.gone), labels); else { b.dataset.sure = 1; b.textContent = 'Really remove?'; } }; });
  $('#rename').onclick = () => {
    $('#nameBox').innerHTML = `<form class="form"><label for="nm">Name on your profile</label><input id="nm" maxlength="24" required value="${esc(S.me.name)}"><button class="btn">Save name</button><p class="err" aria-live="polite"></p></form>`;
    $('#nm').focus(); $('#nameBox form').onsubmit = e => { e.preventDefault(); store($('#nameBox .err'), () => S.setName($('#nm').value.trim()), labels); };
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
  $('#swap').onclick = () => login(!join);
  $('form').onsubmit = async e => {
    e.preventDefault(); const b = $('form .btn'); b.disabled = true; err.textContent = '';
    try { if (join) await S.signUp($('#nm').value.trim(), $('#em').value.trim(), $('#pw').value); else await S.logIn($('#em').value.trim(), $('#pw').value); if (join) go('labels'); } catch (x) { console.error(x); err.textContent = S.explain(x); b.disabled = false; }
  };
  $('#forgot')?.addEventListener('click', async () => {
    if (!$('#em').value.trim()) { err.textContent = 'Type your email above first.'; return; }
    try { await S.resetPassword($('#em').value.trim()); err.textContent = 'If that email has an account, a reset link is on its way.'; } catch (x) { err.textContent = S.explain(x); }
  });
}

/* ---------- getting around ---------- */

function nav() { $('#who').textContent = S.user ? (S.me.name || 'My profile') : S.online ? 'Log in' : ''; $('#who').hidden = !S.user && !S.online; $('#who').href = S.user ? '#labels' : '#login'; }

function route() {
  const h = location.hash.slice(1), [page, id] = h.split('-'), q = QUIZZES.find(x => x.id === id);
  const t = q?.theme;
  document.body.className = q ? 'themed' : '';
  document.body.style.cssText = t ? look(t) : '';
  dust($('#dust'), t?.dust || 'none', t?.hot);
  $('meta[name=theme-color]').content = t?.bg || '#ffd94a';
  if (q && page === 'quiz') intro(q); else if (q && page === 'play') play(q); else if (q && page === 'result') results(q);
  else if (page === 'labels') labels(); else if (page === 'login') login(); else home();
  document.title = q ? `${q.name} quiz, Labelled` : 'Labelled';
  if (page === 'quizzes') $('#all').scrollIntoView(); else scrollTo(0, 0);
}
addEventListener('hashchange', route);
$('#skip').onclick = e => { e.preventDefault(); view.focus(); };
nav(); route();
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
