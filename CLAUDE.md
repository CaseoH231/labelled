# Notes for Claude

Labelled is a quiz and label-collecting site for the owner and their friends. See README.md for files and setup.

- Plain ES modules, no build step, no framework. Hosted on Cloudflare from `public/`. Firebase Auth (email and password only) and Firestore Lite.
- Each quiz has its own theme, font and way of answering. Keep it as interactive as possible, and keep every mode usable by tap and keyboard.
- Base quizzes on real sources and credit them in `src` (shown on the quiz page). MBTI uses the open-licensed OEJTS items word for word; keep its credit and licence.
- No answer should sound nicer, or more like a villain, than the others. That is what pushed people into Hufflepuff.
- When questions change, raise the quiz's `v` so half-finished runs are thrown away.
- Write original questions. Don't copy official quizzes, logos, crests or character art.
- Pick quizzes must be fair: every question splits all results evenly between its answers. Close results go to tie-breakers in ties.js until someone is 3 points ahead, and nobody level with the top is ever dropped. House can end in Hatstall and faction in Divergent.
- Run anything a person types through `tidy()` (capital first letter, 3/4 becomes ¾).
- Wands and Patronuses are drawn by draw.js. To teach it an animal, add a word or shape in animals.js.
- Never store or log passwords. Escape anything a person typed with `esc()`.
- After a big update, summarise what changed and end with the total lines of code.

- Give classes their own names. `.over` once meant two things and broke dragging.
- Run `node release.mjs` before every push that changes `public/`. It stops browsers mixing old and new files. Commit JS changes first, then run it and commit again.

## Look and effects
- `scenes.js` draws the backdrops and `life.js` runs every effect (specks, sparks, swinging tags, tilting cards, page changes, sounds). Check `still()` before adding motion, so calm mode and reduced motion keep working.
- Colour looks are at the top of style.css and in `LOOKS` in life.js. Sounds are off until someone turns them on.
- Keep it smooth. Only move things with `transform`, `rotate` or `opacity`, and only whole layers. Never set a CSS variable on `html` or `body` while the pointer moves: it makes the browser restyle the whole page.

## Plan
1. Done: site, accounts, profile, sixteen quizzes, tie-breakers, drawings, the night forest look, quiz filters.
2. Next: more features, and more quizzes when the owner wants them.
3. Last: friends, with shareable profiles and comparing labels. This needs new Firestore rules.
