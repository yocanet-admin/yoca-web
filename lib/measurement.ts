import { may, type Consent } from '@/lib/consent';

/**
 * Yoca — the optional measurement services, started and stopped by the visitor's choice (lib/consent.ts).
 *
 *   analytics → Google Analytics 4 (NEXT_PUBLIC_GA4_ID)
 *   marketing → Meta Pixel        (NEXT_PUBLIC_META_PIXEL_ID)
 *
 * Each is loaded in exactly one way: here, by its own script, after its permission. No tag manager.
 * The real services exist only in the production build. Every other build (preview, staging, local) uses a
 * local receiver instead: the same calls are written to window.__yocaMeasure and nothing leaves the browser,
 * so test visits can never reach the live reports, whatever variables a preview happens to carry.
 * Nothing here ever receives a name, an address, a phone, an account, free text or the id of a row.
 */
const LIVE = process.env.CREATORS_STAGE === 'production';
const GA4_ID = LIVE && /^G-[A-Z0-9]{4,20}$/.test(process.env.NEXT_PUBLIC_GA4_ID ?? '') ? (process.env.NEXT_PUBLIC_GA4_ID as string) : '';
const PIXEL_ID = LIVE && /^\d{8,20}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '') ? (process.env.NEXT_PUBLIC_META_PIXEL_ID as string) : '';
/** Whether each permission has anything to switch on in this build; the choice is offered only for those. */
export const OFFERS = { analytics: true, marketing: Boolean(PIXEL_ID) || !LIVE } as const;

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
    __yocaMeasure?: Array<{ to: 'ga4' | 'meta'; name: string; params: Record<string, string> }>;
  }
}

const started = { analytics: false, marketing: false };
const record = (to: 'ga4' | 'meta', name: string, params: Record<string, string> = {}) => (window.__yocaMeasure ??= []).push({ to, name, params });

/** Removes the cookies a service left on this site and its parent domain. */
function forget(names: RegExp) {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim();
    if (name && names.test(name)) for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
  }
}

function startAnalytics() {
  if (GA4_ID) (window as unknown as Record<string, boolean>)[`ga-disable-${GA4_ID}`] = false;
  if (started.analytics) return;
  started.analytics = true;
  if (!GA4_ID) { if (!LIVE) record('ga4', 'page_view'); return; }
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  // gtag.js reads the arguments object itself, not an array.
  window.gtag = function gtag() { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, { anonymize_ip: true });
}

function stopAnalytics() {
  if (GA4_ID) (window as unknown as Record<string, boolean>)[`ga-disable-${GA4_ID}`] = true;
  forget(/^_ga(_|$)|^_gid$|^_gat/);
}

function startMarketing() {
  if (started.marketing) { if (PIXEL_ID) window.fbq?.('consent', 'grant'); return; }
  started.marketing = true;
  if (!PIXEL_ID) { if (!LIVE) record('meta', 'PageView'); return; }
  const fbq = function (...args: unknown[]) { if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue!.push(args); } as Fbq;
  fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = [];
  window.fbq = fbq; window._fbq = fbq;
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);
  // No automatic events: the pixel must not read buttons, page data or form fields by itself.
  fbq('set', 'autoConfig', false, PIXEL_ID);
  fbq('consent', 'grant');
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
}

function stopMarketing() {
  if (PIXEL_ID) window.fbq?.('consent', 'revoke');
  forget(/^_fbp$|^_fbc$/);
}

/** Brings the services in line with the choice: called at page load and after every change. */
export function applyConsent(consent: Consent | null) {
  if (consent?.analytics) startAnalytics(); else if (started.analytics || GA4_ID) stopAnalytics();
  if (consent?.marketing) startMarketing(); else if (started.marketing || PIXEL_ID) stopMarketing();
}

/** An event for Google Analytics 4; dropped without the analytics permission. */
export function analyticsEvent(name: string, params: Record<string, string>) {
  if (!may('analytics') || !started.analytics) return;
  if (GA4_ID) window.gtag?.('event', name, params);
  else if (!LIVE) record('ga4', name, params);
}

/** An event for the Meta Pixel; dropped without the marketing permission. standard: one of Meta's own names (Lead); otherwise a custom event. */
export function marketingEvent(name: string, params: Record<string, string>, standard: boolean) {
  if (!may('marketing') || !started.marketing) return;
  if (PIXEL_ID) window.fbq?.(standard ? 'track' : 'trackCustom', name, params);
  else if (!LIVE) record('meta', name, params);
}
