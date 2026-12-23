import { NextRequest } from 'next/server';
import { BUILT_IN_ARTICLES, readText, SLUG } from '@/lib/creators/academy';
import { creatorsAdmin, dbFail, done, fail, previewOnLive, refreshCreators } from '@/lib/creators/server';

/**
 * Creators Admin — Academy (admin and editor), see v33.
 * While the table is empty the site shows the built-in articles; the first
 * change copies them in, so none of them disappears.
 * POST save { slug, draft, isNew? } · publish { slug } · visible { slug, visible } · move { slug, by }
 */
export const dynamic = 'force-dynamic';
type Row = { slug: string; position: number; visible: boolean; draft: unknown; published: unknown; updated_by?: string; updated_at?: string; published_at?: string | null };
const seed = (): Row[] => BUILT_IN_ARTICLES.map((a, i) => ({ slug: a.slug, position: i, visible: true, draft: a.text, published: a.text }));

export async function GET(request: NextRequest) {
  const { stop, db } = await creatorsAdmin(request, ['admin', 'editor']);
  if (stop) return stop;
  const { data, error } = await db.from('creators_academy').select('*').order('position').order('slug');
  if (error) return dbFail(error);
  return done({ rows: data?.length ? data : seed(), builtIn: !data?.length, readOnly: previewOnLive() });
}

export async function POST(request: NextRequest) {
  const { stop, db } = await creatorsAdmin(request, ['admin', 'editor'], true);
  if (stop) return stop;
  const body = (await request.json().catch(() => ({}))) as { action?: string; slug?: string; draft?: unknown; isNew?: boolean; visible?: boolean; by?: number };
  const slug = String(body.slug ?? '');
  if (!SLUG.test(slug) || slug.length > 80) return fail('Adres yalnız küçük harf, rakam ve tire içerebilir.', 422);
  const count = await db.from('creators_academy').select('slug,position').order('position').order('slug');
  if (count.error) return dbFail(count.error);
  let rows = count.data as Array<{ slug: string; position: number }>;
  if (!rows.length) {
    const { error } = await db.from('creators_academy').insert(seed());
    if (error) return dbFail(error);
    rows = seed();
  }
  const known = rows.some((r) => r.slug === slug);
  if (body.isNew ? known : !known) return fail(body.isNew ? 'Bu adreste bir yazı var.' : 'Yazı bulunamadı.', 409);
  const table = () => db.from('creators_academy');
  let error = null;
  if (body.action === 'save') {
    const draft = readText(body.draft);
    ({ error } = body.isNew ? await table().insert({ slug, draft, position: rows.length, visible: false }) : await table().update({ draft }).eq('slug', slug));
  } else if (body.action === 'publish') {
    const found = await table().select('draft').eq('slug', slug).single();
    if (found.error) return dbFail(found.error);
    const text = readText(found.data.draft);
    const half = Object.entries(text).filter(([, t]) => t.on && !(t.title && t.summary && t.body)).map(([l]) => l.toUpperCase());
    if (half.length) return fail(`${half.join(', ')}: açık olan dilde başlık, özet ve metin dolu olmalı.`, 422);
    if (!Object.values(text).some((t) => t.on)) return fail('En az bir dil açık olmalı.', 422);
    ({ error } = await table().update({ published: text, visible: true }).eq('slug', slug));
  } else if (body.action === 'visible') {
    ({ error } = await table().update({ visible: body.visible === true }).eq('slug', slug));
  } else if (body.action === 'move') {
    const order = rows.map((r) => r.slug);
    const at = order.indexOf(slug);
    const to = at + (body.by === -1 ? -1 : 1);
    if (to < 0 || to >= order.length) return done();
    [order[at], order[to]] = [order[to], order[at]];
    for (const [i, one] of order.entries()) ({ error } = await table().update({ position: i }).eq('slug', one));
  } else return fail('Bilinmeyen işlem.', 400);
  if (error) return dbFail(error);
  refreshCreators();
  return done();
}
