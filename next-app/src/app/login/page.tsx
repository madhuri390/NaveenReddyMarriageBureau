'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';

// Login is now a global dialog. This route is kept for old links/bookmarks:
// it lands on home and opens the sign-in dialog.
export default function LoginPage() {
  const router = useRouter();
  const openLogin = useStore((s) => s.openLogin);

  useEffect(() => {
    router.replace('/');
    openLogin();
  }, [router, openLogin]);

  return null;
}
