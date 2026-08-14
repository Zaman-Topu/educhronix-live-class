/* ==========================================================================
   EDUCHRONIX LMS — FIREBASE CONFIGURATION & REAL AUTHENTICATION MODULE
   Connected to Firebase Project: login-e127c
   CROSS-DEVICE SEAMLESS PROFILE SYNC FOR PC, MOBILE & TABLET
   ========================================================================== */

// 1. LIVE FIREBASE CONFIGURATION
const firebaseConfig = {
  apiKey: "AIzaSyDi_6blFFwSvAb2IWYT9jjyPYYygEscLkk",
  authDomain: "login-e127c.firebaseapp.com",
  projectId: "login-e127c",
  storageBucket: "login-e127c.firebasestorage.app",
  messagingSenderId: "732206690103",
  appId: "1:732206690103:web:ddc9ef9e7f2f022048f4b2"
};

// Initialize Firebase
let firebaseAuth = null;
let firestoreDb = null;

if (typeof firebase !== 'undefined') {
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    firebaseAuth = firebase.auth();
    firestoreDb = firebase.firestore();

    // Set persistence to LOCAL (survives browser close across sessions)
    firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});

    // Auto-sync session when Firebase detects auth state on ANY device (PC/Mobile)
    firebaseAuth.onAuthStateChanged(async (fUser) => {
      if (fUser) {
        try {
          const docRef = firestoreDb.collection('cadets').doc(fUser.uid);
          const doc = await docRef.get();
          
          let name = fUser.displayName || 'Cadet Student';
          let username = fUser.email ? fUser.email.split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, '') : 'cadet';
          let school = 'Cadet Academy';
          let photoURL = fUser.photoURL || '';
          let provider = fUser.providerData && fUser.providerData[0] ? fUser.providerData[0].providerId : 'google';

          if (doc.exists) {
            const data = doc.data();
            if (data.name) name = data.name;
            if (data.username) username = data.username;
            if (data.school) school = data.school;
            if (data.photoURL) photoURL = data.photoURL;
          } else {
            // Auto-create cadet profile in Firestore on cloud if missing
            await docRef.set({
              name,
              username,
              school,
              email: fUser.email || '',
              photoURL,
              provider,
              createdAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
          }

          const userPayload = {
            uid: fUser.uid,
            name,
            username,
            school,
            email: fUser.email || '',
            photoURL,
            provider,
            isLoggedIn: true,
            profileComplete: true
          };
          setStoredUser(userPayload);
        } catch (e) {
          console.warn('Firestore sync notice:', e.message);
        }
      }
    });
  } catch (e) {
    console.warn("Firebase initialization notice:", e);
  }
}

// ── Local Storage Helpers ──
function getStoredUser() {
  const data = localStorage.getItem('educhronix_user');
  if (!data) return null;
  try { return JSON.parse(data); } catch (e) { return null; }
}

function setStoredUser(userData) {
  localStorage.setItem('educhronix_user', JSON.stringify(userData));
}

function removeStoredUser() {
  localStorage.removeItem('educhronix_user');
}

// ── Save / Update Cadet Profile in Firestore ──
async function saveCadetProfile(uid, profileData) {
  if (!firestoreDb) return;
  try {
    await firestoreDb.collection('cadets').doc(uid).set(profileData, { merge: true });
  } catch (e) {
    console.warn('Firestore save notice:', e.message);
  }
}

