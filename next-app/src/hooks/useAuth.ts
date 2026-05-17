'use client';
import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useStore } from '@/store/useStore';

export function useAuth() {
  const { firebaseUser, profile, authLoading, setFirebaseUser, setProfile, setAuthLoading } =
    useStore();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user && user.emailVerified) {
        try {
          // Loaded on demand so firebase/firestore stays out of the
          // initial bundle for logged-out visitors (landing/home page).
          const { getUser } = await import('@/lib/firestore');
          const prof = await getUser(user.uid);
          setProfile(prof);
        } catch {
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setAuthLoading(false);
    });
    return unsub;
  }, [setFirebaseUser, setProfile, setAuthLoading]);

  return { user: firebaseUser, profile, loading: authLoading };
}
