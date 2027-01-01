// Accounts and saving. Firebase looks after passwords: this site never sees or stores them.
import { firebaseConfig, demoProfile } from './config.js';

const KEY = 'labelled-me', SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
const blank = () => ({ name: '', labels: {} });
const local = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || demoProfile || blank(); } catch { return demoProfile || blank(); } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private window */ } },
  clear() { try { localStorage.removeItem(KEY); } catch { /* private window */ } }
};

export const online = !!firebaseConfig;      // false until config.js is filled in
export let user = null;                      // { uid, email } when logged in
export let me = local.get();                 // { name, labels }
let A, F, auth, db, changed = () => {}, joining = false;

const row = () => F.doc(db, 'users', user.uid);
async function save() {
  if (user) await F.setDoc(row(), { name: me.name, labels: me.labels });
  else local.set(me);
}

// Anything you did before logging in comes with you. If both have a label, the newer one wins.
async function load() {
  const snap = await F.getDoc(row()), cloud = snap.exists() ? snap.data() : blank(), guest = local.get();
  me = { name: cloud.name || guest.name || '', labels: { ...cloud.labels } };
  let moved = !snap.exists();
  for (const [id, l] of Object.entries(guest.labels)) {
    if (!me.labels[id] || me.labels[id].at < l.at) { me.labels[id] = l; moved = true; }
  }
  if (moved) await save();
  local.clear();
}

export async function start(onChange) {
  changed = onChange;
  if (!online) return;
  const [app, a, f] = await Promise.all(['app', 'auth', 'firestore-lite'].map(x => import(`${SDK}firebase-${x}.js`)));
  A = a; F = f;
  const fb = app.initializeApp(firebaseConfig);
  auth = A.getAuth(fb); db = F.getFirestore(fb);
  if (firebaseConfig.testAuth) A.connectAuthEmulator(auth, firebaseConfig.testAuth, { disableWarnings: true });
  await new Promise(done => A.onAuthStateChanged(auth, async u => {
    if (joining) return done();
    user = u && { uid: u.uid, email: u.email };
    try { if (user) await load(); else me = local.get(); } catch (e) { console.error(e); changed('Couldn’t load your labels. Check your connection and refresh.'); return done(); }
    changed(); done();
  }));
}

export async function signUp(name, email, password) {
  joining = true;
  try {
    const { user: u } = await A.createUserWithEmailAndPassword(auth, email, password);
    user = { uid: u.uid, email: u.email };
    me = local.get(); me.name = name;
    await save(); local.clear();
  } finally { joining = false; }
  changed();
}
export const logIn = (email, password) => A.signInWithEmailAndPassword(auth, email, password);
export const logOut = () => A.signOut(auth);
export const resetPassword = email => A.sendPasswordResetEmail(auth, email);

export async function deleteAccount(password) {
  const u = auth.currentUser;
  await A.reauthenticateWithCredential(u, A.EmailAuthProvider.credential(u.email, password));
  await F.deleteDoc(row());
  await A.deleteUser(u);
}

export async function setLabel(id, label) { me.labels[id] = { ...label, at: Date.now() }; await save(); }
export async function removeLabel(id) { delete me.labels[id]; await save(); }
export async function setName(name) { me.name = name; await save(); }

export function explain(e) {
  const say = {
    'auth/email-already-in-use': 'There’s already an account with that email. Try logging in.',
    'auth/invalid-credential': 'That email and password don’t match.',
    'auth/wrong-password': 'That password isn’t right.',
    'auth/invalid-email': 'That doesn’t look like an email address.',
    'auth/weak-password': 'Pick a longer password.',
    'auth/too-many-requests': 'Too many tries. Wait a few minutes, then try again.',
    'auth/network-request-failed': 'No connection. Check your internet and try again.'
  };
  return say[e?.code] || 'Something went wrong. Please try again.';
}
