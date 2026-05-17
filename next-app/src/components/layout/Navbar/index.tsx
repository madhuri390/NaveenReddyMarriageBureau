'use client';
import { useEffect, useState } from 'react';
import { NavbarDesktop } from './NavbarDesktop';
import { NavbarMobile } from './NavbarMobile';

// The full desktop nav (brand + 6 links + 2 buttons) cannot fit on tablet
// widths, so the navbar collapses to the hamburger menu up to 1024px —
// covering iPad mini (768) and iPad portrait/landscape. This is independent
// of useDevice() (768) so the Hero is unaffected.
const NAV_COLLAPSE = 1024;

export function Navbar() {
  const [collapsed, setCollapsed] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${NAV_COLLAPSE}px)`);
    const update = () => setCollapsed(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // SSR / pre-hydration: render desktop by default (avoids blank header + CLS)
  if (collapsed === null) return <NavbarDesktop />;
  return collapsed ? <NavbarMobile /> : <NavbarDesktop />;
}
