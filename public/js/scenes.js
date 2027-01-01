// Backdrops. Each one is a few flat layers, coloured from the page's own theme in style.css.
const pine = (x, y, h) => { const w = h * .46; return `M${x} ${y - h}l${w * .3} ${h * .42}h${-w * .12}l${w * .32} ${h * .58}h${-w}l${w * .32} ${-h * .58}h${-w * .12}z`; };
function dice(n) { return () => { n = (n * 16807) % 2147483647; return n / 2147483647; }; }
const row = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const L = (n, d, extra = '') => `<g class="l l${n}"><path d="${d}"/>${extra}</g>`;
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const HILLS = ['M0 210C180 120 330 170 520 190S900 90 1120 150 1360 190 1440 150V420H0z', 'M0 290C220 210 420 290 640 270S1040 190 1440 280V420H0z', 'M0 360C260 300 520 380 800 350S1240 310 1440 350V420H0z'];

const SCENES = {
  home() {
    const r = dice(77);
    return L(1, HILLS[0]) + L(2, HILLS[1] + row(16, i => pine(30 + i * 94 + r() * 40, 300 - Math.sin(i * .6) * 26, 60 + r() * 50))) + L(3, HILLS[2] + row(11, i => pine(i * 148 + r() * 70, 376, 96 + r() * 80)));
  },
  house() {                                                   // a castle on a hill, with the lights on
    const t = (x, y, w) => rect(x, y, w, 420 - y) + `M${x - 7} ${y}l${w / 2 + 7} ${-w * 1.5}l${w / 2 + 7} ${w * 1.5}z`, r = dice(9);
    return L(1, HILLS[0]) + L(2, t(500, 150, 46) + t(590, 96, 58) + t(700, 170, 40) + t(780, 120, 50) + t(880, 190, 44) + rect(500, 220, 424, 200), `<path class="lit" d="${row(26, () => rect(508 + Math.floor(r() * 34) * 12, 236 + Math.floor(r() * 5) * 26, 5, 10))}${rect(612, 130, 7, 14)}${rect(798, 152, 7, 14)}"/>`) + L(3, HILLS[2] + row(12, i => pine(i * 130 + 20, 380, 90 + (i % 3) * 30)));
  },
  cabin() {                                                   // cabins in a clearing
    const c = (x, y, s) => `M${x} ${y}v${-50 * s}l${50 * s} ${-40 * s}l${50 * s} ${40 * s}v${50 * s}z`, r = dice(21);
    return L(1, HILLS[0] + row(20, i => pine(i * 76, 214 - Math.sin(i * .5) * 30, 50 + r() * 30))) + L(2, HILLS[1] + c(180, 290, 1) + c(390, 300, .9) + c(930, 270, 1) + c(1150, 278, 1.1), `<path class="lit" d="${rect(222, 262, 16, 18)}${rect(426, 272, 14, 16)}${rect(972, 240, 16, 18)}${rect(1196, 246, 16, 18)}"/>`) + L(3, HILLS[2] + row(9, i => pine(i * 185 + r() * 60, 380, 130 + r() * 70)));
  },
  enneagram: () => `<g class="l spin">${[400, 320, 240, 160].map((R, i) => `<circle cx="720" cy="420" r="${R}" fill="none" stroke="var(--s${i % 2 + 1})" stroke-width="${i % 2 ? 3 : 26}" stroke-dasharray="${i % 2 ? '6 16' : `${R * .6} ${R * .098}`}"/>`).join('')}</g>`,
  alignment: () => `<g class="l"><circle class="lit soft" cx="250" cy="170" r="84"/><path fill="var(--s1)" d="M1230 70a92 92 0 1 0 60 150 74 74 0 1 1-60-150z"/></g>` + L(1, 'M0 300L130 190l90 80 140-150 130 150 90-60 140 110 130-150 150 150 100-90 140 130 100-110V420H0z') + L(3, HILLS[2]),
  class() {                                                   // dungeon arches and torches
    const a = x => `M${x} 420V210a90 90 0 0 1 180 0V420h60V60H${x - 60}V420z`;
    return `<g class="l l2"><path fill-rule="evenodd" d="M0 60h1440v360H0z${[90, 390, 690, 990, 1290].map(x => `M${x} 420V220a82 82 0 0 1 164 0V420z`).join('')}"/></g><g class="l flicker">${[40, 340, 640, 940, 1240].map(x => `<path fill="var(--s3)" d="${rect(x - 5, 240, 10, 60)}"/><path class="lit" d="M${x} 196c10 18 16 24 16 34a16 16 0 0 1-32 0c0-10 8-14 16-34z"/>`).join('')}</g>` + L(3, 'M0 392h1440v28H0z');
  },
  nation: () => `<g class="l"><circle class="lit soft" cx="1080" cy="150" r="74"/></g>` + L(1, 'M0 300L220 120l120 110 170-170 230 210 150-110 240 150 150-90 160 80V420H0z') + L(2, `M0 320${row(10, () => 'q72-42 144 0')}V420H0z`) + L(3, `M-72 372${row(11, () => 'q72-42 144 0')}V420H-72z`),
  faction() {                                                 // a broken city
    const r = dice(5), b = (n, w, lo, hi) => row(n, i => { const h = lo + r() * (hi - lo), x = i * w; return `M${x} 420V${420 - h}l${w * .5} ${-r() * 26}V${420 - h - 8}h${w * .42}V420z`; });
    return L(1, b(22, 66, 140, 330)) + L(2, b(16, 92, 90, 220), `<g fill="none" stroke="var(--s2)" stroke-width="9"><circle cx="1130" cy="250" r="120"/><path d="M1130 130v240M1010 250h240M1045 165l170 170M1215 165l-170 170"/></g>`) + L(3, b(12, 124, 30, 90));
  },
  patronus() {
    const r = dice(31), t = (n, w, sway) => row(n, i => { const x = i * (1440 / n) + r() * 40, k = w * (.7 + r() * .6); return `M${x} 420L${x + k * .2} 0h${k * .6}L${x + k} 420z` + `M${x + k * .5} ${120 + r() * 120}l${sway * (r() > .5 ? 1 : -1)} ${-70 - r() * 40}l9 5l${-sway * .4} 90z`; });
    return L(1, t(22, 24, 50)) + L(2, t(13, 44, 70)) + L(3, t(7, 76, 90) + HILLS[2]);
  },
  wand() {                                                    // shelves and shelves of boxes
    const r = dice(13), shelf = y => { let x = 0, d = ''; while (x < 1440) { const w = 16 + r() * 22, h = 46 + r() * 34, lean = r() > .86 ? 10 : 0; d += `M${x + lean} ${y - h}h${w}L${x + w} ${y}H${x}z`; x += w + 4 + (r() > .9 ? 30 : 0); } return d; };
    return [130, 240, 350].map((y, i) => L(i % 2 + 1, shelf(y)) + L(3, rect(0, y, 1440, 11))).join('');
  },
  district() {                                                // chimneys, pylons, wheat
    const ch = (x, h) => `M${x} 420l6 ${-h}h24l6 ${h}z`, py = x => `<path fill="none" stroke="var(--s2)" stroke-width="5" d="M${x - 34} 400L${x} 170l34 230M${x - 50} 210h100M${x - 42} 250h84M${x - 26} 340l44-60M${x + 26} 340l-44-60"/>`;
    return L(1, HILLS[0] + ch(180, 300) + ch(240, 250) + ch(310, 330) + rect(160, 300, 240, 120)) + `<g class="l smoke" fill="var(--s1)">${[[198, 110], [258, 160], [328, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17"/><circle cx="${x + 24}" cy="${y - 26}" r="24"/><circle cx="${x + 62}" cy="${y - 50}" r="32"/>`).join('')}</g><g class="l">${[700, 980, 1260].map(py).join('')}<path fill="none" stroke="var(--s2)" stroke-width="3" d="M650 210q190 60 280 0t280 0 280 20"/></g>` + L(3, `M0 380${row(96, i => `l7 ${-30 - (i * 7 % 13)}l8 ${30 + (i * 7 % 13)}`)}V420H0z`);
  },
  mbti: () => `<g class="l bob" font-family="Chakra Petch,sans-serif" font-weight="600">${[...'EISNTFJP'].map((c, i) => `<text x="${40 + i * 178}" y="${i % 2 ? 400 : 260}" font-size="${170 + (i % 3) * 50}" fill="var(--s${i % 2 + 1})">${c}</text>`).join('')}</g>`
};
// Behind a page, every layer is its own picture, so moving one never means redrawing the rest.
export const backdrop = id => (SCENES[id] || SCENES.home)().split(/(?=<g class="l)/).map(g => { const c = g.match(/^<g class="l ?([^"]*)/)[1]; return `<svg class="scene layer ${c}" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${g}</svg>`; }).join('');
export const scene = id => `<svg class="scene" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${(SCENES[id] || SCENES.home)()}</svg>`;
