
"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { type User, onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, Unsubscribe } from 'firebase/firestore';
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
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const setProfile = (profileData: UserProfile | null) => {
    if (profileData) {
      sessionStorage.setItem('userProfile', JSON.stringify(profileData));
    } else {
      sessionStorage.removeItem('userProfile');
    }
    setProfileState(profileData);
  }

  useEffect(() => {
    try {
      const cachedProfile = sessionStorage.getItem('userProfile');
      if (cachedProfile) {
        setProfileState(JSON.parse(cachedProfile));
      }
    } catch (error) {
      console.error("Could not parse cached user profile", error);
      sessionStorage.removeItem('userProfile');
    }
  }, []);

  useEffect(() => {
    if (!auth) {
        setLoading(false);
        return;
    };

    let unsubscribeFromFirestore: Unsubscribe | null = null;

    const unsubscribeFromAuth = onAuthStateChanged(auth, (authUser) => {
      if (unsubscribeFromFirestore) {
        unsubscribeFromFirestore();
        unsubscribeFromFirestore = null;
      }
      
      setUser(authUser);

      if (authUser) {
        setLoading(true);
        if (db) {
          const userDocRef = doc(db, 'users', authUser.uid);
          unsubscribeFromFirestore = onSnapshot(userDocRef, (docSnap) => {
            if (docSnap.exists()) {
              const profileData = docSnap.data() as UserProfile;
              setProfile(profileData); 
            }
            setLoading(false);
          }, (error) => {
            console.error("Firestore snapshot error:", error);
            setLoading(false);
          });
        } else {
          setLoading(false);
        }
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

    