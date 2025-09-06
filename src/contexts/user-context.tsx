
"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { type User } from 'firebase/auth';
import { doc, onSnapshot, type Unsubscribe } from 'firebase/firestore';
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

  // On initial load, try to get the profile from sessionStorage.
  useEffect(() => {
    setLoading(true);
    const storedProfile = sessionStorage.getItem('farmguide-profile');
    if (storedProfile) {
        const parsedProfile = JSON.parse(storedProfile);
        setProfile(parsedProfile);
        
        // Optional: If you need real-time updates after initial load,
        // you can attach a Firestore listener here.
        if (db) {
            const unsub = onSnapshot(doc(db, 'users', parsedProfile.uid), (doc) => {
                if (doc.exists()) {
                    const freshProfile = doc.data() as UserProfile;
                    // Update state and storage only if data differs to avoid loops
                    if (JSON.stringify(freshProfile) !== JSON.stringify(parsedProfile)) {
                       updateUserProfile(freshProfile);
                    }
                } else {
                    // User was deleted from Firestore, log them out.
                    updateUserProfile(null);
                }
            });
            // We don't return the unsub function here because we want it to live
            // as long as the user has a profile. Logout will clear it.
        }

    }
    setLoading(false);
  }, []);

  const updateUserProfile = (newProfile: UserProfile | null) => {
    setProfile(newProfile);
    if (newProfile) {
        sessionStorage.setItem('farmguide-profile', JSON.stringify(newProfile));
    } else {
        sessionStorage.removeItem('farmguide-profile');
    }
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
