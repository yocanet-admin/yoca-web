'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const CREATORS = /^\/(en|tr|az|ar)\/creators(\/|$)/;

/**
 * Watches for links that lead from Yoca to Creators or back and plays the
 * passage. Everything else (new tab, back/forward, reload, direct visits,
 * "reduce motion", other sites) is ordinary navigation.
 */
export default function WorldGate() {
  const router = useRouter();
  useEffect(() => {
    const target = (event: Event) => {
      const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || link.target || link.hasAttribute('download') || link.hasAttribute('hreflang') || link.origin !== window.location.origin) return null;
      if (/^\/admin(\/|$)/.test(link.pathname) || /^\/admin(\/|$)/.test(window.location.pathname)) return null;
      const to = CREATORS.test(link.pathname);
      return to === CREATORS.test(window.location.pathname) ? null : { href: link.pathname + link.search + link.hash, to };
    };
    let loader: Promise<typeof import('@/components/creators/gate')> | null = null;
    const ready = () => (loader ??= import('@/components/creators/gate'));
    const warm = (event: Event) => {
      const next = target(event);
      if (!next) return;
      void ready().then((gate) => next.to && gate.warm());
      router.prefetch(next.href);
    };
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const next = target(event);
      if (!next || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      event.preventDefault();
      event.stopPropagation();
      ready().then(
        ({ pass }) => pass(next.to, () => router.push(next.href), () => window.location.assign(next.href)),
        () => window.location.assign(next.href),
      );
    };
    document.addEventListener('pointerover', warm, { passive: true });
    document.addEventListener('touchstart', warm, { passive: true });
    document.addEventListener('click', click, true);
    return () => {
      document.removeEventListener('pointerover', warm);
      document.removeEventListener('touchstart', warm);
      document.removeEventListener('click', click, true);
    };
  }, [router]);
  return null;
}
