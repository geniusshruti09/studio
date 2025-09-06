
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

// Initialize Firestore with offline persistence
try {
  db = getFirestore(app);
  enableIndexedDbPersistence(db);
} catch (error: any) {
  if (error.code === 'failed-precondition') {
    // This error happens when multiple tabs are open.
    // The previously initialized db instance is used in this case.
    console.warn("Firestore offline persistence failed to initialize. This can happen with multiple tabs open.");
    db = getFirestore(app);
  } else if (error.code === 'unimplemented') {
    // Some browsers do not support IndexedDB.
    console.warn("This browser does not support offline persistence.");
    db = getFirestore(app);
  } else {
    console.error("Firestore initialization error:", error);
    db = getFirestore(app); // Fallback to default firestore instance
  }
}


export { app, auth, db, storage };
