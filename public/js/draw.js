// Draws a wand or a Patronus from its description. The same words always give the same picture.
import { ANIMALS } from './animals.js';

// A repeatable "random" number maker, so your wand keeps its own handle.
function dice(text) {
  let h = 2166136261;
  for (const c of text.toLowerCase()) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}

/* ---------- wands ---------- */

const WOODS = { acacia: '#b98a4e', alder: '#b5713f', apple: '#a8603c', ash: '#cdb488', aspen: '#dccba4', beech: '#c99a66', birch: '#dcc79c', blackthorn: '#3b2a25', cedar: '#a1502c', cherry: '#84352a', chestnut: '#8a5430', cypress: '#b58b52', dogwood: '#b07b55', ebony: '#2d2523', elder: '#8e7a5c', elm: '#8c6239', fir: '#b3844f', hawthorn: '#946239', hazel: '#a06f38', holly: '#dccfae', hornbeam: '#bfa274', larch: '#a9673a', laurel: '#9a7b45', mahogany: '#6b2c22', maple: '#cf9f63', oak: '#9a6a35', pear: '#b67d58', pine: '#cfa566', poplar: '#d3c194', redwood: '#8f3f2a', reed: '#bfa65a', rosewood: '#6d2f2c', rowan: '#b98f5a', spruce: '#c2a06b', sycamore: '#c8ab80', vine: '#7c6137', walnut: '#5b3c26', willow: '#a88c5a', yew: '#a84f2a' };
const CORES = [[/phoenix/i, '#ff7a2b', '#ffd25e'], [/unicorn/i, '#b9c9e8', '#ffffff'], [/dragon/i, '#d3222a', '#ff9a5a'], [/veela/i, '#f08fc0', '#ffe0f0'], [/thestral/i, '#5b5f7a', '#c8cbe0'], [/thunderbird|wampus|kelpie|basilisk|serpent/i, '#2f9e8f', '#a8f0e0']];
const shade = (hex, f) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * f))).toString(16).padStart(2, '0')).join('');

function inchesIn(text) {
  const frac = { '¼': .25, '½': .5, '¾': .75, '⅓': .33, '⅔': .67, '⅛': .125, '⅜': .375, '⅝': .625, '⅞': .875 };
  const m = text.match(/(\d{1,2})(?:\.(\d+))?\s*([¼½¾⅓⅔⅛⅜⅝⅞])?/);
  const n = m ? +m[1] + (m[2] ? +`.${m[2]}` : 0) + (frac[m[3]] || 0) : 11;
  return Math.max(7, Math.min(16, n));
}
function bendIn(text) {
  if (/unbend|unyield|rigid|hard|brittle|inflexible/i.test(text)) return 0;
  if (/stiff|solid/i.test(text)) return 5;
  if (/very (flex|bend|supple)|whippy|swishy/i.test(text)) return 42;
  if (/suppl|flexible|bendy|pliant/i.test(text)) return 28;
  if (/spring|slight/i.test(text)) return 15;
  return 10;
}

