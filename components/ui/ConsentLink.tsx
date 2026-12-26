'use client';

import { CONSENT_OPEN } from '@/lib/consent';

/** Opens the cookie choice again (CookieConsent), so a permission can be changed or withdrawn at any time. */
export default function ConsentLink({ children, className }: { children: React.ReactNode; className?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN))}>{children}</button>;
}
