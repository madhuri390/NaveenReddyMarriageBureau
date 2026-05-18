'use client';
import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { LoginCard } from './LoginCard';
import styles from './LoginDialog.module.css';

export function LoginDialog() {
  const loginOpen = useStore((s) => s.loginOpen);
  const closeLogin = useStore((s) => s.closeLogin);

  useEffect(() => {
    if (!loginOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLogin(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [loginOpen, closeLogin]);

  if (!loginOpen) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Sign in"
      onClick={(e) => { if (e.target === e.currentTarget) closeLogin(); }}
    >
      <div className={styles.shell}>
        <button
          type="button"
          className={styles.close}
          onClick={() => closeLogin()}
          aria-label="Close sign in dialog"
        >
          ✕
        </button>
        <LoginCard />
      </div>
    </div>
  );
}
