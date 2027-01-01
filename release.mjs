// Run "node release.mjs" before pushing an update. It gives every file a new version number,
// so nobody's browser can use an old or broken saved copy. It also points the backup copy at the latest commit.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
const page = 'public/index.html', v = Date.now().toString(36), hash = execSync('git log -1 --format=%H -- public/js public/css').toString().trim();
const map = Object.fromEntries(readdirSync('public/js').sort().map(f => [`./js/${f}`, `./js/${f}?v=${v}`]));
let s = readFileSync(page, 'utf8');
s = s.replace(/<script type="importmap">.*?<\/script>/s, `<script type="importmap">${JSON.stringify({ imports: map })}</script>`)
  .replace(/(css\/style\.css|js\/app\.js)\?v=\w+/g, `$1?v=${v}`).replace(/labelled@\w+/g, `labelled@${hash}`);
writeFileSync(page, s);
console.log('Version', v, 'backup', hash.slice(0, 7));
