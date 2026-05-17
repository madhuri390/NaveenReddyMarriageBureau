'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import styles from './congrats.module.css';

export default function CongratsPage() {
  useEffect(() => {
    // Simple confetti-like animation using CSS
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const colors = ['#7B1F2E', '#D4AF37', '#B8892A', '#FFF8EC', '#9B2F40'];
    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.className = styles.confettiPiece;
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.animationDelay = `${Math.random() * 3}s`;
      piece.style.animationDuration = `${2 + Math.random() * 3}s`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${6 + Math.random() * 8}px`;
      piece.style.height = `${6 + Math.random() * 8}px`;
      container.appendChild(piece);
    }
  }, []);

  return (
    <div className={styles.page}>
      <div id="confetti-container" className={styles.confettiWrap} />
      <div className={styles.card}>
        <div className={styles.icon}>🎊</div>
        <h1 className={styles.title}>Congratulations!</h1>
        <p className={styles.sub}>
          Your registration is complete. Our team will review your profile and get back to you within 24 hours.
        </p>
        <div className={styles.steps}>
          {[
            { num: '1', lbl: 'Profile Submitted', done: true },
            { num: '2', lbl: 'Awaiting Verification', done: false },
            { num: '3', lbl: 'Profile Goes Live', done: false },
          ].map(({ num, lbl, done }) => (
            <div key={num} className={`${styles.step} ${done ? styles.stepDone : ''}`}>
              <div className={styles.stepNum}>{done ? '✓' : num}</div>
              <div className={styles.stepLbl}>{lbl}</div>
            </div>
          ))}
        </div>
        <Link href="/dashboard" className="btn-prim" style={{ display: 'block', marginTop: '0.5rem', textDecoration: 'none', textAlign: 'center' }}>
          Go to Dashboard →
        </Link>
        <Link href="/" className="btn-sec" style={{ display: 'block', marginTop: '0.5rem', textDecoration: 'none', textAlign: 'center' }}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
