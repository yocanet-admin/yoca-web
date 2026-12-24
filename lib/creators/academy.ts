import type { Locale } from '@/types';
import { ACADEMY_TEXTS } from '@/lib/creators/academyTexts';
import { markdownToText } from '@/lib/markdown';

/**
 * Yoca Creators — Academy articles. The three below ship with the code; the
 * panel (creators_academy, v33) takes over with its own copy as soon as an
 * editor saves one. A language that is switched off or empty is not listed
 * there, so nobody lands on an empty page.
 */
export interface Text { title: string; summary: string; body: string; on: boolean }
export interface Article { slug: string; text: Record<Locale, Text> }

const LOCALES: Locale[] = ['tr', 'en', 'az', 'ar'];
export const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const cut = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function readText(v: unknown): Record<Locale, Text> {
  const all = (v && typeof v === 'object' ? v : {}) as Record<string, Record<string, unknown> | undefined>;
  return Object.fromEntries(LOCALES.map((l) => [l, { title: cut(all[l]?.title, 160), summary: cut(all[l]?.summary, 300), body: cut(all[l]?.body, 20000), on: all[l]?.on === true }])) as Record<Locale, Text>;
}
export const readArticle = (slug: string, content: unknown): Article | null => (SLUG.test(slug) && content && typeof content === 'object' ? { slug, text: readText(content) } : null);
export const listed = (articles: Article[], locale: Locale) => articles.filter(({ text }) => text[locale].on && text[locale].title && text[locale].body);

export const BUILT_IN_ARTICLES: Article[] = ACADEMY_TEXTS.map(({ slug, ...text }) => ({ slug, text: Object.fromEntries(LOCALES.map((l) => [l, { ...text[l], on: true }])) as Record<Locale, Text> }));

/** Reading time from the real length of the text (210 words a minute). Short guides differ by seconds, so those are kept, to the nearest five; from three minutes up only minutes. */
export function readingTime(body: string, [minutes, both]: [string, string]): string {
  const seconds = Math.max(5, Math.round((markdownToText(body).split(' ').filter(Boolean).length / 210) * 12) * 5);
  if (seconds >= 180 || seconds % 60 === 0) return minutes.replace('{m}', String(Math.round(seconds / 60)));
  return both.replace('{m}', String(Math.floor(seconds / 60))).replace('{s}', String(seconds % 60));
}
