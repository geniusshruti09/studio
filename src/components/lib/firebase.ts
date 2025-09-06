// lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyBlfJ-w4J48BXPsX8jF13edIaHDMbGvoGk",
    authDomain: "farmguide-53yku.firebaseapp.com",
    projectId: "farmguide-53yku",
    storageBucket: "farmguide-53yku.firebasestorage.app",
    messagingSenderId: "127087903715",
    appId: "1:127087903715:web:bf0d2388923a68e70b56d6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
