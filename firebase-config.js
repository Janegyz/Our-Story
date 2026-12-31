// Firebase configuration for our love cloud 💌
// ============================================================
// 1. Go to https://console.firebase.google.com and sign in with
//    janegohyizing@gmail.com
// 2. "Add project" → name it anything (e.g. "our-story") →
//    disable Google Analytics → Create
// 3. In the project: Build → Firestore Database → "Create database"
//    → Start in *test mode* → choose nearest region → Enable
// 4. Project Settings (gear icon) → Your apps → Web (</>) →
//    register app (no hosting) → copy the firebaseConfig values
// 5. Paste them below, save, push — letters then sync to the cloud
const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};
window.FIREBASE_CONFIG = FIREBASE_CONFIG;
