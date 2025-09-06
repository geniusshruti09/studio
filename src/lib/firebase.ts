
import { initializeApp, getApps, getApp, type FirebaseOptions } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence, initializeFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyBlfJ-w4J48BXPsX8jF13edIaHDMbGvoGk",
  authDomain: "farmguide-53yku.firebaseapp.com",
  projectId: "farmguide-53yku",
  storageBucket: "farmguide-53yku.appspot.com",
  messagingSenderId: "127087903715",
  appId: "1:127087903715:web:bf0d2388923a68e70b56d6",
};

function isFirebaseConfigured(config: FirebaseOptions): boolean {
    return !!config.apiKey && !!config.projectId;
}

const isConfigured = isFirebaseConfigured(firebaseConfig);

const app = isConfigured ? (getApps().length ? getApp() : initializeApp(firebaseConfig)) : null;

let db = null;
if (app) {
    try {
        // This will throw if it's already initialized with different settings.
        // We initialize with persistence settings below.
        db = getFirestore(app);
    } catch (e) {
         console.warn("Re-initializing Firestore to enable persistence.");
    }

    if (!db) {
        db = initializeFirestore(app, {
            localCache: { kind: 'persistent' }
        });
    }
    
    // It's safe to call this multiple times.
    enableIndexedDbPersistence(db).catch((err) => {
        if (err.code == 'failed-precondition') {
            console.warn('Multiple tabs open, persistence can only be enabled in one tab at a time.');
        } else if (err.code == 'unimplemented') {
            console.warn('The current browser does not support all of the features required to enable persistence.');
        }
    });
}


const auth = app ? getAuth(app) : null;
const storage = app ? getStorage(app) : null;

export { app, auth, db, storage, isConfigured };
