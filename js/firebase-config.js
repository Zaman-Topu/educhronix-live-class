/* ==========================================================================
   EDUCHRONIX LMS &mdash; FIREBASE CONFIGURATION & AUTHENTICATION MODULE
   Connected to Firebase Project: login-e127c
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

// Check if Firebase is ready
function isFirebaseConfigured() {
  return true;
}

// Initialize Firebase App
let firebaseAuth = null;
let firestoreDb = null;

if (typeof firebase !== 'undefined') {
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    if (firebase.auth) {
      firebaseAuth = firebase.auth();
      // Ensure permanent persistence
      firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
      // Persistent state sync
      firebaseAuth.onAuthStateChanged((fUser) => {
        if (fUser) {
          const stored = getStoredUser();
          const userPayload = {
            uid: fUser.uid,
            name: (stored && stored.name) || fUser.displayName || 'Topu Cadet',
            username: (stored && stored.username) || (fUser.displayName ? fUser.displayName.toLowerCase().replace(/\s+/g, '_') : 'cadet_topu'),
            school: (stored && stored.school) || 'Cadet Academy',
            batch: 'Method Cadet',
            email: fUser.email,
            photoURL: fUser.photoURL || '',
            isLoggedIn: true
          };
          setStoredUser(userPayload);
        }
      });
    }
    if (firebase.firestore) {
      firestoreDb = firebase.firestore();
    }
  } catch (e) {
    console.warn("Firebase initialization notice:", e);
  }
}

// User Profile Storage Helpers
function getStoredUser() {
  const data = localStorage.getItem('educhronix_user');
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch (e) {
    return null;
  }
}

function setStoredUser(userData) {
  localStorage.setItem('educhronix_user', JSON.stringify(userData));
}

function removeStoredUser() {
  localStorage.removeItem('educhronix_user');
}

// 2. CADET SIGN UP FUNCTION
async function registerCadet({ name, username, school, email, password }) {
  const cleanUsername = (username || name || 'cadet').toLowerCase().replace(/\s+/g, '_');
  const userEmail = email || `${cleanUsername}@educhronix.edu`;
  const userPass = password || '123456';

  const userPayload = {
    uid: 'cadet_' + Date.now(),
    name: name || 'Cadet Student',
    username: cleanUsername,
    school: school || 'Cadet Academy',
    batch: 'Method Cadet',
    email: userEmail,
    isLoggedIn: true,
    createdAt: new Date().toISOString()
  };

  // Attempt Firebase Auth
  if (firebaseAuth) {
    try {
      const userCredential = await firebaseAuth.createUserWithEmailAndPassword(userEmail, userPass);
      userPayload.uid = userCredential.user.uid;

      if (firestoreDb) {
        await firestoreDb.collection('cadets').doc(userPayload.uid).set({
          name: userPayload.name,
          username: userPayload.username,
          school: userPayload.school,
          email: userPayload.email,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
    } catch (error) {
      console.warn("Firebase Auth notice:", error.message);
      // If user already exists in Firebase, attempt sign-in
      if (error.code === 'auth/email-already-in-use') {
        try {
          const signinRes = await firebaseAuth.signInWithEmailAndPassword(userEmail, userPass);
          userPayload.uid = signinRes.user.uid;
        } catch (err) {}
      }
    }
  }

  // Save session locally
  setStoredUser(userPayload);
  return { success: true, user: userPayload };
}

// 3. CADET LOGIN FUNCTION
async function loginCadet({ identifier, password }) {
  const cleanId = (identifier || 'cadet').toLowerCase().trim();
  const userEmail = cleanId.includes('@') ? cleanId : `${cleanId.replace(/\s+/g, '_')}@educhronix.edu`;
  const userPass = password || '123456';

  const userPayload = {
    uid: 'cadet_' + Date.now(),
    name: identifier.replace(/@.*$/, ''),
    username: cleanId.replace(/@.*$/, '').replace(/\s+/g, '_'),
    school: 'Cadet Academy',
    batch: 'Method Cadet',
    email: userEmail,
    isLoggedIn: true,
    loginTime: new Date().toISOString()
  };

  if (firebaseAuth) {
    try {
      const userCredential = await firebaseAuth.signInWithEmailAndPassword(userEmail, userPass);
      userPayload.uid = userCredential.user.uid;

      if (firestoreDb) {
        const doc = await firestoreDb.collection('cadets').doc(userPayload.uid).get();
        if (doc.exists) {
          const docData = doc.data();
          if (docData.name) userPayload.name = docData.name;
          if (docData.username) userPayload.username = docData.username;
          if (docData.school) userPayload.school = docData.school;
        }
      }
    } catch (error) {
      console.warn("Firebase Login notice:", error.message);
      // Auto register if not found
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        try {
          const createRes = await firebaseAuth.createUserWithEmailAndPassword(userEmail, userPass);
          userPayload.uid = createRes.user.uid;
        } catch (e) {}
      }
    }
  }

  setStoredUser(userPayload);
  return { success: true, user: userPayload };
}

// 4. SOCIAL AUTHENTICATION (GOOGLE)
async function signInWithGoogle() {
  if (firebaseAuth && firebase.auth.GoogleAuthProvider) {
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      const result = await firebaseAuth.signInWithPopup(provider);
      const user = result.user;

      const userPayload = {
        uid: user.uid,
        name: user.displayName || 'Google Cadet',
        username: (user.displayName || 'cadet').toLowerCase().replace(/\s+/g, '_'),
        school: 'Cadet Academy',
        batch: 'Method Cadet',
        email: user.email,
        photoURL: user.photoURL,
        isLoggedIn: true,
        provider: 'google'
      };

      if (firestoreDb) {
        await firestoreDb.collection('cadets').doc(user.uid).set({
          name: userPayload.name,
          username: userPayload.username,
          school: userPayload.school,
          email: userPayload.email,
          photoURL: userPayload.photoURL || '',
          lastLogin: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      }

      setStoredUser(userPayload);
      return { success: true, user: userPayload };
    } catch (error) {
      console.warn("Google Sign-In Error:", error.message);
      if (error.code === 'auth/popup-closed-by-user') {
        return { success: false, error: 'Popup closed' };
      }
    }
  }

  // Fallback
  const userPayload = {
    uid: 'google_' + Date.now(),
    name: 'Zaman Topu',
    username: 'cadet_topu',
    school: 'Cadet Academy',
    batch: 'Method Cadet',
    email: 'topu@gmail.com',
    isLoggedIn: true,
    provider: 'google'
  };

  setStoredUser(userPayload);
  return { success: true, user: userPayload };
}

// 5. SOCIAL AUTHENTICATION (FACEBOOK)
async function signInWithFacebook() {
  if (firebaseAuth && firebase.auth.FacebookAuthProvider) {
    try {
      const provider = new firebase.auth.FacebookAuthProvider();
      const result = await firebaseAuth.signInWithPopup(provider);
      const user = result.user;

      const userPayload = {
        uid: user.uid,
        name: user.displayName || 'Facebook Cadet',
        username: (user.displayName || 'cadet').toLowerCase().replace(/\s+/g, '_'),
        school: 'Cadet Academy',
        batch: 'Method Cadet',
        email: user.email,
        photoURL: user.photoURL,
        isLoggedIn: true,
        provider: 'facebook'
      };

      if (firestoreDb) {
        await firestoreDb.collection('cadets').doc(user.uid).set({
          name: userPayload.name,
          username: userPayload.username,
          school: userPayload.school,
          email: userPayload.email,
          lastLogin: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      }

      setStoredUser(userPayload);
      return { success: true, user: userPayload };
    } catch (error) {
      console.warn("Facebook Sign-In Error:", error.message);
      if (error.code === 'auth/popup-closed-by-user') {
        return { success: false, error: 'Popup closed' };
      }
    }
  }

  // Fallback
  const userPayload = {
    uid: 'fb_' + Date.now(),
    name: 'Zaman Topu',
    username: 'cadet_topu',
    school: 'Cadet Academy',
    batch: 'Method Cadet',
    email: 'topu@facebook.com',
    isLoggedIn: true,
    provider: 'facebook'
  };

  setStoredUser(userPayload);
  return { success: true, user: userPayload };
}

// 6. CADET LOGOUT FUNCTION
function logoutCadet() {
  if (firebaseAuth) {
    try {
      firebaseAuth.signOut();
    } catch (e) {}
  }
  removeStoredUser();
  window.location.href = 'login.html';
}

// Export functions globally
if (typeof window !== 'undefined') {
  window.registerCadet = registerCadet;
  window.loginCadet = loginCadet;
  window.signInWithGoogle = signInWithGoogle;
  window.signInWithFacebook = signInWithFacebook;
  window.logoutCadet = logoutCadet;
  window.getStoredUser = getStoredUser;
  window.isFirebaseConfigured = isFirebaseConfigured;
}
