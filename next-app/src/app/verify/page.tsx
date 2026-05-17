'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { sendEmailVerification, reload } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useStore } from '@/store/useStore';
import styles from './verify.module.css';

export default function VerifyPage() {
  const router = useRouter();
  const showToast = useStore((s) => s.showToast);
  const [resending, setResending] = useState(false);
  const [checking, setChecking] = useState(false);

  async function handleResend() {
    const user = auth.currentUser;
    if (!user) return;
    setResending(true);
    try {
      await sendEmailVerification(user);
      showToast('Verification email sent!');
    } catch {
      showToast('Could not resend. Please try again shortly.');
    } finally {
      setResending(false);
    }
  }

  async function handleCheck() {
    const user = auth.currentUser;
    if (!user) return;
    setChecking(true);
    try {
      await reload(user);
      if (user.emailVerified) {
        router.push('/dashboard');
      } else {
        showToast('Email not verified yet. Please check your inbox.');
      }
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </div>
        <h1 className={styles.title}>Verify Your Email</h1>
        <p className={styles.sub}>
          We&apos;ve sent a verification link to your email address. Please check your inbox (and spam folder) and click the link to activate your account.
        </p>
        <button
          className="btn-prim"
          style={{ width: '100%', marginBottom: '0.75rem' }}
          onClick={handleCheck}
          disabled={checking}
          type="button"
        >
          {checking ? 'Checking…' : "I've Verified — Continue →"}
        </button>
        <button
          className="btn-sec"
          style={{ width: '100%' }}
          onClick={handleResend}
          disabled={resending}
          type="button"
        >
          {resending ? 'Sending…' : 'Resend Verification Email'}
        </button>
        <p className={styles.note}>
          Having trouble? Contact us at{' '}
          <a href="mailto:support@reddyelite.com">support@reddyelite.com</a>
        </p>
      </div>
    </div>
  );
}
