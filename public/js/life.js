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

/* ---------- one loop for everything that moves ---------- */
// To stay smooth: the specks are drawn small and stretched, at half speed. Everything else only runs while it is needed.

const air = document.getElementById('dust'), fx = document.getElementById('fx'), A = air.getContext('2d'), X = fx.getContext('2d');
const mouse = { x: -999, y: -999, vx: 0, moved: false };
let bits = [], sparks = [], kind = '', dot, zoom = 1, hung = [], layers = [], px = 0, py = 0, before = 0, running = false, odd = false, slow = 0;
const size = () => { zoom = Math.min(1, 760 / innerWidth); air.width = innerWidth * zoom; air.height = innerHeight * zoom; fx.width = innerWidth; fx.height = innerHeight; };
size(); addEventListener('resize', size);
addEventListener('pointermove', e => { mouse.vx = mouse.x === -999 ? 0 : e.clientX - mouse.x; mouse.x = e.clientX; mouse.y = e.clientY; mouse.moved = true; run(); }, { passive: true });

const WIND = { embers: [0, -.55, 8], motes: [.06, -.08, 4], petals: [.35, .4, 10], fireflies: [0, 0, 16], rain: [-.3, 1.6, 0] };
export function specks(k, color) {
  kind = k; dot = sprite(k, color); const lite = root.classList.contains('lite');
  bits = k === 'none' ? [] : Array.from({ length: Math.min(44, innerWidth / 26) / (lite ? 2 : 1) | 0 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: .8 + Math.random() * 2.2, p: Math.random() * 7, vx: 0, vy: 0 }));
  layers = [...document.querySelectorAll('#backdrop .layer')].map(el => [el, el.matches('.l3') ? 56 : el.matches('.l2') ? 30 : el.matches('.l1') ? 14 : 0]).filter(l => l[1]);
  run();
}
function sprite(k, color) {                                   // one speck, drawn once and then stamped
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 48; g.fillStyle = color;
  if (k === 'fireflies') { g.globalAlpha = .16; g.beginPath(); g.arc(24, 24, 23, 0, 7); g.fill(); g.globalAlpha = 1; g.beginPath(); g.arc(24, 24, 4.5, 0, 7); g.fill(); }
  else if (k === 'petals') { g.beginPath(); g.ellipse(24, 24, 23, 11, 0, 0, 7); g.fill(); } else { g.beginPath(); g.arc(24, 24, 23, 0, 7); g.fill(); }
  return c;
}
function drawAir(t, dt) {
  A.setTransform(zoom, 0, 0, zoom, 0, 0); A.clearRect(0, 0, innerWidth, innerHeight); if (!bits.length) return;
  const [wx, wy, sway] = WIND[kind] || WIND.motes, big = { fireflies: 12, petals: 6 }[kind] || 2;
  for (const b of bits) {
    const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy) || 1;
    if (d < 130) { const pull = kind === 'fireflies' ? -.012 : .05; b.vx += dx / d * pull * (130 - d) / 30; b.vy += dy / d * pull * (130 - d) / 30; }   // fireflies come closer, the rest get out of the way
    if (kind === 'fireflies') { b.vx += Math.sin(t / 900 + b.p * 3) * .024; b.vy += Math.cos(t / 1100 + b.p * 2) * .024; }
    b.vx *= .93; b.vy *= .93;
    b.x += (wx * b.r + b.vx + Math.sin(t / 1400 + b.p) * sway / 50) * dt; b.y += (wy * b.r + b.vy) * dt;
    if (b.x < -20) b.x = innerWidth + 10; if (b.x > innerWidth + 20) b.x = -10; if (b.y < -20) b.y = innerHeight + 10; if (b.y > innerHeight + 20) b.y = -10;
    A.globalAlpha = (.25 + .6 * Math.abs(Math.sin(t / 1300 + b.p))) * (kind === 'petals' ? .8 : 1);
    const s = b.r * big;
    if (kind === 'petals') { const a = t / 1900 + b.p, c = Math.cos(a) * zoom, n = Math.sin(a) * zoom; A.setTransform(c, n, -n, c, b.x * zoom, b.y * zoom); A.drawImage(dot, -s / 2, -s / 2, s, s); A.setTransform(zoom, 0, 0, zoom, 0, 0); }
    else A.drawImage(dot, b.x - s / 2, b.y - s / 2, s, s);
  }
}
function drift() {                                            // near hills follow the pointer more than far ones
  const tx = mouse.x === -999 ? 0 : mouse.x / innerWidth - .5, ty = mouse.y === -999 ? 0 : mouse.y / innerHeight - .5;
  if (Math.abs(tx - px) + Math.abs(ty - py) < .002) return false;
  px += (tx - px) * .09; py += (ty - py) * .09;
  for (const [el, d] of layers) el.style.transform = `translate3d(${(-px * d).toFixed(1)}px, ${(-py * d * .25).toFixed(1)}px, 0)`;
  return true;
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
      h.v = (Math.max(-46, Math.min(46, (sx - e.clientX) * .28)) - h.a) * .4; h.a += h.v; run();
    });
    const end = () => { sx = null; h.held = false; };
    h.el.addEventListener('pointerup', end); h.el.addEventListener('pointercancel', end);
    h.el.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  });
  run();
}
function swing(dt) {
  let moving = false;
  for (const h of hung) {
    if (!h.held) {
      if (mouse.moved && Math.abs(mouse.vx) > 1) {
        const r = h.near || (h.near = h.el.getBoundingClientRect());
        if (mouse.x > r.left - 14 && mouse.x < r.right + 14 && mouse.y > r.top && mouse.y < r.bottom) h.v -= Math.max(-1.1, Math.min(1.1, mouse.vx * .03));
      }
      if (Math.abs(h.v) < .02 && Math.abs(h.a) < .1) { if (h.a) { h.a = h.v = 0; h.el.style.rotate = ''; } continue; }      // hanging still: the gentle sway is done in style.css
      h.v -= h.a * .018 * dt; h.v *= .965; h.a += h.v * dt; if (Math.abs(h.a) > 32) { h.a = Math.sign(h.a) * 32; h.v *= -.3; }
    }
    moving = true; h.el.style.rotate = `${h.a.toFixed(2)}deg`;
  }
  return moving;
}
const forget = () => hung.forEach(h => { h.near = null; });
addEventListener('scroll', forget, { passive: true }); addEventListener('resize', forget);

