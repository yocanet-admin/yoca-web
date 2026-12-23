'use client';

import { useEffect, useState, type RefObject } from 'react';

/** Index of the list row nearest to the reading line (lower on phones, where the shape is pinned above). */
export function useNearestRow(list: RefObject<HTMLElement | null>, enabled = true): number {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!enabled) return undefined;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const rows = Array.from(list.current?.children ?? []);
      const line = window.innerHeight * (window.innerWidth < 1024 ? 0.66 : 0.52);
      let best = 0;
      let distance = Infinity;
      rows.forEach((row, i) => {
        const rect = row.getBoundingClientRect();
        const d = Math.abs(rect.top + rect.height / 2 - line);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      setIndex(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [list, enabled]);
  return index;
}
