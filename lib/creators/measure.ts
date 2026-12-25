import { track } from '@vercel/analytics';
import { UNSURE } from '@/lib/creators/request';

/**
 * Yoca Creators — where a visitor came from and one event per stored form.
 *
 * form says which of the two it was (creator, or brand- and the services), so
 * brand requests and creator applications are counted apart.
 *
 * creators_submit { form, campaign } is sent only after the server says the row
 * exists, once per form. Never a name, phone, e-mail or anything typed in.
 * campaign is "source/medium/campaign" from the address of the landing page.
 * It lives in memory; it is kept for the browser session only when the visitor
 * accepted optional cookies. No advertising pixel is involved.
 */
const KEY = 'yoca_creators_campaign';
const PART = /^[a-z0-9][a-z0-9._-]{0,39}$/;
let now = '';

/** Short plain labels only: something that looks like an address or a phone number is dropped. */
export function campaignOf(search: string): string {
  const params = new URLSearchParams(search);
  const parts = ['utm_source', 'utm_medium', 'utm_campaign'].map((name) => {
    const value = (params.get(name) ?? '').trim().toLowerCase().replace(/\s+/g, '-');
    return PART.test(value) && !/\d{7,}/.test(value.replace(/[._-]/g, '')) ? value : '';
  });
  return parts[0] ? parts.map((part) => part || '-').join('/') : '';
}

export const formName = (kind: 'creator' | 'brand', services: string[]) => (kind === 'creator' ? 'creator' : `brand-${services.filter((one) => one !== UNSURE).join('-') || 'open'}`);

const allowed = () => {
  try {
    return (JSON.parse(localStorage.getItem('yoca_consent') ?? 'null') as { analytics?: boolean } | null)?.analytics === true;
  } catch {
    return false;
  }
};

export function arrive(search: string) {
  const campaign = campaignOf(search);
  if (campaign) now = campaign;
  try {
    if (now && allowed()) sessionStorage.setItem(KEY, now);
  } catch {
    // storage unavailable: memory is enough for this visit
  }
}

export function submitted(kind: 'creator' | 'brand', services: string[]) {
  let campaign = now;
  try {
    if (!campaign && allowed()) campaign = sessionStorage.getItem(KEY) ?? '';
  } catch {
    // as above
  }
  const event = { form: formName(kind, services), campaign: campaign || 'none' };
  track('creators_submit', event);
  // Google Analytics exists on the page only after consent (CookieConsent).
  if (allowed()) window.gtag?.('event', 'creators_submit', event);
}
