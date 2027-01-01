// Everything that moves: drifting specks, bursts, swinging tags, tilting cards, page changes and sounds.
const read = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } };
const root = document.documentElement;

/* ---------- settings ---------- */

export const LOOKS = { forest: 'Night forest', sage: 'Sage', lavender: 'Lavender', plum: 'Midnight plum', ocean: 'Ocean', peach: 'Peach' };
export const settings = { look: read('labelled-look', 'forest'), sound: read('labelled-sound', '0') === '1', calm: read('labelled-calm', '0') === '1' };
if (!LOOKS[settings.look]) settings.look = 'forest';
export function apply() { root.dataset.look = settings.look; root.classList.toggle('calm', settings.calm); write('labelled-look', settings.look); write('labelled-sound', +settings.sound); write('labelled-calm', +settings.calm); }
apply();
export const still = () => settings.calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
export const wait = ms => new Promise(r => setTimeout(r, still() ? 0 : ms));
const css = v => getComputedStyle(document.body).getPropertyValue(v).trim();

/* ---------- sound (off until someone turns it on) ---------- */

let audio;
const NOTES = { tick: [[1250, .03, 'square', .025]], thunk: [[150, .12, 'sine', .2], [90, .16, 'sine', .15]], swish: [[420, .16, 'triangle', .05, 1100]], flip: [[640, .05, 'triangle', .07], [860, .06, 'triangle', .05]], win: [[523, .5, 'sine', .1], [659, .5, 'sine', .09, 0, .1], [784, .6, 'sine', .09, 0, .2], [1047, .9, 'sine', .08, 0, .32]] };
export function play(name) {
  if (!settings.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
    for (const [f, len, type, vol, to, at = 0] of NOTES[name]) {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
      o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
    }
  } catch { /* no sound on this device */ }
}

/* ---------- one loop for everything on canvas ---------- */

const air = document.getElementById('dust'), fx = document.getElementById('fx'), A = air.getContext('2d'), X = fx.getContext('2d');
const mouse = { x: -999, y: -999, vx: 0, vy: 0 };
let bits = [], sparks = [], kind = '', tint = '#fff', hung = [], before = 0, running = false;
const size = () => { for (const c of [air, fx]) { c.width = innerWidth; c.height = innerHeight; } };
size(); addEventListener('resize', size);
addEventListener('pointermove', e => { mouse.vx = e.clientX - mouse.x; mouse.vy = e.clientY - mouse.y; if (mouse.x === -999) mouse.vx = mouse.vy = 0; mouse.x = e.clientX; mouse.y = e.clientY; root.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); root.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, { passive: true });

const WIND = { embers: [0, -.55, 8], motes: [.06, -.08, 4], petals: [.35, .4, 10], fireflies: [0, 0, 16], stars: [0, 0, 0], rain: [-.3, 1.6, 0] };
export function specks(k, color) {
  kind = k; tint = color;
  bits = k === 'none' ? [] : Array.from({ length: Math.min(70, innerWidth / 18) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: .8 + Math.random() * 2.2, p: Math.random() * 7, vx: 0, vy: 0 }));
  run();
}
function drawAir(t, dt) {
  A.clearRect(0, 0, air.width, air.height); if (!bits.length) return;
  const [wx, wy, sway] = WIND[kind] || WIND.motes; A.fillStyle = tint;
  for (const b of bits) {
    const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy) || 1;
    if (d < 130) { const pull = kind === 'fireflies' ? -.012 : .05; b.vx += dx / d * pull * (130 - d) / 30; b.vy += dy / d * pull * (130 - d) / 30; }   // fireflies come closer, the rest get out of the way
    if (kind === 'fireflies') { b.vx += Math.sin(t / 900 + b.p * 3) * .012; b.vy += Math.cos(t / 1100 + b.p * 2) * .012; }
    b.vx *= .96; b.vy *= .96;
    b.x += (wx * b.r + b.vx + Math.sin(t / 1400 + b.p) * sway / 50) * dt; b.y += (wy * b.r + b.vy) * dt;
    if (b.x < -20) b.x = air.width + 10; if (b.x > air.width + 20) b.x = -10; if (b.y < -20) b.y = air.height + 10; if (b.y > air.height + 20) b.y = -10;
    const glow = .25 + .6 * Math.abs(Math.sin(t / 1300 + b.p));
    if (kind === 'fireflies') { A.globalAlpha = glow * .16; A.beginPath(); A.arc(b.x, b.y, b.r * 6, 0, 7); A.fill(); }
    A.globalAlpha = glow * (kind === 'petals' ? .8 : 1); A.beginPath();
    if (kind === 'petals') A.ellipse(b.x, b.y, b.r * 3, b.r * 1.4, t / 1900 + b.p, 0, 7); else A.arc(b.x, b.y, b.r, 0, 7);
    A.fill();
  }
}

/* ---------- bursts and confetti ---------- */

