'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useStore } from '@/store/useStore';
import styles from './SidebarDesktop.module.css';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: '⊞' },
  { label: 'Browse', href: '/browse', icon: '🔍' },
  { label: 'Interested in Me', href: '/interested', icon: '💌' },
  { label: 'Liked', href: '/liked', icon: '❤' },
  { label: 'My Profile', href: '/my-profile', icon: '👤' },
  { label: 'Membership', href: '/membership', icon: '💎' },
  { label: 'Happy Stories', href: '/stories', icon: '✨' },
  { label: 'Branches', href: '/branches', icon: '📍' },
  { label: 'Contact', href: '/contact', icon: '📞' },
];

export function SidebarDesktop() {
  const [hovered, setHovered] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { firebaseUser, profile } = useStore();

  if (!firebaseUser) return null;

  async function handleSignOut() {
    await signOut(auth);
    router.push('/');
  }

  return (
    <aside
      className={`${styles.sidebar} ${hovered ? styles.expanded : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Logo */}
      <div className={styles.logoWrap}>
        <Image src="/assets/Logo-transparent.webp" alt="NRMB" width={38} height={38} />
        <div className={styles.logoText}>
          <span>Naveen Reddy</span>
          <small>Marriage Bureau</small>
        </div>
      </div>

      {/* Nav items */}
      <div className={styles.navItems}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.item} ${pathname === item.href ? styles.active : ''}`}
          >
            <span className={styles.itemIcon}>{item.icon}</span>
            <span className={styles.itemLabel}>{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.userRow}>
          <div className={styles.avatar}>👤</div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>{profile?.name?.split(' ')[0] ?? 'Member'}</div>
            <div className={styles.userTier}>{profile?.tier ?? 'VIP'}</div>
          </div>
        </div>
        <button className={styles.signout} onClick={handleSignOut}>
          <span className={styles.itemIcon}>⇠</span>
          <span className={styles.itemLabel}>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
