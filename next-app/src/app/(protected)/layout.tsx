'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { firebaseUser, authLoading, openLogin } = useStore();

  useEffect(() => {
    if (!authLoading && !firebaseUser) {
      router.replace('/');
      openLogin();
    }
  }, [authLoading, firebaseUser, router, openLogin]);

  if (authLoading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--ivory)',
      }}>
        <div style={{
          fontFamily: 'var(--font-cinzel, Cinzel), serif', fontSize: '0.72rem',
          letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)',
        }}>
          Loading…
        </div>
      </div>
    );
  }

  if (!firebaseUser) return null;

  return <>{children}</>;
}
