
// lib/firebase.ts
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, enableIndexedDbPersistence, Firestore, initializeFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBlfJ-w4J48BXPsX8jF13edIaHDMbGvoGk",
  authDomain: "farmguide-53yku.firebaseapp.com",
  projectId: "farmguide-53yku",
  storageBucket: "farmguide-53yku.appspot.com",
  messagingSenderId: "127087903715",
  appId: "1:127087903715:web:bf0d2388923a68e70b56d6",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const storage = getStorage(app);

// Use a function to initialize Firestore and enable persistence
// to prevent race conditions and re-initialization errors.
let db: Firestore;
try {
    db = getFirestore(app);
} catch (e) {
    db = initializeFirestore(app, {
        experimentalForceLongPolling: true,
    });
}

enableIndexedDbPersistence(db)
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      // Multiple tabs open, persistence can only be enabled
      // in one tab at a a time.
      console.warn("Firestore offline persistence failed: multiple tabs open.");
    } else if (err.code == 'unimplemented') {
      // The current browser does not support all of the
      // features required to enable persistence
      console.warn("Firestore offline persistence is not supported in this browser.");
    }
  });


export { app, auth, db, storage };
