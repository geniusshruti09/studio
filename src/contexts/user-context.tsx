
"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { type User, onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, Unsubscribe, setDoc, getDoc, type Firestore } from 'firebase/firestore';
import { getFirebaseServices } from '@/lib/firebase';
import type { Auth } from 'firebase/auth';
import type { FirebaseStorage } from 'firebase/storage';

export interface UserProfile {
  uid: string;
  name: string;
  phoneNumber: string;
  address: string;
  email: string;
  profilePictureUrl?: string;
}

interface UserContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  setProfile: (profile: UserProfile | null) => void;
  createProfile: (user: User, details?: Partial<UserProfile>) => Promise<UserProfile | null>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [firebaseServices, setFirebaseServices] = useState<{ auth: Auth; db: Firestore; storage: FirebaseStorage } | null>(null);

  useEffect(() => {
    getFirebaseServices().then(setFirebaseServices).catch(console.error);
  }, []);

  const setProfile = (profileData: UserProfile | null) => {
    if (typeof window !== 'undefined') {
        if (profileData) {
            sessionStorage.setItem('userProfile', JSON.stringify(profileData));
        } else {
            sessionStorage.removeItem('userProfile');
        }
    }
    setProfileState(profileData);
  }

  const createProfile = async (user: User, details?: Partial<UserProfile>): Promise<UserProfile | null> => {
    if (!firebaseServices) return null;
    const { db } = firebaseServices;
    const userDocRef = doc(db, 'users', user.uid);
    const docSnap = await getDoc(userDocRef);

    let userProfile: UserProfile;

    if (!docSnap.exists()) {
      userProfile = {
        uid: user.uid,
        name: details?.name || user.displayName || 'New User',
        email: user.email || '',
        phoneNumber: details?.phoneNumber || user.phoneNumber || '',
        address: details?.address || '',
        profilePictureUrl: details?.profilePictureUrl || user.photoURL || '',
      };
      await setDoc(userDocRef, userProfile);
    } else {
        userProfile = docSnap.data() as UserProfile;
    }
    setProfile(userProfile);
    return userProfile;
  };


  useEffect(() => {
    if (typeof window !== 'undefined') {
        try {
            const cachedProfile = sessionStorage.getItem('userProfile');
            if (cachedProfile) {
                setProfileState(JSON.parse(cachedProfile));
            }
        } catch (error) {
            console.error("Could not parse cached user profile", error);
            sessionStorage.removeItem('userProfile');
        }
    }
  }, []);

  useEffect(() => {
    if (!firebaseServices) {
        return;
    }
    setLoading(true);

    const { auth, db } = firebaseServices;
    let unsubscribeFromFirestore: Unsubscribe | null = null;

    const unsubscribeFromAuth = onAuthStateChanged(auth, (authUser) => {
      if (unsubscribeFromFirestore) {
        unsubscribeFromFirestore();
        unsubscribeFromFirestore = null;
      }
      
      setUser(authUser);

      if (authUser) {
        const userDocRef = doc(db, 'users', authUser.uid);
        unsubscribeFromFirestore = onSnapshot(userDocRef, (docSnap) => {
          if (docSnap.exists()) {
            const profileData = docSnap.data() as UserProfile;
            setProfile(profileData); 
          } else {
            createProfile(authUser);
          }
          setLoading(false);
        }, (error) => {
          console.error("Firestore snapshot error:", error);
          setLoading(false);
        });

      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => {
      unsubscribeFromAuth();
      if (unsubscribeFromFirestore) {
        unsubscribeFromFirestore();
      }
    };
  }, [firebaseServices]);

  return (
    <UserContext.Provider value={{ user, profile, loading, setProfile, createProfile }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
