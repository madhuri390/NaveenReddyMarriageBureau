'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useStore } from '@/store/useStore';
import styles from './LoginCard.module.css';

export function LoginCard() {
  const router = useRouter();
  const showToast = useStore((s) => s.showToast);
  const closeLogin = useStore((s) => s.closeLogin);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const busy = loading || googleLoading;

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) { showToast('Please fill in all fields'); return; }
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      if (!cred.user.emailVerified) {
        showToast('Please verify your email first');
        closeLogin();
        router.push('/verify');
        return;
      }
      closeLogin();
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      if (msg.includes('user-not-found') || msg.includes('wrong-password') || msg.includes('invalid-credential')) {
        showToast('Invalid email or password');
      } else {
        showToast('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setGoogleLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      closeLogin();
      router.push('/dashboard');
    } catch {
      showToast('Google sign-in failed');
    } finally {
      setGoogleLoading(false);
    }
  }

  async function handleForgot() {
    if (!email) { showToast('Enter your email address first'); return; }
    try {
      await sendPasswordResetEmail(auth, email);
      showToast('Password reset link sent to your email');
    } catch {
      showToast('Could not send reset email');
    }
  }

  return (
    <div className={styles.glass}>
      {/* Logo */}
      <div className={styles.logoRing}>
        <div className={styles.logoInner}>
          <Image src="/assets/Logo-transparent.webp" alt="NRMB" width={70} height={70} />
        </div>
      </div>

      <div className={styles.lgTitle}>Naveen Reddy Marriage Bureau</div>
      <div className={styles.lgSub}>Welcome back</div>
      <div className={styles.lgCaste}>Exclusive Reddy Matrimony</div>

      <form onSubmit={handleLogin}>
        {/* Email */}
        <div className={styles.ui}>
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            autoComplete="email"
            required
          />
          <div className={styles.uline} />
        </div>

        {/* Password */}
        <div className={styles.ui}>
          <label htmlFor="login-password">Password</label>
          <div style={{ position: 'relative' }}>
            <input
              id="login-password"
              name="password"
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className={styles.eyeBtn}
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? 'Hide password' : 'Show password'}
              aria-pressed={showPw}
              tabIndex={-1}
            >
              {showPw ? '🙈' : '👁'}
            </button>
          </div>
          <div className={styles.uline} />
        </div>

        <button type="submit" className="btn-prim" disabled={busy} aria-busy={loading}>
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      {/* Google */}
      <div className={styles.ornLine}>
        <span>or</span>
      </div>
      <button
        type="button"
        className={styles.googleBtn}
        onClick={handleGoogle}
        disabled={busy}
        aria-busy={googleLoading}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        {googleLoading ? 'Signing in…' : 'Continue with Google'}
      </button>

      <div className={styles.lgFoot}>
        <button type="button" className={styles.glink} onClick={handleForgot}>Forgot Password?</button>
        <Link href="/signup" className={styles.glink} onClick={() => closeLogin()}>New Member? Register</Link>
      </div>
    </div>
  );
}
