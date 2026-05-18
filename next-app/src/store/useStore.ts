'use client';
import { create } from 'zustand';
import type { User } from 'firebase/auth';
import type { UserProfile } from '@/lib/firestore';

interface Toast {
  message: string;
  id: number;
}

interface AppStore {
  // Auth
  firebaseUser: User | null;
  profile: UserProfile | null;
  authLoading: boolean;
  setFirebaseUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  setAuthLoading: (loading: boolean) => void;

  // Toast
  toast: Toast | null;
  showToast: (message: string) => void;
  clearToast: () => void;

  // Login dialog
  loginOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;

  // Browse filters
  browseSearch: string;
  browseFilters: Record<string, string>;
  setBrowseSearch: (s: string) => void;
  setBrowseFilter: (key: string, value: string) => void;
  clearBrowseFilters: () => void;
}

export const useStore = create<AppStore>((set) => ({
  firebaseUser: null,
  profile: null,
  authLoading: true,
  setFirebaseUser: (user) => set({ firebaseUser: user }),
  setProfile: (profile) => set({ profile }),
  setAuthLoading: (loading) => set({ authLoading: loading }),

  toast: null,
  showToast: (message) => set({ toast: { message, id: Date.now() } }),
  clearToast: () => set({ toast: null }),

  loginOpen: false,
  openLogin: () => set({ loginOpen: true }),
  closeLogin: () => set({ loginOpen: false }),

  browseSearch: '',
  browseFilters: {},
  setBrowseSearch: (s) => set({ browseSearch: s }),
  setBrowseFilter: (key, value) =>
    set((state) => ({ browseFilters: { ...state.browseFilters, [key]: value } })),
  clearBrowseFilters: () => set({ browseFilters: {} }),
}));
