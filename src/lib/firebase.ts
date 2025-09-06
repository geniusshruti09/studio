
// lib/firebase.ts
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, enableIndexedDbPersistence, Firestore } from "firebase/firestore";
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
let db: Firestore;

// Initialize Firestore with offline persistence, handling multi-tab scenario
try {
  db = getFirestore(app);
  enableIndexedDbPersistence(db)
    .catch((err) => {
      if (err.code === 'failed-precondition') {
        // This error happens when multiple tabs are open.
        // Persistence can only be enabled in one tab at a time.
        console.warn("Firestore offline persistence failed to initialize. This can happen with multiple tabs open. The app will continue with persistence enabled in the primary tab.");
      } else if (err.code === 'unimplemented') {
        // Some browsers do not support IndexedDB.
        console.warn("This browser does not support offline persistence for Firestore.");
      }
    });
} catch (error) {
    console.error("Error initializing Firestore:", error);
    // Fallback to a non-persistent firestore instance if something else goes wrong.
    db = getFirestore(app);
}


export { app, auth, db, storage };
