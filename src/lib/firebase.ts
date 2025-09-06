
import { initializeApp, getApps, getApp, type FirebaseOptions } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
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
let auth = null;
let storage = null;

if (app) {
    db = getFirestore(app);
    auth = getAuth(app);
    storage = getStorage(app);
    try {
        enableIndexedDbPersistence(db);
    } catch (error: any) {
        if (error.code !== 'failed-precondition') {
            console.error("Error enabling Firestore offline persistence:", error);
        }
    }
}

export { app, auth, db, storage, isConfigured };
