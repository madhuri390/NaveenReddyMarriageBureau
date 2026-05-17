'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import styles from './dashboard.module.css';

function ProfileCompletenessBar({ profile }: { profile: Record<string, unknown> }) {
  const fields = ['name','gender','dob','city','state','education','profession','gotra','phone','bio','fatherName','motherName'];
  const filled = fields.filter(f => Boolean(profile[f])).length;
  const pct = Math.round((filled / fields.length) * 100);

  return (
    <div className={styles.completeCard}>
      <div className={styles.completeTop}>
        <div className={styles.completeLbl}>Profile Completeness</div>
        <div className={styles.completePct}>{pct}%</div>
      </div>
      <div className={styles.completeBarBg}>
        <div className={styles.completeBarFill} style={{ width: `${pct}%` }} />
      </div>
      {pct < 100 && (
        <div className={styles.completeTip}>
          Complete your profile to attract more matches.{' '}
          <Link href="/my-profile">Edit Profile →</Link>
        </div>
      )}
    </div>
  );
}

function ReferralCard({ profile }: { profile: Record<string, unknown> }) {
  const code = (profile.referralCode as string) || (profile.uid as string)?.slice(0, 8).toUpperCase() || '';
  const link = `${typeof window !== 'undefined' ? window.location.origin : ''}/signup?ref=${code}`;
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className={styles.referralCard}>
      <div className={styles.referralIcon}>🎁</div>
      <div className={styles.referralInfo}>
        <div className={styles.referralTitle}>Refer &amp; Earn</div>
        <div className={styles.referralSub}>
          Share your code and earn rewards when friends join!
        </div>
        <div className={styles.referralCode}>{code}</div>
      </div>
      <button className={styles.copyBtn} onClick={copy} type="button">
        {copied ? '✓ Copied' : 'Copy Link'}
      </button>
    </div>
  );
}

export default function DashboardPage() {
  const { profile, firebaseUser } = useStore();
  const [greeting, setGreeting] = useState('Welcome');

  useEffect(() => {
    const h = new Date().getHours();
    if (h < 12) setGreeting('Good Morning');
    else if (h < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const firstName = profile?.name?.split(' ')[0] || firebaseUser?.displayName?.split(' ')[0] || '';

  return (
    <div className={styles.page}>
      <div className={styles.heroBar}>
        <div className={styles.heroText}>
          <div className={styles.heroGreeting}>{greeting}{firstName ? `, ${firstName}` : ''}!</div>
          <div className={styles.heroSub}>Discover your destined match below</div>
        </div>
      </div>

      <div className={styles.content}>
        {profile && <ProfileCompletenessBar profile={profile as unknown as Record<string, unknown>} />}
        {profile && <ReferralCard profile={profile as unknown as Record<string, unknown>} />}

        <div className={styles.quickLinks}>
          <Link href="/browse" className={styles.ql}>
            <div className={styles.qlIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5">
                <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2.2"/>
              </svg>
            </div>
            <div className={styles.qlLbl}>Browse Profiles</div>
            <div className={styles.qlArrow}>→</div>
          </Link>
          <Link href="/interested" className={styles.ql}>
            <div className={styles.qlIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
            </div>
            <div className={styles.qlLbl}>Interests Received</div>
            <div className={styles.qlArrow}>→</div>
          </Link>
          <Link href="/liked" className={styles.ql}>
            <div className={styles.qlIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" fill="rgba(184,137,42,0.15)"/>
              </svg>
            </div>
            <div className={styles.qlLbl}>Liked Profiles</div>
            <div className={styles.qlArrow}>→</div>
          </Link>
          <Link href="/my-profile" className={styles.ql}>
            <div className={styles.qlIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div className={styles.qlLbl}>My Profile</div>
            <div className={styles.qlArrow}>→</div>
          </Link>
        </div>

        <div className={styles.noteCard}>
          <div className={styles.noteIcon}>🕉</div>
          <div>
            <div className={styles.noteTitle}>Your profile is under review</div>
            <div className={styles.noteSub}>
              Our team verifies each profile before it goes live. You&apos;ll be notified by email once approved.
              Contact us at <a href="tel:+919848012345">+91 98480 12345</a> for assistance.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
