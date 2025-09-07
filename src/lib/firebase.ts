
// lib/firebase.ts
import { initializeApp, getApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, enableIndexedDbPersistence, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBlfJ-w4J48BXPsX8jF13edIaHDMbGvoGk",
  authDomain: "farmguide-53yku.firebaseapp.com",
  projectId: "farmguide-53yku",
  storageBucket: "farmguide-53yku.appspot.com",
  messagingSenderId: "127087903715",
  appId: "1:127087903715:web:bf0d2388923a68e70b56d6",
};

interface FirebaseServices {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  storage: FirebaseStorage;
}

let services: FirebaseServices | null = null;
let persistenceEnabled = false;

// This promise will resolve when Firebase is initialized and persistence is enabled.
const firebaseReadyPromise = new Promise<FirebaseServices>(async (resolve) => {
  const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  const auth: Auth = getAuth(app);
  const db: Firestore = getFirestore(app);
  const storage: FirebaseStorage = getStorage(app);

  // Enable persistence only on the client-side
  if (typeof window !== 'undefined' && !persistenceEnabled) {
    try {
      await enableIndexedDbPersistence(db);
      persistenceEnabled = true;
    } catch (err: any) {
      if (err.code == 'failed-precondition') {
        console.warn('Firestore offline persistence failed: multiple tabs open.');
        // This is a normal scenario in dev with hot-reloading, so we can treat it as success.
        persistenceEnabled = true;
      } else if (err.code == 'unimplemented') {
        console.warn('Firestore offline persistence is not supported in this browser.');
      }
    }
  }

  services = { app, auth, db, storage };
  resolve(services);
});

// Export a function that returns the promise.
// Components can await this to ensure Firebase is ready.
export const getFirebaseServices = () => firebaseReadyPromise;

// For components that need synchronous access after initial load,
// you can export the services directly. But be cautious.
export const { app, auth, db, storage } = {
  app: !getApps().length ? initializeApp(firebaseConfig) : getApp(),
  auth: getAuth(),
  db: getFirestore(),
  storage: getStorage()
};
