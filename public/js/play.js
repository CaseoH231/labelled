// The ways to answer a question. Each mode draws into `box` and calls pick(index).
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, still() ? 0 : ms));
export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// Lets you drag `el` onto one of `targets`. A plain tap still counts as a click.
function draggable(el, targets, drop) {
  let sx, sy, moved = false, over = null;
  const under = e => targets.find(t => {
    const r = t.getBoundingClientRect();
    return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
  }) || null;
  const mark = t => { if (over !== t) { over?.classList.remove('over'); over = t; over?.classList.add('over'); } };
  el.addEventListener('pointerdown', e => { if (e.button) return; sx = e.clientX; sy = e.clientY; moved = false; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (sx == null) return;
    const x = e.clientX - sx, y = e.clientY - sy;
    if (!moved && Math.hypot(x, y) < 7) return;
    moved = true; el.classList.add('held'); el.style.translate = `${x}px ${y}px`; mark(under(e));
  });
  const end = e => {
    if (sx == null) return;
    sx = null; el.classList.remove('held');
    const hit = moved && e.type === 'pointerup' ? over : null;
    mark(null);
    if (hit) drop(hit); else el.style.translate = '';
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  el.addEventListener('click', e => { if (moved) { e.stopImmediatePropagation(); e.preventDefault(); moved = false; } }, true);
}

const FIRE = `<svg viewBox="0 0 200 170" aria-hidden="true">
<g class="flame"><path d="M100 4c8 34 44 46 44 86a44 44 0 0 1-88 0c0-20 12-30 18-46 9 8 13 15 14 24 12-16 17-38 12-64z" fill="#ff8a3d"/><path d="M102 48c5 20 24 28 24 50a26 26 0 0 1-52 0c0-12 7-18 11-27 5 5 7 9 8 14 7-9 11-21 9-37z" fill="#ffd25e"/></g>
<path d="M44 112h112l-18 30H62z" fill="#c9713b"/><path d="M100 112h56l-18 30h-38z" fill="#a4552a"/><path d="M36 104h128v12H36z" fill="#e39a5c"/><path d="M84 142h32l10 24H74z" fill="#a4552a"/></svg>`;
const DOOR = `<span class="door" aria-hidden="true"><span class="leaf"><i></i></span></span>`;

const any = a => a[Math.floor(Math.random() * a.length)];
const HAT = `<svg viewBox="0 0 240 190" aria-hidden="true"><path d="M70 142C80 96 88 60 128 22c12-11 34-16 52-4-20 2-26 12-22 24 8 32 12 64 20 100z" fill="#8a5a2f"/><path d="M128 22c12-11 34-16 52-4-20 2-26 12-22 24 8 32 12 64 20 100h-46c6-44 4-84-4-120z" fill="#6f4522"/><path d="M68 124c34 12 76 12 108 0l4 20c-38 14-80 14-117 0z" fill="#f0a63c"/><path d="M14 158c30-26 182-26 212 0-34 30-178 30-212 0z" fill="#8a5a2f"/><path d="M14 158c34 16 178 16 212 0-34 30-178 30-212 0z" fill="#5d3919"/><path d="m98 70 18 4-4 20-18-4z" fill="#b57a45"/><path d="m96 68 4 6m14-3 4 6M92 90l4 5m12-1 4 5" stroke="#3a2417" stroke-width="2.5"/></svg>`;
const TREES = `<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="currentColor" d="M0 420V0h34l6 180 30-50 6 6-34 74 4 210zM118 420l8-300-26-60 9-4 22 44L134 0h22l-2 130 34-46 7 6-40 72 5 258zM636 420l6-250-44-62 8-5 37 42L640 0h26l2 96 24-40 8 5-31 66 7 293zM740 420l6-190-30-54 8-5 24 36L752 0h48v420z"/></svg>`;
const TRAIN = `<svg viewBox="0 0 420 130" aria-hidden="true"><path d="M8 52h200v46H8z" fill="#5b6069"/><path d="M8 86h200v12H8z" fill="#454a52"/><path d="M208 84h26v7h-26z" fill="#8b919b"/><path d="M234 30h74v68h-74z" fill="#b9822a"/><path d="M308 46h74c16 0 24 12 24 26v26h-98z" fill="#f2b84b"/><path d="M234 84h172v14H234z" fill="#8d611c"/><path d="M246 42h22v24h-22zm30 0h22v24h-22z" fill="#24262a"/><path d="M348 20h22v26h-22z" fill="#b9822a"/><path d="M228 22h86v10h-86z" fill="#f2b84b"/><g fill="#14161a" stroke="#8b919b" stroke-width="5"><circle cx="48" cy="104" r="14"/><circle cx="92" cy="104" r="14"/><circle cx="168" cy="104" r="14"/><circle cx="262" cy="104" r="14"/><circle cx="330" cy="104" r="14"/><circle cx="376" cy="104" r="14"/></g></svg>`;

const MODES = {
  // Drag a card into the fire.
  offer(box, opts, pick) {
    box.innerHTML = `<div class="fire">${FIRE}</div><div class="offers">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    const fire = box.querySelector('.fire');
    const burn = async b => {
      if (box.dataset.busy) return; box.dataset.busy = 1;
      const r = b.getBoundingClientRect(), f = fire.getBoundingClientRect(), old = (b.style.translate || '0px 0px').split(' ').map(parseFloat);
      b.style.translate = `${old[0] + f.left + f.width / 2 - r.left - r.width / 2}px ${(old[1] || 0) + f.top + f.height * .45 - r.top - r.height / 2}px`;
      b.classList.add('burn'); await wait(330); fire.classList.add('flare'); await wait(420);
      pick(+b.dataset.i);
    };
    box.querySelectorAll('.opt').forEach(b => { draggable(b, [fire], () => burn(b)); b.addEventListener('click', () => burn(b)); });
  },
  // Drop the stone in a bowl.
  bowls(box, opts, pick) {
    box.innerHTML = `<div class="tray"><span class="stone" aria-hidden="true"></span></div><div class="bowls">${opts.map((o, i) => `<button class="bowl" data-i="${i}"><i aria-hidden="true"></i><span>${esc(o)}</span></button>`).join('')}</div>`;
    const stone = box.querySelector('.stone'), bowls = [...box.querySelectorAll('.bowl')];
    const drop = async b => {
      if (box.dataset.busy) return; box.dataset.busy = 1;
      const s = stone.getBoundingClientRect(), t = b.querySelector('i').getBoundingClientRect(), old = (stone.style.translate || '0px 0px').split(' ').map(parseFloat);
      stone.style.translate = `${old[0] + t.left + t.width / 2 - s.left - s.width / 2}px ${(old[1] || 0) + t.top + t.height / 2 - s.top - s.height / 2}px`;
      stone.classList.add('fall'); await wait(300); b.classList.add('lit'); await wait(420);
      pick(+b.dataset.i);
    };
    draggable(stone, bowls, drop);
    bowls.forEach(b => b.addEventListener('click', () => drop(b)));
  },
  // Press and hold. Keyboard and screen reader users just press it.
  hold(box, opts, pick) {
    box.innerHTML = `<div class="holds">${opts.map((o, i) => `<button class="hold" data-i="${i}"><i aria-hidden="true"></i><span>${esc(o)}</span></button>`).join('')}</div><p class="tip" aria-live="polite"></p>`;
    const tip = box.querySelector('.tip');
    box.querySelectorAll('.hold').forEach(b => {
      let t;
      const go = async () => { if (box.dataset.busy) return; box.dataset.busy = 1; b.classList.add('full'); await wait(320); pick(+b.dataset.i); };
      const stop = () => { if (t) { clearTimeout(t); t = 0; b.classList.remove('filling'); if (!box.dataset.busy) tip.textContent = 'Keep holding until it fills up.'; } };
      b.addEventListener('pointerdown', e => { if (e.button || box.dataset.busy) return; b.classList.add('filling'); t = setTimeout(() => { t = 0; go(); }, 620); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, stop));
      b.addEventListener('contextmenu', e => e.preventDefault());
      b.addEventListener('click', e => { if (e.detail === 0) go(); });
    });
  },
  // Open a door.
  doors(box, opts, pick) {
    box.innerHTML = `<div class="doors">${opts.map((o, i) => `<button class="way" data-i="${i}">${DOOR}<span>${esc(o)}</span></button>`).join('')}</div>`;
    box.querySelectorAll('.way').forEach(b => b.addEventListener('click', async () => {
      if (box.dataset.busy) return; box.dataset.busy = 1;
      b.classList.add('open'); await wait(780); pick(+b.dataset.i);
    }));
  },
  // Cards dealt face down, then turned over.
  deal(box, opts, pick) {
    box.innerHTML = `<div class="deal">${opts.map((o, i) => `<button class="card" data-i="${i}" style="--n:${i}"><span class="back" aria-hidden="true"></span><span class="face">${esc(o)}</span></button>`).join('')}</div>`;
    box.querySelectorAll('.card').forEach(b => b.addEventListener('click', async () => {
      if (box.dataset.busy) return; box.dataset.busy = 1;
      b.classList.add('chosen'); b.parentElement.classList.add('done'); await wait(560); pick(+b.dataset.i);
    }));
  },
  // Slide the bead, or tap a stop.
  slide(box, opts, pick, was) {
    box.innerHTML = `<div class="slide"><div class="track" aria-hidden="true"><b class="bead"></b></div><div class="stops">${opts.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`;
    const bead = box.querySelector('.bead'), area = box.querySelector('.slide'), stops = [...box.querySelectorAll('.stops button')];
    let at = was ?? 2, drag = false;
    const show = i => { at = i; bead.style.left = `${10 + i * 20}%`; stops.forEach((s, n) => s.classList.toggle('on', n === i && (drag || box.dataset.busy || was != null))); };
    const go = async i => { if (box.dataset.busy) return; box.dataset.busy = 1; show(i); await wait(260); pick(i); };
    const near = e => { const r = area.getBoundingClientRect(); return Math.max(0, Math.min(4, Math.floor((e.clientX - r.left) / r.width * 5))); };
    show(at);
    const track = box.querySelector('.track');
    track.addEventListener('pointerdown', e => { if (box.dataset.busy) return; drag = true; track.setPointerCapture(e.pointerId); show(near(e)); });
    track.addEventListener('pointermove', e => { if (drag) show(near(e)); });
    track.addEventListener('pointerup', () => { if (drag) { drag = false; go(at); } });
    track.addEventListener('pointercancel', () => { drag = false; });
    stops.forEach((s, i) => s.addEventListener('click', () => go(i)));
  },
  // The hat leans towards whatever you're looking at, then mutters.
  hat(box, opts, pick) {
    box.innerHTML = `<div class="hatbox"><div class="hat">${HAT}</div><p class="mutter" aria-live="polite">${any(['Hmm...', 'Let me see...', 'Now then...', 'Right...'])}</p></div><div class="offers notes">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    const hat = box.querySelector('.hat'), say = box.querySelector('.mutter');
    box.querySelectorAll('.opt').forEach(b => {
      const lean = () => { const r = b.getBoundingClientRect(), h = hat.getBoundingClientRect(); hat.style.rotate = `${Math.max(-9, Math.min(9, (r.left + r.width / 2 - h.left - h.width / 2) / 22))}deg`; };
      b.addEventListener('pointerenter', lean); b.addEventListener('focus', lean);
      b.addEventListener('click', async () => {
        if (box.dataset.busy) return; box.dataset.busy = 1; b.classList.add('on'); hat.classList.add('thinks');
        say.textContent = any(['Interesting.', 'Oh, really?', 'I didn’t expect that.', 'Yes, I thought so.', 'Tricky, tricky.', 'That changes things.', 'Hm! Go on.', 'You’re sure? Yes, you’re sure.', 'I’ve heard that before.', 'Now that’s honest.']);
        await wait(950); pick(+b.dataset.i);
      });
    });
  },
  // Follow a light further into the trees.
  forest(box, opts, pick) {
    box.innerHTML = `<div class="woods"><div class="trees far">${TREES}</div><div class="trees near">${TREES}</div><div class="lights">${opts.map((o, i) => `<button class="light" data-i="${i}" style="--n:${i}"><i aria-hidden="true"></i><span>${esc(o)}</span></button>`).join('')}</div></div>`;
    box.querySelectorAll('.light').forEach(b => b.addEventListener('click', async () => {
      if (box.dataset.busy) return; box.dataset.busy = 1;
      b.classList.add('chosen'); box.querySelector('.woods').classList.add('walk'); await wait(900); pick(+b.dataset.i);
    }));
  },
  // Open a wand box. It nearly always misfires.
  boxes(box, opts, pick) {
    box.innerHTML = `<div class="shelf">${opts.map((o, i) => `<button class="wbox" data-i="${i}"><span class="case" aria-hidden="true"><b class="stick"></b><b class="bang"></b><b class="lid"></b></span><span>${esc(o)}</span></button>`).join('')}</div><p class="tip" aria-live="polite"></p>`;
    box.querySelectorAll('.wbox').forEach(b => b.addEventListener('click', async () => {
      if (box.dataset.busy) return; box.dataset.busy = 1; b.classList.add('open');
      await wait(420); box.querySelector('.tip').textContent = any(['Hmm, no. Not that one.', 'Mind the vase!', 'Ooh, close.', 'Put that down, quickly.', 'That was my good lamp.', 'Interesting. Try another.', 'No, but it liked you.', 'We’ll sweep that up later.']);
      await wait(760); pick(+b.dataset.i);
    }));
  },
  // Load a crate and the train pulls out.
  train(box, opts, pick) {
    box.innerHTML = `<div class="track-view"><div class="train">${TRAIN}<span class="load"></span></div></div><div class="offers crates">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    const yard = box.querySelector('.track-view'), train = box.querySelector('.train'), load = box.querySelector('.load');
    const put = async b => {
      if (box.dataset.busy) return; box.dataset.busy = 1;
      const r = b.getBoundingClientRect(), t = load.getBoundingClientRect(), old = (b.style.translate || '0px 0px').split(' ').map(parseFloat);
      b.style.translate = `${old[0] + t.left + t.width / 2 - r.left - r.width / 2}px ${(old[1] || 0) + t.top + t.height / 2 - r.top - r.height / 2}px`;
      b.classList.add('loaded'); await wait(340); train.classList.add('full'); b.style.visibility = 'hidden'; await wait(160); train.classList.add('leaves'); await wait(720);
      pick(+b.dataset.i);
    };
    box.querySelectorAll('.opt').forEach(b => { draggable(b, [yard], () => put(b)); b.addEventListener('click', () => put(b)); });
  },
  // Tug of war. opts is [left, right]; picks 0 to 4, where 2 is the middle.
  tug(box, opts, pick, was) {
    MODES.slide(box, ['All the way', 'A bit', 'Even', 'A bit', 'All the way'], pick, was);
    box.querySelectorAll('.stops button').forEach((b, i) => b.setAttribute('aria-label', i === 2 ? 'Even' : `${b.textContent} towards: ${opts[i < 2 ? 0 : 1]}`));
    box.querySelector('.slide').insertAdjacentHTML('afterbegin', `<div class="sides">${opts.map(o => `<p>${esc(o)}</p>`).join('')}</div>`);
  },
  // Plain list, used for tie-breakers.
  list(box, opts, pick) {
    box.innerHTML = `<div class="list">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    box.querySelectorAll('.opt').forEach(b => b.addEventListener('click', async () => {
      if (box.dataset.busy) return; box.dataset.busy = 1; b.classList.add('on'); await wait(220); pick(+b.dataset.i);
    }));
  }
};
export const ask = (mode, box, opts, pick, was) => { delete box.dataset.busy; MODES[mode](box, opts, pick, was); };

// Slow drifting specks behind a quiz.
let frame;
export function dust(canvas, kind, color) {
  cancelAnimationFrame(frame);
  const g = canvas.getContext('2d');
  const size = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  size(); canvas.hidden = kind === 'none';
  if (kind === 'none') return;
  const rise = { embers: -.55, motes: -.1, petals: .35 }[kind];
  const bits = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.4, p: Math.random() * 7 }));
  const draw = t => {
    if (canvas.width !== innerWidth || canvas.height !== innerHeight) size();
    g.clearRect(0, 0, canvas.width, canvas.height); g.fillStyle = color;
    for (const b of bits) {
      const y = (((b.y + t * rise * b.r / 26000) % 1) + 1) % 1, x = b.x + Math.sin(t / 2600 + b.p) * .02;
      g.globalAlpha = .25 + .35 * Math.abs(Math.sin(t / 1500 + b.p));
      g.beginPath();
      if (kind === 'petals') g.ellipse(x * canvas.width, y * canvas.height, b.r * 3, b.r * 1.4, t / 2400 + b.p, 0, 7);
      else g.arc(x * canvas.width, y * canvas.height, b.r, 0, 7);
      g.fill();
    }
    if (!still()) frame = requestAnimationFrame(draw);
  };
  draw(1000);
}
