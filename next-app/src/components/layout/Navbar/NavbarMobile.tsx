'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useStore } from '@/store/useStore';
import styles from './Navbar.module.css';

const PUBLIC_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Membership', href: '/membership' },
  { label: 'Our Branches', href: '/branches' },
  { label: 'Happy Stories', href: '/stories' },
  { label: 'Contact', href: '/contact' },
];

const DASH_LINKS = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Browse Profiles', href: '/browse' },
  { label: 'Liked', href: '/liked' },
  { label: 'Interested in Me', href: '/interested' },
  { label: 'My Profile', href: '/my-profile' },
  { label: 'Membership', href: '/membership' },
];

export function NavbarMobile() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { firebaseUser, openLogin } = useStore();
  const isLoggedIn = !!firebaseUser;
  const [firstLoad, setFirstLoad] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem('_navAnimated')) {
      sessionStorage.setItem('_navAnimated', '1');
      setFirstLoad(true);
    }
  }, []);

  const links = isLoggedIn ? DASH_LINKS : PUBLIC_LINKS;

  async function handleSignOut() {
    setOpen(false);
    await signOut(auth);
    router.push('/');
  }

  function handleNav(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <>
      <nav className={`${styles.navbarMobile} ${firstLoad ? 'navbar-first-load' : ''}`}>
        <Link href={isLoggedIn ? '/dashboard' : '/'} className={styles.navLeft} onClick={() => setOpen(false)}>
          <Image src="/assets/Logo-transparent.webp" alt="NRMB" width={36} height={36} className={styles.logo} />
          <div className={styles.brandText}>
            <span className={styles.brandMainSm}>Naveen Reddy Marriage Bureau</span>
            <span className={styles.brandSubSm}>Exclusively · Reddy Community · Est. 2000</span>
          </div>
        </Link>

        <button
          className={`${styles.hamburger} ${open ? styles.hamburgerOpen : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Overlay */}
      {open && <div className={styles.mobOverlay} onClick={() => setOpen(false)} />}

      {/* Slide-down panel */}
      <div className={`${styles.mobPanel} ${open ? styles.mobPanelOpen : ''}`}>
        <div className={styles.mobLinks}>
          {links.map((link) => (
            <button
              key={link.href}
              className={`${styles.mobLink} ${pathname === link.href ? styles.mobLinkActive : ''}`}
              onClick={() => handleNav(link.href)}
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className={styles.mobBtns}>
          {isLoggedIn ? (
            <button className={styles.btnNavIn} onClick={handleSignOut}>Sign Out</button>
          ) : (
            <>
              <button className={styles.btnNavIn} onClick={() => { setOpen(false); openLogin(); }}>Login</button>
              <button className={styles.btnNavUp} onClick={() => handleNav('/signup')}>Sign Up</button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
