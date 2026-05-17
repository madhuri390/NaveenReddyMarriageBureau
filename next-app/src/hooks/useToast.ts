'use client';
import { useStore } from '@/store/useStore';

export function useToast() {
  const showToast = useStore((s) => s.showToast);
  return showToast;
}
