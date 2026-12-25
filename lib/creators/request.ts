import type { Locale } from '@/types';

/**
 * Yoca Creators — application and brand request: codes, limits and the server's
 * validation. The visitor's form sends codes, the panel shows the Turkish names
 * below, so the language of the form never changes the stored value.
 */
/** What a brand can ask for, in the order of the page (v34; 'ugc' and 'influencer' are the codes of v33). */
export const SERVICES = ['influencer', 'pr', 'launch', 'ambassador', 'ugc', 'digitalpr'] as const;
export type Service = (typeof SERVICES)[number];
/** A brand that has not decided yet: a code of its own since v34. Older rows carry both v33 services and data.unsure. */
export const UNSURE = 'unsure';
/** What a creator would like to join. 'influencer' has always meant campaigns on their own account. */
export const INTERESTS = ['influencer', 'pr', 'event', 'ambassador', 'ugc'] as const;
export type Interest = (typeof INTERESTS)[number];
export const CATEGORIES = ['beauty', 'skincare', 'fashion', 'fitness', 'travel', 'lifestyle', 'food', 'technology', 'gaming', 'automotive', 'home', 'entertainment', 'pets'] as const;
export const LANGUAGES = ['tr', 'en', 'az', 'ar', 'de', 'ru', 'fr', 'es'] as const;
/** Each language in its own words: the same list for every visitor. */
export const LANGUAGE_NAMES: Record<string, string> = { tr: 'Türkçe', en: 'English', az: 'Azərbaycanca', ar: 'العربية', de: 'Deutsch', ru: 'Русский', fr: 'Français', es: 'Español' };
export const PLATFORMS = ['instagram', 'tiktok', 'youtube', 'facebook', 'other'] as const;
export const USAGE = ['social', 'ads', 'web', 'store'] as const;
export const BUDGETS = ['open', 'to1', 'to3', 'to10', 'over10'] as const;
export const SOURCES = ['hero', 'menu', 'services', 'academy', 'closing', 'footer', 'creators', 'direct'] as const;

export const CREATOR_STATUS = ['new', 'review', 'approved', 'waitlist', 'rejected'] as const;
export const BRAND_STATUS = ['new', 'contact', 'proposal', 'won', 'lost'] as const;

/** Turkish names for the panel. */
export const TR = {
  service: { influencer: 'Influencer kampanyası', pr: 'PR ve ürün gönderimi', launch: 'Lansman ve etkinlik iletişimi', ambassador: 'Marka elçiliği', ugc: 'UGC ve içerik prodüksiyonu', digitalpr: 'Dijital PR', unsure: 'Henüz karar vermedi' } as Record<string, string>,
  interest: { influencer: 'Kampanya', pr: 'PR gönderimi', event: 'Etkinlik daveti', ambassador: 'Marka elçiliği', ugc: 'UGC' } as Record<string, string>,
  category: { beauty: 'Güzellik', skincare: 'Cilt bakımı', fashion: 'Moda', fitness: 'Fitness', travel: 'Seyahat', lifestyle: 'Yaşam', food: 'Yemek', technology: 'Teknoloji', gaming: 'Oyun', automotive: 'Otomobil', home: 'Ev', entertainment: 'Eğlence', pets: 'Evcil hayvan' } as Record<string, string>,
  language: { tr: 'Türkçe', en: 'İngilizce', az: 'Azerbaycanca', ar: 'Arapça', de: 'Almanca', ru: 'Rusça', fr: 'Fransızca', es: 'İspanyolca' } as Record<string, string>,
  platform: { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', facebook: 'Facebook', other: 'Diğer' } as Record<string, string>,
  usage: { social: 'Markanın sosyal medyası', ads: 'Ücretli reklam', web: 'Web sitesi ve satış sayfaları', store: 'Mağaza ve ekran' } as Record<string, string>,
  budget: { open: 'Henüz belli değil', to1: '1.000 € altı', to3: '1.000–3.000 €', to10: '3.000–10.000 €', over10: '10.000 € üstü' } as Record<string, string>,
  source: { hero: 'İlk ekran', menu: 'Üst menü', services: 'Hizmetler', academy: 'Akademi', closing: 'Kapanış', footer: 'Alt bilgi', creators: 'Influencer bölümü', direct: 'Doğrudan' } as Record<string, string>,
  creator: { new: 'Yeni', review: 'İnceleniyor', approved: 'Onaylandı', waitlist: 'Beklemede', rejected: 'Uygun değil' } as Record<string, string>,
  brand: { new: 'Yeni', contact: 'Görüşülüyor', proposal: 'Teklif verildi', won: 'Kazanıldı', lost: 'Kapandı' } as Record<string, string>,
};
/** The choices of one row in words; rows from before v34 say "not decided" with a mark. */
export const wishes = (row: { kind: 'creator' | 'brand'; services: string[]; data: Record<string, unknown> }) =>
  row.data.unsure ? TR.service.unsure : row.services.map((code) => (row.kind === 'creator' ? TR.interest : TR.service)[code] ?? code).join(', ');
export const OPEN: Record<'creator' | 'brand', string[]> = { creator: ['new', 'review'], brand: ['new', 'contact', 'proposal'] };

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const ACCOUNTS = ['instagram', 'tiktok', 'youtube', 'other', 'portfolio'] as const;
export const MIN_TEXT = 15;

/** One submission as it is stored. */
export interface Submission {
  kind: 'creator' | 'brand';
  name: string; email: string; company: string;
  services: string[];
  locale: Locale; source: string; submission_key: string;
  data: Record<string, string | string[] | boolean>;
}
export type FieldKey = 'name' | 'email' | 'company' | 'services' | 'instagram' | 'bio' | 'categories' | 'languages' | 'adult' | 'summary' | 'mediakit' | 'key';

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\u0000/g, '').trim().slice(0, max) : '');
const line = (v: unknown, max = 300) => text(v, max).replace(/\s+/g, ' ');
const pick = <T extends string>(v: unknown, all: readonly T[]): T[] => (Array.isArray(v) ? all.filter((x) => v.includes(x)) : []);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const LINK = /[a-z0-9-]+\.[a-z]{2,}/i;
/** Codes of this kind of form, in the order of the lists; "not decided" stands alone. */
const chosen = (kind: 'creator' | 'brand', v: unknown): string[] => (kind === 'creator' ? pick(v, INTERESTS) : Array.isArray(v) && v.includes(UNSURE) ? [UNSURE] : pick(v, SERVICES));

