'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CONSENT_OPEN, readConsent, writeConsent, type Consent } from '@/lib/consent';
import { applyConsent, OFFERS } from '@/lib/measurement';

export { CONSENT_STORAGE_KEY } from '@/lib/consent';

/**
 * Yoca — cookie consent banner.
 * Two optional permissions, each asked for by name (lib/consent.ts):
 *   analytics   Google Analytics 4, and Vercel Web Analytics on Yoca Creators pages
 *   marketing   Meta Pixel — offered only where one is configured (lib/measurement.ts, OFFERS)
 * Nothing optional starts before a choice. "Accept all" allows what is offered; "essential only"
 * refuses both; "preferences" lets the visitor pick one without the other. The choice persists in
 * localStorage and can be opened again from a "cookie preferences" link (ConsentLink), where a
 * withdrawal stops the services at once.
 * The admin panel (/admin) never loads measurement and never shows this floating banner over its
 * forms; it has its own Turkish, in-page notice (components/admin/AdminPrivacyNotice).
 */

interface CookieConsentProps {
  label: string;
  text: string;
  /** The text when advertising measurement is offered as well. */
  textAll: string;
  acceptAll: string;
  essentialOnly: string;
  choose: string;
  analytics: string;
  analyticsHint: string;
  marketing: string;
  marketingHint: string;
  save: string;
}

const isAdminPath = (p: string | null) => Boolean(p && (p === '/admin' || p.startsWith('/admin/')));

export default function CookieConsent(t: CookieConsentProps) {
  const [visible, setVisible] = useState(false);
  const [picking, setPicking] = useState(false);
  const [pick, setPick] = useState<Consent>({ analytics: false, marketing: false });
  const pathname = usePathname();
  const admin = isAdminPath(pathname);

  useEffect(() => {
    if (admin) { setVisible(false); return; }
    const stored = readConsent();
    if (stored === null) setVisible(true);
    else applyConsent(stored);
    const open = () => {
      setPick(readConsent() ?? { analytics: false, marketing: false });
      setPicking(true);
      setVisible(true);
    };
    window.addEventListener(CONSENT_OPEN, open);
    return () => window.removeEventListener(CONSENT_OPEN, open);
  }, [admin]);

  const decide = (choice: Consent) => {
    const consent = { analytics: choice.analytics, marketing: choice.marketing && OFFERS.marketing };
    writeConsent(consent);
    if (!consent.analytics) try { window.sessionStorage.removeItem('yoca_creators_campaign'); } catch { /* nothing kept */ }
    applyConsent(consent);
    setVisible(false);
    setPicking(false);
  };

  if (!visible || admin) return null;

  const rows = ([['analytics', t.analytics, t.analyticsHint], ['marketing', t.marketing, t.marketingHint]] as const).filter(([key]) => OFFERS[key]);

  return (
    <div
      role="region"
      aria-label={t.label}
      data-cookie-banner=""
      className="cookie-box glass fixed bottom-4 right-4 z-[150] grid max-h-[calc(100dvh-2rem)] w-[min(520px,calc(100vw-2rem))] gap-3.5 overflow-y-auto rounded-md p-5 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
    >
      <p className="text-[13px] leading-relaxed text-muted">{OFFERS.marketing ? t.textAll : t.text}</p>
      {picking && (
        <fieldset className="grid gap-2.5 border-0 p-0">
          <legend className="sr-only">{t.choose}</legend>
          {rows.map(([key, name, hint]) => (
            <label key={key} className="flex cursor-pointer items-start gap-3 text-[13px] leading-snug">
              <input type="checkbox" className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[#a2ff00]" checked={pick[key]} onChange={(e) => setPick({ ...pick, [key]: e.target.checked })} />
              <span><b className="block font-semibold text-white">{name}</b><span className="text-muted">{hint}</span></span>
            </label>
          ))}
        </fieldset>
      )}
      <div className="flex flex-wrap items-center gap-2.5">
        {picking ? (
          <button type="button" onClick={() => decide(pick)} className="btn-primary min-h-0 px-4 py-2 text-[13px]">{t.save}</button>
        ) : (
          <button type="button" onClick={() => decide({ analytics: true, marketing: true })} className="btn-primary min-h-0 px-4 py-2 text-[13px]">{t.acceptAll}</button>
        )}
        <button type="button" onClick={() => decide({ analytics: false, marketing: false })} className="btn-ghost min-h-0 px-4 py-2 text-[13px]">{t.essentialOnly}</button>
        {!picking && (
          <button type="button" aria-expanded={false} onClick={() => setPicking(true)} className="min-h-[36px] px-1 text-[13px] text-muted underline underline-offset-4 hover:text-white">{t.choose}</button>
        )}
      </div>
    </div>
  );
}
