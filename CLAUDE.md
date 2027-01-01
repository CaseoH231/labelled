# Notes for Claude

Labelled is a quiz and label-collecting site for the owner and their friends. See README.md for files and setup.

- Plain ES modules, no build step, no framework. Hosted on Cloudflare from `public/`. Firebase Auth (email and password only) and Firestore Lite.
- Each quiz has its own theme, font and way of answering. Keep it as interactive as possible, and keep every mode usable by tap and keyboard.
- Write original questions. Don't copy official quizzes, logos, crests or character art.
- Pick quizzes must be fair: every question splits all results evenly between its answers. Ties are settled by a final question, and nobody level with the cut-off is left out.
- Never store or log passwords. Escape anything a person typed with `esc()`.
- After a big update, summarise what changed and end with the total lines of code.

## Plan
1. Done: site, accounts, profile, and six quizzes (godly parent, Enneagram, alignment, class, nation, faction).
2. Next: Hogwarts house, Patronus, wand, Hunger Games district and MBTI quizzes (listed in `SOON` in quizzes.js).
3. Then: friends, with shareable profiles and comparing labels. This needs new Firestore rules.