/** Which fields still need something. Used by the form before sending and by the server afterwards. */
export function missing(kind: 'creator' | 'brand', v: Record<string, unknown>): FieldKey[] {
  const out: FieldKey[] = [];
  if (kind === 'brand' && !line(v.company)) out.push('company');
  if (!line(v.name)) out.push('name');
  if (!EMAIL.test(line(v.email, 190))) out.push('email');
  if (kind === 'brand' && !chosen(kind, v.services).length) out.push('services');
  if (kind === 'creator') {
    if (!ACCOUNTS.some((key) => line(v[key]))) out.push('instagram');
    if (!pick(v.categories, CATEGORIES).length) out.push('categories');
    // Interests, languages and a few words about oneself are welcome, never required.
    if (line(v.mediakit) && !LINK.test(line(v.mediakit))) out.push('mediakit');
    if (v.adult !== true) out.push('adult');
  } else if (text(v.summary, 2000).length < MIN_TEXT) out.push('summary');
  return out;
}

export function readSubmission(v: Record<string, unknown>): { ok: true; value: Submission } | { ok: false; fields: FieldKey[] } {
  const kind = v.kind === 'creator' ? 'creator' : v.kind === 'brand' ? 'brand' : null;
  if (!kind || !UUID.test(String(v.key ?? ''))) return { ok: false, fields: ['key'] };
  const fields = missing(kind, v);
  if (fields.length) return { ok: false, fields };
  const data: Submission['data'] = kind === 'creator'
    ? { ...Object.fromEntries(ACCOUNTS.map((key) => [key, line(v[key])])), categories: pick(v.categories, CATEGORIES), languages: pick(v.languages, LANGUAGES), bio: text(v.bio, 1500), mediakit: line(v.mediakit), city: line(v.city, 120), phone: line(v.phone, 60), adult: true }
    : { summary: text(v.summary, 2000), market: line(v.market), platforms: pick(v.platforms, PLATFORMS), amount: line(v.amount, 120), budget: pick([v.budget], BUDGETS)[0] ?? '', usage: pick(v.usage, USAGE), date: line(v.date, 120), site: line(v.site), phone: line(v.phone, 60) };
  // Empty optional answers are left out, so the panel shows only what was written.
  for (const [key, value] of Object.entries(data)) if (value === '' || (Array.isArray(value) && !value.length)) delete data[key];
  const locale = (['tr', 'en', 'az', 'ar'] as Locale[]).find((l) => l === v.locale) ?? 'en';
  return { ok: true, value: { kind, name: line(v.name, 190), email: line(v.email, 190).toLowerCase(), company: kind === 'brand' ? line(v.company, 190) : '', services: chosen(kind, v.services), locale, source: (SOURCES as readonly string[]).includes(String(v.source)) ? String(v.source) : 'direct', submission_key: String(v.key).toLowerCase(), data } };
}

/** Same answers twice, whatever the order of the keys. */
export const fingerprint = (s: Pick<Submission, 'kind' | 'name' | 'email' | 'company' | 'services' | 'data'>) =>
  JSON.stringify([s.kind, s.name.toLowerCase(), s.email.toLowerCase(), s.company.toLowerCase(), [...s.services].sort(), Object.keys(s.data).sort().map((k) => [k, s.data[k]])]);
