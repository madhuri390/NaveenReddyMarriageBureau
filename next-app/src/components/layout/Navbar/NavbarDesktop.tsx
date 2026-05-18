'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useStore } from '@/store/useStore';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Membership', href: '/membership' },
  { label: 'Our Branches', href: '/branches' },
  { label: 'Happy Stories', href: '/stories' },
  { label: 'Contact', href: '/contact' },
];

const DASH_LINKS = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Browse', href: '/browse' },
  { label: 'Liked', href: '/liked' },
  { label: 'Interested', href: '/interested' },
  { label: 'My Profile', href: '/my-profile' },
];

export function NavbarDesktop() {
  const pathname = usePathname();
  const router = useRouter();
  const { firebaseUser, profile, openLogin } = useStore();
  const isLoggedIn = !!firebaseUser;
  const [firstLoad, setFirstLoad] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem('_navAnimated')) {
      sessionStorage.setItem('_navAnimated', '1');
      setFirstLoad(true);
    }
  }, []);

  async function handleSignOut() {
    await signOut(auth);
    router.push('/');
  }

  return (
    <nav className={`${styles.navbar} ${firstLoad ? 'navbar-first-load' : ''}`}>
      <Link href={isLoggedIn ? '/dashboard' : '/'} className={styles.navLeft}>
        <Image src="/assets/Logo-transparent.webp" alt="NRMB" width={48} height={48} className={styles.logo} />
        <div className={styles.brandText}>
          <span className={styles.brandMain}>Naveen Reddy Marriage Bureau</span>
          <span className={styles.brandSub}>Exclusively · Reddy Community · Est. 2000</span>
        </div>
      </Link>

      <div className={styles.navLinks}>
        {(isLoggedIn ? DASH_LINKS : NAV_LINKS).map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className={styles.navRight}>
        {isLoggedIn ? (
          <>
            <div className={styles.acctBadge}>
              <span>👤</span>
              <div>
                <div className={styles.acctName}>{profile?.name?.split(' ')[0] ?? 'Member'}</div>
                <div className={styles.acctTier}>{profile?.tier ?? 'VIP'}</div>
              </div>
            </div>
            <button className={styles.btnNavIn} onClick={handleSignOut}>Sign Out</button>
          </>
        ) : (
          <>
            <button type="button" className={styles.btnNavIn} onClick={openLogin}>Login</button>
            <Link href="/signup" className={styles.btnNavUp}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