export function wandArt(text) {
  const roll = dice(text), name = Object.keys(WOODS).find(w => new RegExp(`\\b${w}`, 'i').test(text));
  const wood = WOODS[name] || '#8f6238', dark = shade(wood, .62), light = shade(wood, 1.28), [, glow, spark] = CORES.find(c => c[0].test(text)) || [0, '#ffcf70', '#fff3c8'];
  const len = 118 + (inchesIn(text) - 7) * 16, x0 = 150 - len / 2, bend = bendIn(text), handle = len * .27;
  const y = t => 150 - Math.sin(t * Math.PI) * bend + bend * .5;                  // the curve of the wand
  const P = (t, d) => { const a = Math.atan2(y(t + .01) - y(t - .01), len * .02); return [x0 + t * len - Math.sin(a) * d, y(t) + Math.cos(a) * d].map(v => v.toFixed(1)).join(' '); };
  const shape = (from, to, w) => { const n = 24, up = [], down = []; for (let i = 0; i <= n; i++) { const t = from + (to - from) * i / n; up.push(P(t, -w(i / n))); down.unshift(P(t, w(i / n))); } return `M${up.join('L')}L${down.join('L')}Z`; };
  // The handle is turned on a lathe: a few bumps and rings, different for every wand.
  const waves = 1 + Math.floor(roll() * 4), deep = 1.2 + roll() * 2.4, twist = roll() > .5, h = handle / len;
  const grip = u => 8.4 + Math.cos(u * waves * Math.PI * 2) * deep * (1 - u * .4) - u * 1.5;
  const rings = [.02, .34 + roll() * .3, .97].map(u => { const t = u * h, w = grip(u) + 2.6; return `<path d="M${P(t, -w)}L${P(t + .018, -w)}L${P(t + .018, w)}L${P(t, w)}Z" fill="${twist ? '#c9a14a' : dark}"/>`; }).join('');
  const marks = Array.from({ length: twist ? 7 : 5 }, (_, i) => { const t = h * (.1 + i * (twist ? .12 : .17)); return `<path d="M${P(t, -6)}L${P(t + (twist ? .035 : .002), 6)}" stroke="${dark}" stroke-width="1.8"/>`; }).join('');
  const grain = Array.from({ length: 5 }, () => { const t = h + .06 + roll() * .55, d = (roll() - .5) * 4; return `<path d="M${P(t, d)}L${P(t + .08 + roll() * .1, d * .8)}" stroke="${dark}" stroke-width="1" opacity=".7"/>`; }).join('');
  const [tx, ty] = P(1, 0).split(' ').map(Number);
  const star = (x, y2, s, c) => `<path d="M${x} ${y2 - s}Q${x} ${y2} ${x + s} ${y2}Q${x} ${y2} ${x} ${y2 + s}Q${x} ${y2} ${x - s} ${y2}Q${x} ${y2} ${x} ${y2 - s}Z" fill="${c}"/>`;
  const sparks = Array.from({ length: 6 }, () => star(+(tx - 16 + roll() * 34).toFixed(1), +(ty - 24 + roll() * 48).toFixed(1), 2.5 + roll() * 5, roll() > .4 ? spark : glow)).join('');
  return `<svg class="art wand-art" viewBox="0 0 300 300" role="img" aria-label="A drawing of a ${name || 'wooden'} wand"><g transform="rotate(-34 150 150)">
    <rect x="6" y="104" width="288" height="92" rx="9" fill="#4a2a18"/><rect x="13" y="111" width="274" height="78" rx="5" fill="#f2e2c4"/><path d="M13 111h274v12H13z" fill="#d9c29a"/>
    <circle cx="${tx}" cy="${ty}" r="25" fill="${glow}" opacity=".28"/><circle cx="${tx}" cy="${ty}" r="13" fill="${glow}" opacity=".45"/>
    <g transform="translate(0 7)" opacity=".22"><path d="${shape(0, 1, u => u < h ? 8 : 5.2 - 3.4 * u)}" fill="#2a1608"/></g>
    <path d="${shape(h * .9, 1, u => 5.3 - 3.5 * u)}" fill="${wood}" stroke="${dark}" stroke-width="1"/><path d="${shape(h, .97, u => .7)}" fill="${light}" transform="translate(0 -1.6)" opacity=".8"/>${grain}
    <path d="${shape(0, h, grip)}" fill="${shade(wood, .86)}" stroke="${dark}" stroke-width="1"/>${marks}${rings}${sparks}</g></svg>`;
}

/* ---------- Patronuses ---------- */

const words = ANIMALS.flatMap(([names, d]) => names.split('|').map(n => [n, d])).sort((a, b) => b[0].length - a[0].length);
export function animalIn(text) {
  const hit = words.find(([n]) => new RegExp(`\\b${n}(s|es)?\\b`, 'i').test(text));
  return hit ? { name: hit[0], d: hit[1] } : null;
}

