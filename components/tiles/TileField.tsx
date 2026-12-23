'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';

/** The canvas the tiles live on. The engine loads after the page is usable. */
export default function TileField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    const begin = async () => {
      const [{ startTiles }] = await Promise.all([import('@/components/tiles/engine'), document.fonts?.ready]);
      if (!cancelled && ref.current) stop = startTiles(ref.current, reduced);
    };
    const idle = typeof window.requestIdleCallback === 'function';
    const handle = idle ? window.requestIdleCallback(begin, { timeout: 1500 }) : window.setTimeout(begin, 300);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      stop?.();
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[8] h-full w-full" />;
}
