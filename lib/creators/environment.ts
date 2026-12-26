/**
 * Yoca Creators — which database Creators may talk to. Asked before every
 * connection it opens (reads, writes, uploads, notifications), on the server
 * and in the panel. Only names are compared; no key is read or shown.
 *
 *   production   the project's own database
 *   preview      only the confirmed test project; the live project, an unknown
 *                project or a missing address closes Creators
 *   local        anything but the live project
 *
 * The rest of Yoca keeps its own settings.
 */
export const LIVE_PROJECT = 'niopjfgucjbigelqzame';
export const TEST_PROJECT = 'lfszdzebopyhaxdmtogd';
export type Closed = 'missing' | 'live' | 'unknown';

export function projectOf(url: string | undefined): string {
  try {
    const { protocol, hostname } = new URL(url ?? '');
    return protocol === 'https:' ? (/^([a-z0-9]{20})\.supabase\.co$/.exec(hostname)?.[1] ?? '') : '';
  } catch {
    return '';
  }
}

/** Null: open. Otherwise why Creators stays closed. */
export function closedFor(stage: string | undefined, url: string | undefined): Closed | null {
  if (!url) return 'missing';
  if (stage === 'production') return null;
  // Also catches a proxy or a path that only carries the live project's name.
  if (url.includes(LIVE_PROJECT)) return 'live';
  if (stage === 'preview') return projectOf(url) === TEST_PROJECT ? null : 'unknown';
  return null;
}

/** VERCEL_ENV on the server; CREATORS_STAGE is the same word, written into the browser code at build time (next.config.mjs). */
export const creatorsClosed = () => closedFor(process.env.VERCEL_ENV || process.env.CREATORS_STAGE, process.env.NEXT_PUBLIC_SUPABASE_URL);

export const CLOSED_TEXT: Record<Closed, string> = {
  missing: 'Creators kapalı: bu ortamda veritabanı adresi tanımlı değil.',
  live: 'Creators kapalı: bu önizlemeye test veritabanı bağlanmadı. Canlı verilere bağlanılmıyor.',
  unknown: 'Creators kapalı: bu önizlemenin veritabanı doğrulanmış test projesi değil.',
};

/** Outside production a message may only go to a capture address, never to a real person. */
export const mayNotify = (env: Record<string, string | undefined> = process.env) =>
  env.VERCEL_ENV === 'production' || ((Boolean(env.NOTIFY_RESEND_ENDPOINT) || !env.RESEND_API_KEY) && (Boolean(env.NOTIFY_TELEGRAM_API) || !env.TELEGRAM_BOT_TOKEN));

/**
 * Where the link of a team notification leads: the panel of the very environment that stored the record.
 * Read on the server only, from what the platform or the project settings say, never from the request.
 *
 *   production   the public site
 *   preview      CREATORS_ADMIN_URL if set, otherwise the fixed address of the branch (VERCEL_BRANCH_URL)
 *   elsewhere    CREATORS_ADMIN_URL if set
 *
 * Outside production the live address is never used: without an address of its own the notification simply
 * carries no link. Only the origin is kept, so the link can carry no key, account or other parameter.
 */
export function adminBase(env: Record<string, string | undefined> = process.env, live = 'https://yoca.net'): string {
  if (env.VERCEL_ENV === 'production') return live;
  const own = env.CREATORS_ADMIN_URL || (env.VERCEL_ENV === 'preview' && env.VERCEL_BRANCH_URL ? `https://${env.VERCEL_BRANCH_URL}` : '');
  try {
    const url = new URL(own);
    const local = url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname);
    if ((url.protocol !== 'https:' && !local) || url.username || url.password) return '';
    return url.hostname === new URL(live).hostname || url.hostname.endsWith(`.${new URL(live).hostname}`) ? '' : url.origin;
  } catch {
    return '';
  }
}
