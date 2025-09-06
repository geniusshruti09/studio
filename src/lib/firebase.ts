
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

// Initialize Firebase
const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth: Auth = getAuth(app);
const storage: FirebaseStorage = getStorage(app);

// Asynchronous Firestore initialization
let dbInstance: Firestore | null = null;
let dbPromise: Promise<Firestore> | null = null;

const initializeDb = async (): Promise<Firestore> => {
    const db = getFirestore(app);
    if (typeof window !== 'undefined') {
        try {
            await enableIndexedDbPersistence(db);
            console.log("Firestore offline persistence enabled.");
        } catch (err: any) {
            if (err.code == 'failed-precondition') {
                console.warn("Firestore offline persistence failed: multiple tabs open.");
            } else if (err.code == 'unimplemented') {
                console.warn("Firestore offline persistence is not supported in this browser.");
            }
        }
    }
    dbInstance = db;
    return db;
};

export const getDb = (): Promise<Firestore> => {
    if (dbInstance) {
        return Promise.resolve(dbInstance);
    }
    if (!dbPromise) {
        dbPromise = initializeDb();
    }
    return dbPromise;
}

export { app, auth, storage };