// ── 2. REAL EMAIL/PASSWORD SIGN UP ──
async function registerCadet({ name, username, school, email, password }) {
  if (!firebaseAuth) return { success: false, error: 'Firebase not loaded. Please refresh.' };

  const cleanEmail = (email || `${username}@educhronix.edu`).trim().toLowerCase();
  const cleanPass = password || '';

  if (cleanPass.length < 6) return { success: false, error: 'Password must be at least 6 characters.' };

  try {
    const cred = await firebaseAuth.createUserWithEmailAndPassword(cleanEmail, cleanPass);
    const uid = cred.user.uid;

    const profileData = {
      name: name || 'Cadet Student',
      username: (username || '').toLowerCase().replace(/\s+/g, '_'),
      school: school || 'Cadet Academy',
      email: cleanEmail,
      provider: 'email',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    await saveCadetProfile(uid, profileData);

    const userPayload = {
      uid, ...profileData,
      isLoggedIn: true,
      profileComplete: true
    };
    setStoredUser(userPayload);

    return { success: true, user: userPayload };
  } catch (error) {
    let msg = error.message;
    if (error.code === 'auth/email-already-in-use') msg = 'This email/username is already registered. Please sign in instead.';
    if (error.code === 'auth/weak-password') msg = 'Password must be at least 6 characters.';
    if (error.code === 'auth/invalid-email') msg = 'Invalid email address.';
    return { success: false, error: msg };
  }
}

// ── 3. REAL EMAIL/PASSWORD SIGN IN ──
async function loginCadet({ identifier, password }) {
  if (!firebaseAuth) return { success: false, error: 'Firebase not loaded. Please refresh.' };

  const cleanId = (identifier || '').trim().toLowerCase();
  const cleanEmail = cleanId.includes('@') ? cleanId : `${cleanId.replace(/\s+/g, '_')}@educhronix.edu`;
  const cleanPass = password || '';

  try {
    const cred = await firebaseAuth.signInWithEmailAndPassword(cleanEmail, cleanPass);
    const uid = cred.user.uid;

    // Load profile from Firestore
    let profileData = {};
    try {
      const doc = await firestoreDb.collection('cadets').doc(uid).get();
      if (doc.exists) profileData = doc.data();
    } catch (e) {}

    const userPayload = {
      uid,
      name: profileData.name || identifier,
      username: profileData.username || cleanId,
      school: profileData.school || 'Cadet Academy',
      email: cred.user.email,
      provider: 'email',
      isLoggedIn: true,
      profileComplete: true
    };
    setStoredUser(userPayload);

    return { success: true, user: userPayload };
  } catch (error) {
    let msg = error.message;
    if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') msg = 'Account not found. Please create a new account.';
    if (error.code === 'auth/wrong-password') msg = 'Incorrect password. Try again.';
    if (error.code === 'auth/too-many-requests') msg = 'Too many attempts. Please try again later.';
    return { success: false, error: msg };
  }
}

// ── 4. REAL GOOGLE SIGN-IN (WITH AUTO PROFILE CREATION & SYNC) ──
async function signInWithGoogle() {
  if (!firebaseAuth) return { success: false, error: 'Firebase not loaded.' };

  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const result = await firebaseAuth.signInWithPopup(provider);
    const user = result.user;

    // Check if profile exists in Firestore
    let name = user.displayName || 'Cadet Student';
    let username = user.email ? user.email.split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, '') : 'cadet';
    let school = 'Cadet Academy';
    let photoURL = user.photoURL || '';

    try {
      const docRef = firestoreDb.collection('cadets').doc(user.uid);
      const doc = await docRef.get();
      if (doc.exists) {
        const data = doc.data();
        if (data.name) name = data.name;
        if (data.username) username = data.username;
        if (data.school) school = data.school;
        if (data.photoURL) photoURL = data.photoURL;
      } else {
        // Automatically save to Firestore on cloud for instant multi-device access
        await docRef.set({
          name,
          username,
          school,
          email: user.email,
          photoURL,
          provider: 'google',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      }
    } catch (e) {
      console.warn("Firestore sync during Google sign in:", e);
    }

    const userPayload = {
      uid: user.uid,
      name,
      username,
      school,
      email: user.email,
      photoURL,
      provider: 'google',
      isLoggedIn: true,
      profileComplete: true
    };

    setStoredUser(userPayload);
    return { success: true, user: userPayload };
  } catch (error) {
    if (error.code === 'auth/popup-closed-by-user') return { success: false, error: 'Sign-in popup was closed.' };
    if (error.code === 'auth/cancelled-popup-request') return { success: false, error: 'Popup cancelled.' };
    return { success: false, error: error.message };
  }
}

// ── 5. REAL FACEBOOK SIGN-IN ──
async function signInWithFacebook() {
  if (!firebaseAuth) return { success: false, error: 'Firebase not loaded.' };

  try {
    const provider = new firebase.auth.FacebookAuthProvider();
    const result = await firebaseAuth.signInWithPopup(provider);
    const user = result.user;

    let name = user.displayName || 'Cadet Student';
    let username = user.email ? user.email.split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, '') : 'cadet';
    let school = 'Cadet Academy';
    let photoURL = user.photoURL || '';

    try {
      const docRef = firestoreDb.collection('cadets').doc(user.uid);
      const doc = await docRef.get();
      if (doc.exists) {
        const data = doc.data();
        if (data.name) name = data.name;
        if (data.username) username = data.username;
        if (data.school) school = data.school;
        if (data.photoURL) photoURL = data.photoURL;
      } else {
        await docRef.set({
          name,
          username,
          school,
          email: user.email || '',
          photoURL,
          provider: 'facebook',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      }
    } catch (e) {}

    const userPayload = {
      uid: user.uid,
      name,
      username,
      school,
      email: user.email || '',
      photoURL,
      provider: 'facebook',
      isLoggedIn: true,
      profileComplete: true
    };

    setStoredUser(userPayload);
    return { success: true, user: userPayload };
  } catch (error) {
    if (error.code === 'auth/popup-closed-by-user') return { success: false, error: 'Sign-in popup was closed.' };
    return { success: false, error: error.message };
  }
}

// ── 6. COMPLETE SOCIAL PROFILE (If cadet wants to edit name/school) ──
async function completeSocialProfile({ name, username, school }) {
  const stored = getStoredUser();
  if (!stored || !stored.uid) return { success: false, error: 'No active session.' };

  const profileData = {
    name: name || stored.name || 'Cadet Student',
    username: (username || stored.username || 'cadet').toLowerCase().replace(/\s+/g, '_'),
    school: school || stored.school || 'Cadet Academy',
    email: stored.email || '',
    photoURL: stored.photoURL || '',
    provider: stored.provider || 'google',
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  await saveCadetProfile(stored.uid, profileData);

  const updatedUser = {
    ...stored,
    ...profileData,
    isLoggedIn: true,
    profileComplete: true
  };
  setStoredUser(updatedUser);

  return { success: true, user: updatedUser };
}

// ── 7. LOGOUT ──
function logoutCadet() {
  if (firebaseAuth) {
    try { firebaseAuth.signOut(); } catch (e) {}
  }
  removeStoredUser();
  window.location.href = 'login.html?logout=true';
}

// Export globally
if (typeof window !== 'undefined') {
  window.registerCadet = registerCadet;
  window.loginCadet = loginCadet;
  window.signInWithGoogle = signInWithGoogle;
  window.signInWithFacebook = signInWithFacebook;
  window.completeSocialProfile = completeSocialProfile;
  window.logoutCadet = logoutCadet;
  window.getStoredUser = getStoredUser;
  window.setStoredUser = setStoredUser;
  window.saveCadetProfile = saveCadetProfile;
}
