'use client';
import { useAuth } from '@/hooks/useAuth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  useAuth(); // initialises Firebase auth listener + populates Zustand
  return <>{children}</>;
}