export const animalIcon = name => { const a = animalIn(name); return a ? `<svg viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="${a.d}"/></svg>` : ''; };

// Silver light for a Patronus, golden Dust for a dæmon.
export const daemonArt = text => patronusArt(text, { line: '#ffd58a', halo: '#ffb84d', top: '#fff6dd', mid: '#ffd98c', low: '#e2893a', back: '#16234a', word: 'gold' });
export function patronusArt(text, C = { line: '#cfeeff', halo: '#8fd6ff', top: '#fff', mid: '#d4f1ff', low: '#6fc3f0', back: '', word: 'silver' }) {
  const roll = dice(text), a = animalIn(text), id = `p${Math.floor(roll() * 1e9)}`;
  const wisp = i => { const s = i % 2 ? 1 : -1, x = 150 + s * (40 + roll() * 60), y = 232 + roll() * 26; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}c${(s * 30).toFixed(0)} ${(-20 - roll() * 20).toFixed(0)} ${(s * (40 + roll() * 20)).toFixed(0)} ${(-40 - roll() * 40).toFixed(0)} ${(s * (16 + roll() * 20)).toFixed(0)} ${(-80 - roll() * 50).toFixed(0)}" fill="none" stroke="${C.line}" stroke-linecap="round" stroke-width="${(2 + roll() * 5).toFixed(1)}" opacity="${(.14 + roll() * .22).toFixed(2)}"/>`; };
  const fleck = () => `<circle cx="${(24 + roll() * 252).toFixed(0)}" cy="${(20 + roll() * 250).toFixed(0)}" r="${(.8 + roll() * 2.3).toFixed(1)}" fill="#fff" opacity="${(.35 + roll() * .6).toFixed(2)}"/>`;
  const body = a
    ? `<g transform="translate(150 146) scale(.43) translate(-256 -256)"><path d="${a.d}" fill="none" stroke="${C.halo}" stroke-width="58" stroke-linejoin="round" opacity=".1"/><path d="${a.d}" fill="none" stroke="${C.halo}" stroke-width="28" stroke-linejoin="round" opacity=".2"/><path d="${a.d}" fill="url(#${id})" stroke="#fff" stroke-width="3" stroke-opacity=".7"/></g>`
    : `<g fill="none" stroke="#dff5ff" stroke-linecap="round"><path d="M96 200c-40-50 10-120 58-112 44 8 52 66 14 76-30 8-44-30-18-38" stroke-width="11" opacity=".75"/><path d="M196 214c40-34 30-104-14-128" stroke-width="6" opacity=".45"/><path d="M118 226c30 14 62 10 84-10" stroke-width="5" opacity=".4"/></g>`;
  return `<svg class="art patronus-art" viewBox="0 0 300 300" role="img" aria-label="A glowing ${a ? a.name : 'wisp of mist'} made of ${C.word} light"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.top}"/><stop offset=".55" stop-color="${C.mid}"/><stop offset="1" stop-color="${C.low}" stop-opacity=".55"/></linearGradient><radialGradient id="${id}g"><stop offset="0" stop-color="${C.halo}" stop-opacity=".42"/><stop offset="1" stop-color="${C.halo}" stop-opacity="0"/></radialGradient></defs>
    ${C.back ? `<circle cx="150" cy="150" r="146" fill="${C.back}"/>` : ''}<circle cx="150" cy="150" r="148" fill="url(#${id}g)"/>${Array.from({ length: 7 }, (_, i) => wisp(i)).join('')}${body}<path d="M52 256c50-18 146-18 196 0" stroke="#cfeeff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".25"/>${Array.from({ length: 22 }, fleck).join('')}</svg>`;
}

export const artFor = (id, l) => { const text = `${l.label} ${l.sub || ''}`; return id === 'wand' ? wandArt(text) : id === 'patronus' ? patronusArt(l.label) : id === 'daemon' ? daemonArt(l.label) : ''; };