function frame(t) {
  const gap = t - before, dt = Math.min(3, gap / 16.7 || 1); before = t; odd = !odd;
  // A computer that can't keep up gets the lighter version.
  slow = gap > 30 && gap < 200 ? slow + 1 : Math.max(0, slow - .5);
  if (slow > 45 && !root.classList.contains('lite')) { root.classList.add('lite'); bits.length = bits.length / 2 | 0; }
  if (odd) drawAir(t, dt * 2);
  if (sparks.length) { fx.hidden = false; drawFx(dt); } else if (!fx.hidden) { X.clearRect(0, 0, fx.width, fx.height); fx.hidden = true; }
  const busy = [swing(dt), !root.classList.contains('lite') && drift()].some(Boolean); mouse.moved = false;
  hung = hung.filter(h => h.el.isConnected);
  if (still()) { running = false; fx.hidden = true; hung.forEach(h => { h.a = 0; h.el.style.rotate = ''; }); return; }
  if (!document.hidden && (bits.length || sparks.length || busy)) requestAnimationFrame(frame); else running = false;
}
function run() { if (running) return; running = true; before = performance.now(); requestAnimationFrame(frame); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) run(); });

/* ---------- cards that lean towards the pointer ---------- */

export function tilt(els) {
  els.forEach(el => {
    let box, next;
    el.addEventListener('pointerenter', () => { box = el.getBoundingClientRect(); });
    el.addEventListener('pointermove', e => {
      if (still() || e.pointerType === 'touch' || !box) return;
      const x = (e.clientX - box.left) / box.width, y = (e.clientY - box.top) / box.height; cancelAnimationFrame(next);
      next = requestAnimationFrame(() => { el.style.transform = `rotateX(${(.5 - y) * 11}deg) rotateY(${(x - .5) * 13}deg)`; });
    });
    el.addEventListener('pointerleave', () => { cancelAnimationFrame(next); el.style.transform = ''; });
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
