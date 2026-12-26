/**
 * Yoca — the visitor's choice about optional measurement, in one place.
 *
 * Stored in localStorage as { analytics, marketing, ts }. Two separate permissions:
 *   analytics   site statistics (Google Analytics 4; on Yoca Creators also Vercel Web Analytics)
 *   marketing   advertising measurement (Meta Pixel)
 * No choice yet reads as null. A choice saved before the marketing permission existed ({ analytics, ts })
 * reads as marketing: false — an old "accept" was given for statistics only.
 */
export const CONSENT_STORAGE_KEY = 'yoca_consent';
/** Fired on window after every saved choice; detail is the new Consent. */
export const CONSENT_EVENT = 'yoca:consent';
/** Fire on window to show the choice again (the "cookie preferences" link). */
export const CONSENT_OPEN = 'yoca:consent-open';

export interface Consent { analytics: boolean; marketing: boolean }

export function parseConsent(raw: string | null): Consent | null {
  try {
    const stored = JSON.parse(raw ?? 'null') as { analytics?: unknown; marketing?: unknown } | null;
    if (!stored || typeof stored !== 'object') return null;
    return { analytics: stored.analytics === true, marketing: stored.marketing === true };
  } catch {
    return null;
  }
}

export function readConsent(): Consent | null {
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeConsent(consent: Consent): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ ...consent, ts: Date.now() }));
  } catch {
    // storage unavailable: the choice holds for this page only (see held)
  }
  held = consent;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
}

/** The choice of this page view when storage is unavailable. */
let held: Consent | null = null;
/** What may run right now. Read at every send, so a withdrawal counts from the next event on. */
export const may = (what: keyof Consent): boolean => typeof window !== 'undefined' && (readConsent() ?? held)?.[what] === true;

/** Yoca Creators pages (with or without a language in front): there, Vercel Web Analytics also waits for the analytics permission. */
export const isCreatorsPath = (pathname: string) => /^\/(?:[a-z]{2}\/)?creators(?:\/|$)/.test(pathname);