export function burst(x, y, n = 16, colors = [css('--hot'), css('--ink')], power = 5) {
  if (still()) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, s = power * (.3 + Math.random()); sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - power * .4, life: 1, fade: .018 + Math.random() * .02, r: 2 + Math.random() * 3.5, c: colors[i % colors.length], spin: Math.random() * 6, paper: false }); }
  run();
}
export function confetti(colors) {
  if (still()) return;
  for (let i = 0; i < 130; i++) sparks.push({ x: innerWidth * Math.random(), y: -20 - Math.random() * innerHeight * .5, vx: (Math.random() - .5) * 2, vy: 2 + Math.random() * 3, life: 1, fade: .0035 + Math.random() * .002, r: 4 + Math.random() * 5, c: colors[i % colors.length], spin: Math.random() * 6, paper: true });
  run();
}
function drawFx(dt) {
  X.clearRect(0, 0, fx.width, fx.height);
  for (const s of sparks) {
    s.vy += (s.paper ? .012 : .16) * dt; s.x += (s.vx + (s.paper ? Math.sin(s.spin) * 1.2 : 0)) * dt; s.y += s.vy * dt; s.spin += .09 * dt; s.life -= s.fade * dt;
    X.globalAlpha = Math.max(0, Math.min(1, s.life * 1.6)); X.fillStyle = s.c;
    X.save(); X.translate(s.x, s.y); X.rotate(s.spin); if (s.paper) X.fillRect(-s.r, -s.r * .4 * Math.cos(s.spin * 2), s.r * 2, s.r * .8 * Math.cos(s.spin * 2) || 1); else { X.beginPath(); X.moveTo(0, -s.r); X.quadraticCurveTo(0, 0, s.r, 0); X.quadraticCurveTo(0, 0, 0, s.r); X.quadraticCurveTo(0, 0, -s.r, 0); X.quadraticCurveTo(0, 0, 0, -s.r); X.fill(); }
    X.restore();
  }
  sparks = sparks.filter(s => s.life > 0 && s.y < fx.height + 40);
}

/* ---------- tags that swing ---------- */

export function hang(els) {
  hung = [...els].map((el, i) => ({ el, a: still() ? 0 : (i % 2 ? 1 : -1) * 16, v: 0, p: i * 1.7, held: false }));
  hung.forEach(h => {
    let sx, moved;
    h.el.addEventListener('pointerdown', e => { if (e.button) return; sx = e.clientX; moved = false; });
    h.el.addEventListener('pointermove', e => {
      if (sx == null || still()) return;
      if (!moved && Math.abs(e.clientX - sx) < 8) return;
      if (!moved) { moved = h.held = true; h.el.setPointerCapture(e.pointerId); }
      h.v = (Math.max(-46, Math.min(46, (sx - e.clientX) * .28)) - h.a) * .4; h.a += h.v;
    });
    const end = () => { sx = null; h.held = false; };
    h.el.addEventListener('pointerup', end); h.el.addEventListener('pointercancel', end);
    h.el.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  });
  run();
}
function swing(t, dt) {
  for (const h of hung) {
    if (!h.held) {
      const r = h.near || (h.near = h.el.getBoundingClientRect());
      if (Math.abs(mouse.vx) > 1 && mouse.x > r.left - 14 && mouse.x < r.right + 14 && mouse.y > r.top && mouse.y < r.bottom) h.v -= Math.max(-1.1, Math.min(1.1, mouse.vx * .03));
      h.v += (Math.sin(t / 1500 + h.p) * 1.5 - h.a) * .018 * dt; h.v *= .965; h.a += h.v * dt; if (Math.abs(h.a) > 32) { h.a = Math.sign(h.a) * 32; h.v *= -.3; }
    }
    h.el.style.rotate = `${h.a.toFixed(2)}deg`;
  }
  mouse.vx *= .6;
}
const forget = () => hung.forEach(h => { h.near = null; });
addEventListener('scroll', () => { forget(); hung.forEach(h => { h.v += (Math.random() - .5) * .3; }); }, { passive: true }); addEventListener('resize', forget);

function frame(t) {
  const dt = Math.min(3, (t - before) / 16.7 || 1); before = t;
  drawAir(t, dt); drawFx(dt); swing(t, dt);
  hung = hung.filter(h => h.el.isConnected);
  if (!still() && !document.hidden && (bits.length || sparks.length || hung.length)) requestAnimationFrame(frame); else { running = false; if (still()) { X.clearRect(0, 0, fx.width, fx.height); hung.forEach(h => { h.el.style.rotate = ''; }); } }
}
function run() { if (running) return; running = true; before = performance.now(); requestAnimationFrame(frame); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) run(); });

/* ---------- cards that lean towards the pointer ---------- */

export function tilt(els) {
  els.forEach(el => {
    el.addEventListener('pointermove', e => { if (still() || e.pointerType === 'touch') return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.setProperty('--ry', `${(x - .5) * 13}deg`); el.style.setProperty('--rx', `${(.5 - y) * 11}deg`); el.style.setProperty('--gx', `${x * 100}%`); el.style.setProperty('--gy', `${y * 100}%`); });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
  });
}

/* ---------- moving between pages ---------- */

// A circle of the next page's colour grows out of wherever you clicked.
export async function portal(color, x, y, go) {
  if (still()) return go();
  const d = document.createElement('div'); d.className = 'portal'; d.style.background = color; d.style.setProperty('--x', `${x}px`); d.style.setProperty('--y', `${y}px`); document.body.append(d);
  play('swish'); await wait(430); go(); d.classList.add('gone'); setTimeout(() => d.remove(), 420);
}

// Prints words onto label tape, one letter at a time.
export async function print(el, text) {
  el.setAttribute('aria-label', text); el.textContent = '';
  if (still()) { el.textContent = text; return; }
  el.classList.add('printing');
  for (const c of text) { if (!el.isConnected) return; el.insertAdjacentText('beforeend', c); if (c !== ' ') play('tick'); await wait(text.length > 22 ? 34 : 58); }
  el.classList.remove('printing'); play('thunk');
}
