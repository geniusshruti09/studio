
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
  user: User | null; // This will be null in our test mode
  profile: UserProfile | null;
  loading: boolean;
  setProfile: (profile: UserProfile | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // In our test mode, there's no real Firebase Auth user object.
  // The profile is set directly by the AuthForm after login/registration.
  // We keep the loading state to prevent UI flicker on initial load.
  useEffect(() => {
    // If a profile exists, we can stop loading.
    if (profile) {
      setLoading(false);
    } else {
        // If there's no profile after a short delay, assume logged out.
        const timer = setTimeout(() => {
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }
  }, [profile]);


  const updateUserProfile = (newProfile: UserProfile | null) => {
    setProfile(newProfile);
    // In test mode, we store the profile in sessionStorage to persist it across reloads.
    if (newProfile) {
        sessionStorage.setItem('farmguide-profile', JSON.stringify(newProfile));
    } else {
        sessionStorage.removeItem('farmguide-profile');
    }
  };

  // On initial load, try to get the profile from sessionStorage.
  useEffect(() => {
    const storedProfile = sessionStorage.getItem('farmguide-profile');
    if (storedProfile) {
        setProfile(JSON.parse(storedProfile));
    }
    setLoading(false);
  }, []);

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

    