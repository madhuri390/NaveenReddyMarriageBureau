'use client';
import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

export function ToastProvider() {
  const { toast, clearToast } = useStore();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toast) return;
    const bar = barRef.current;
    if (!bar) return;
    bar.classList.add('show');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      bar.classList.remove('show');
      setTimeout(clearToast, 350);
    }, 3200);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div ref={barRef} className="toast-bar" role="status" aria-live="polite">
      {toast.message}
    </div>
  );
}
