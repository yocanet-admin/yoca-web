import { unstable_cache, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { bearerToken, requireRole } from '@/lib/cockpit/auth';
import type { PanelRole } from '@/lib/admin/roles';
import { getSupabaseAsUser, getSupabaseServiceRole } from '@/lib/supabase';
import { BUILT_IN_ARTICLES, readArticle, type Article } from '@/lib/creators/academy';
import { BUILT_IN, publicSite, readDoc, type PublicSite } from '@/lib/creators/site';

/**
 * Yoca Creators — server side of the media document and the Academy (v33).
 * Whatever goes wrong with the database (not reachable, v33 not installed,
 * nothing published yet), the public site shows the built-in films and
 * articles. Failures are not cached, results for a minute; publishing from the
 * panel clears the cache at once.
 */
const TAG = 'creators';
export const refreshCreators = () => revalidateTag(TAG);

const ask = async (fn: string) => {
  const service = getSupabaseServiceRole();
  if (!service) throw new Error('no service role');
  const { data, error } = await service.rpc(fn).abortSignal(AbortSignal.timeout(2500));
  if (error) throw new Error(error.message);
  return data as unknown;
};
const storedSite = unstable_cache(() => ask('creators_public_site'), ['creators-site-v1'], { revalidate: 60, tags: [TAG] });
const storedAcademy = unstable_cache(() => ask('creators_public_academy'), ['creators-academy-v1'], { revalidate: 60, tags: [TAG] });

export async function getSite(): Promise<PublicSite> {
  try {
    const found = (await storedSite()) as { doc?: unknown; blocked?: unknown } | null;
    const doc = readDoc(found?.doc);
    if (doc) return publicSite(doc, Array.isArray(found?.blocked) ? found.blocked.map(String) : []);
  } catch {
    /* built-in films below */
  }
  return publicSite(BUILT_IN);
}

export async function getArticles(): Promise<Article[]> {
  try {
    const found = await storedAcademy();
    if (Array.isArray(found)) return found.flatMap((row) => { const a = readArticle((row as { slug: string }).slug, (row as { content: unknown }).content); return a ? [a] : []; });
  } catch {
    /* built-in articles below */
  }
  return BUILT_IN_ARTICLES;
}

/**
 * A Vercel preview without its own test database is connected to the live one.
 * Creators never writes from there: forms answer with an error, the panel is
 * read-only. A preview with staging variables (another project ref) works fully.
 */
const LIVE_REF = 'niopjfgucjbigelqzame';
export const previewOnLive = () => process.env.VERCEL_ENV === 'preview' && (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').includes(LIVE_REF);
export const PREVIEW_CLOSED = 'Bu önizleme canlı veritabanına bağlı olduğu için burada kayıt yapılmıyor.';

export const fail = (error: string, status: number, code?: string) => NextResponse.json({ ok: false, error, ...(code ? { code } : {}) }, { status, headers: { 'Cache-Control': 'no-store' } });
export const done = (body: object = {}) => NextResponse.json({ ok: true, ...body }, { headers: { 'Cache-Control': 'no-store' } });

/** Role check for every Creators admin route, then a client that acts as this user (RLS and history use the same identity). */
export async function creatorsAdmin(request: NextRequest, roles: PanelRole[], write = false) {
  const user = await requireRole(request, roles);
  if (!user) return { stop: fail('unauthorized', bearerToken(request) ? 403 : 401) } as const;
  if (write && previewOnLive()) return { stop: fail(PREVIEW_CLOSED, 409, 'preview') } as const;
  const db = getSupabaseAsUser(bearerToken(request));
  if (!db) return { stop: fail('Veritabanı bağlantısı yok.', 503) } as const;
  return { user, db } as const;
}

/** Database messages are Turkish where v33 raises them; a missing table gets its own sentence. */
export function dbFail(error: { message: string; code?: string; hint?: string | null }) {
  if (/schema cache|does not exist|Could not find/i.test(error.message)) return fail('Creators tabloları bu veritabanında yok. supabase/upgrade-v33-creators.sql çalıştırılmalı.', 503, 'missing');
  if (error.code === '42501') return fail('Bu işlem için yetkiniz yok.', 403);
  if (['P0001', 'P0002', '22023'].includes(error.code ?? '')) return fail(error.message, 409, error.hint ?? undefined);
  console.error('creators admin:', error.message);
  return fail('Kaydedilemedi. Tekrar deneyin.', 500);
}
