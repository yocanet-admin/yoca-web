'use client';

import { useEffect, useState } from 'react';

/** One switch for everything that moves by itself on the Creators site (header button). */
const EVENT = 'creators:motion';
const KEY = 'yoca-creators-still';

export const isStill = () => {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return true;
  try {
    return window.sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};
export function setStill(value: boolean) {
  try {
    window.sessionStorage.setItem(KEY, value ? '1' : '0');
  } catch {
    // private mode: the choice lasts for this page
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
}
export function useStill() {
  const [still, set] = useState(true);
  useEffect(() => {
    set(isStill());
    const listen = (event: Event) => set((event as CustomEvent<boolean>).detail || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    window.addEventListener(EVENT, listen);
    return () => window.removeEventListener(EVENT, listen);
  }, []);
  return still;
}

/** How far an element has travelled through the window: 0 when `from` is reached, 1 at `to` (fractions of the window height, element top). */
export function useProgress(ref: React.RefObject<HTMLElement | null>, onChange: (progress: number) => void, pinned = false) {
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const p = pinned ? -box.top / Math.max(1, box.height - window.innerHeight) : (window.innerHeight - box.top) / (window.innerHeight + box.height);
      onChange(Math.min(1, Math.max(0, p)));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinned]);
}
