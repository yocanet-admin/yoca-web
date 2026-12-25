'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { MouseEvent, ReactNode } from 'react';

const PATIENCE = 600;
type Doc = Document & { startViewTransition?: (update: () => Promise<void>) => { skipTransition: () => void; finished: Promise<void> } };

/**
 * A way to one of the two applications. The photograph that belongs to it
 * (data-way) travels into the head of the next page. It is an ordinary link:
 * without the browser feature, with less motion, with a modifier key or when
 * the page needs longer than PATIENCE, the visitor simply gets the next page.
 */
export default function Way({ href, photo, className, children }: { href: string; photo: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    const doc = document as Doc;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const from = Array.from(document.querySelectorAll<HTMLElement>(`[data-way="${photo}"]`)).find((one) => {
      const box = one.getBoundingClientRect();
      return box.width > 0 && box.bottom > 0 && box.top < window.innerHeight && getComputedStyle(one).visibility !== 'hidden';
    });
    if (!from) return;
    event.preventDefault();
    from.style.setProperty('view-transition-name', 'cr-way');
    const change = doc.startViewTransition(async () => {
      router.push(href);
      const end = performance.now() + PATIENCE;
      while (performance.now() < end) {
        if (document.querySelector('[data-intake]')) return;
        await new Promise((resolve) => setTimeout(resolve, 16));
      }
      from.style.removeProperty('view-transition-name');
      change.skipTransition();
    });
    change.finished.catch(() => undefined).finally(() => from.style.removeProperty('view-transition-name'));
  };
  return <Link href={href} onClick={go} className={className}>{children}</Link>;
}
export const Arrow = () => <span aria-hidden="true" className="cr-arrow">↗</span>;
