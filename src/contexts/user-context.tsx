
"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc, onSnapshot, type Unsubscribe } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export interface UserProfile {
  uid: string;
  name: string;
  phoneNumber: string;
  address: string;
  email?: string;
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

  // This effect handles auth state changes from Firebase
  useEffect(() => {
    const unsubscribeFromAuth = onAuthStateChanged(auth, (currentUser) => {
      setLoading(true);
      setUser(currentUser);
      if (!currentUser) {
        // If user logs out, clear profile and finish loading
        setProfile(null);
        setLoading(false);
      }
      // If there is a user, we will rely on login/register flow to set the profile.
      // We still set loading to false to unblock the UI.
      setLoading(false);
    });

    return () => unsubscribeFromAuth();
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

    