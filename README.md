# Labelled

Take quizzes, collect labels, keep them on a profile. Plain HTML, CSS and JavaScript, with no build step.
Open the `public` folder with Live Server to run it.

## Switching on accounts (Firebase, free Spark plan)

Button names in Firebase may have moved a little since this was written.

1. Go to console.firebase.google.com and create a project. You can turn Google Analytics off.
2. **Authentication** > Get started > Sign-in method > **Email/Password** > Enable.
3. **Firestore Database** > Create database > choose Sydney (`australia-southeast1`) > start in **production mode**.
4. In Firestore's **Rules** tab, replace everything with the contents of `firestore.rules` and press Publish.
   Don't skip this: the rules are what stop people from seeing each other's data.
5. **Project settings** > Your apps > Web (`</>`) > give it a name. Copy the `firebaseConfig = { ... }` part.
6. Paste it into `public/js/config.js` in place of `null`. These values are not secret, so they can go on GitHub.

## Putting it online (Cloudflare)

Push to GitHub, then in Cloudflare choose Workers & Pages > Create > import the repository.
Leave the build command empty. `wrangler.jsonc` tells it to serve the `public` folder.

## Files

- `public/js/quizzes.js`: every question, result, colour and font
- `public/js/engine.js`: scoring
- `public/js/play.js`: the ways to answer (fire, doors, cards, bowls, hold, slider)
- `public/js/store.js`: accounts and saving
- `public/js/app.js`: the pages
- `public/js/config.js`: your Firebase settings
- `public/css/style.css`: how it looks
- `firestore.rules`: who can read and change what
