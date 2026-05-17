'use client';
import { useDevice } from '@/hooks/useDevice';
import { HeroDesktop } from './HeroDesktop';
import { HeroMobile } from './HeroMobile';

export function Hero() {
  const { isMobile, isReady } = useDevice();
  if (!isReady) {
    // SSR / pre-hydration: render desktop by default (avoids CLS)
    return <HeroDesktop />;
  }
  return isMobile ? <HeroMobile /> : <HeroDesktop />;
}
