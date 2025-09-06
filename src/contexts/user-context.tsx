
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
          unsubscribe = onSnapshot(userDocRef, (docSnap) => {
            if (docSnap.exists()) {
              setProfile(docSnap.data() as UserProfile);
            }
            // If the doc doesn't exist, we assume it's being created by the registration
            // form's `createProfileIfNotExists` function, which will call setProfile itself.
          });
        }
      } else {
        setUser(null);
        setProfile(null);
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

  return (
    <UserContext.Provider value={{ user, profile, loading, setProfile }}>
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
