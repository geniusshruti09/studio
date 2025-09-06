
"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { type User, onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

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
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe: (() => void) | null = null;
    if (!auth) {
        setLoading(false);
        return;
    };

    const authUnsubscribe = onAuthStateChanged(auth, async (authUser) => {
      // If there's an existing snapshot listener, unsubscribe from it
      if (unsubscribe) {
        unsubscribe();
      }

      if (authUser) {
        setUser(authUser);
        if (db) {
          const userDocRef = doc(db, 'users', authUser.uid);
          
          // Set up a new real-time listener
          unsubscribe = onSnapshot(userDocRef, async (docSnap) => {
            if (docSnap.exists()) {
              updateUserProfile(docSnap.data() as UserProfile);
            } else {
              // User is authenticated, but no profile exists. Create one.
              const newProfile: UserProfile = {
                uid: authUser.uid,
                name: authUser.displayName || 'New Farmer',
                email: authUser.email || '',
                phoneNumber: authUser.phoneNumber || '',
                address: '',
                profilePictureUrl: authUser.photoURL || '',
              };
              await setDoc(userDocRef, newProfile);
              updateUserProfile(newProfile);
            }
          });
        }
      } else {
        setUser(null);
        updateUserProfile(null);
        unsubscribe = null;
      }
      setLoading(false);
    });

    // Cleanup both listeners on unmount
    return () => {
      authUnsubscribe();
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);
  
  const updateUserProfile = (newProfile: UserProfile | null) => {
    setProfile(newProfile);
  };

  return (
    <UserContext.Provider value={{ user, profile, loading, setProfile: updateUserProfile }}>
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

    