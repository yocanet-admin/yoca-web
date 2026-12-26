import { track } from '@vercel/analytics';
import { UNSURE } from '@/lib/creators/request';

/**
 * Yoca Creators — where a visitor came from and one event per stored form.
 *
 * form says which of the two it was (creator, or brand- and the services), so
 * brand requests and creator applications are counted apart.
 *
 * The event (see submitted) is sent only after the server says the row exists,
 * once per form. Never a name, phone, e-mail or anything typed in.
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

/**
 * One event per stored form, and the two forms are two different conversions:
 *
 *                          Vercel Analytics (cookieless, as before)        Google Analytics 4 (after consent only)
 *   brand request          creators_submit { form: "brand-launch", … }     generate_lead { service: "launch", campaign }
 *   creator application    creators_submit { form: "creator", … }          creator_application_submit { campaign }
 *
 * If a Meta pixel is ever installed the same two map to Lead and CreatorApplication; none is installed.
 * service is the short code of the chosen service, several joined with "-", "open" when undecided.
 * Never a name, an address, an account, free text or the id of the row. Advertising for brands optimises on
 * generate_lead only; an application of a creator is never counted as one.
 */
export const EVENT = { brand: 'generate_lead', creator: 'creator_application_submit' } as const;
export const serviceCode = (services: string[]) => services.filter((one) => one !== UNSURE && /^[a-z]{2,12}$/.test(one)).join('-') || 'open';

/** The submission keys already counted on this page: a repeated answer of the server for the same form is no second conversion. */
const counted = new Set<string>();

export function submitted(kind: 'creator' | 'brand', services: string[], key = '') {
  if (key && counted.has(key)) return;
  if (key) counted.add(key);
  let campaign = now;
  try {
    if (!campaign && allowed()) campaign = sessionStorage.getItem(KEY) ?? '';
  } catch {
    // as above
  }
  campaign = campaign || 'none';
  // Vercel Analytics keeps no cookie and no visitor. The admin's traffic page reads this event by its name.
  track('creators_submit', { form: formName(kind, services), campaign });
  // Google Analytics exists on the page only after consent (CookieConsent).
  if (allowed()) window.gtag?.('event', EVENT[kind], kind === 'brand' ? { service: serviceCode(services), campaign } : { campaign });
}
