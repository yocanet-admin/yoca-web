'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { MouseEvent, ReactNode } from 'react';
import { carry } from '@/components/creators/carry';

/**
 * A way to one of the two applications. photo: the picture the next page shows;
 * when it is on the screen it moves over (carry.ts), otherwise the colour of the
 * button leads there. It stays an ordinary link: new tab, no script, less motion,
 * an old browser or a slow page all simply open the application.
 */
export default function Way({ href, photo = '', className, children }: { href: string; photo?: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !('animate' in event.currentTarget) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    carry(event.currentTarget, photo, () => router.push(href));
  };
  return <Link href={href} onClick={go} className={className}>{children}</Link>;
}
export const Arrow = () => <span aria-hidden="true" className="cr-arrow">↗</span>;
