# Notes for Claude

Labelled is a quiz and label-collecting site for the owner and their friends. See README.md for files and setup.

- Plain ES modules, no build step, no framework. Hosted on Cloudflare from `public/`. Firebase Auth (email and password only) and Firestore Lite.
- Each quiz has its own theme, font and way of answering. Keep it as interactive as possible, and keep every mode usable by tap and keyboard.
- Write original questions. Don't copy official quizzes, logos, crests or character art.
- Pick quizzes must be fair: every question splits all results evenly between its answers. Close results go to tie-breakers in ties.js until someone is 3 points ahead, and nobody level with the top is ever dropped. House can end in Hatstall and faction in Divergent.
- Run anything a person types through `tidy()` (capital first letter, 3/4 becomes ¾).
- Wands and Patronuses are drawn by draw.js. To teach it an animal, add a word or shape in animals.js.
- Never store or log passwords. Escape anything a person typed with `esc()`.
- After a big update, summarise what changed and end with the total lines of code.

- Run `node release.mjs` before every push that changes `public/`. It stops browsers mixing old and new files. Commit JS changes first, then run it and commit again.

## Plan
1. Done: site, accounts, profile, all eleven quizzes, tie-breakers, wand and Patronus drawings.
2. Next: friends, with shareable profiles and comparing labels. This needs new Firestore rules.
