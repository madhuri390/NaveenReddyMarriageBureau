'use client';
import { useState, useEffect } from 'react';

const MOBILE_BREAKPOINT = 768;

export function useDevice() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    check();
    const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    mq.addEventListener('change', check);
    return () => mq.removeEventListener('change', check);
  }, []);

  return {
    isMobile,
    isDesktop: isMobile === null ? null : !isMobile,
    isReady: isMobile !== null,
  };
}
