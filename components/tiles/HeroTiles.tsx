'use client';

import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';
import { MARK } from '@/components/ui/HeroSymbol';

const SHAPES = ['mark', 'web', 'growth', 'flow', 'phone'];

/** Hero slot: the real mark is in the HTML; once the tiles run they take its exact place and start building. */
export default function HeroTiles({ labels }: { labels: string[] }) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setTimeout(() => {
      // Hold the shape while the hero is off screen or the tab is hidden.
      if (!document.hidden && window.scrollY < window.innerHeight * 0.8) setIndex((i) => (i + 1) % SHAPES.length);
      else setIndex(0);
    }, index === 0 ? 4200 : 2800);
    return () => window.clearTimeout(id);
  }, [index, reduced]);

  return (
    <div aria-hidden="true" className="relative h-[max(200px,34svh)] w-full lg:h-[min(60svh,540px)]">
      <div data-tiles={SHAPES[index]} className="absolute inset-0">
        <svg viewBox="0 0.62 67.43 68.42" className="tiles-fallback h-full w-full">
          <polygon points={MARK.y} fill="#F4F4F1" />
          <polygon points={MARK.lime} fill="#A2FF00" />
          <polygon points={MARK.green} fill="#40C401" />
        </svg>
      </div>
      <p className="absolute inset-x-0 -bottom-9 text-center text-[13px] font-bold text-subtle">{labels[index]}</p>
    </div>
  );
}
