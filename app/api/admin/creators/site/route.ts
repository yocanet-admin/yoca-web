import { NextRequest } from 'next/server';
import { checkFile } from '@/lib/creators/files';
import { creatorsAdmin, dbFail, done, fail, refreshCreators } from '@/lib/creators/server';
import { allFilms, mediaFile, problems, readDoc } from '@/lib/creators/site';

/**
 * Creators Admin — media document (admin and editor), see v33.
 * GET                         draft, published version, older versions, permissions
 * POST save     { doc, expected }    writes the draft (never the live version)
 * POST publish  { expected, note }   checks the draft and its files, then publishes
 * POST discard                       deletes the draft
 * POST consent  { film, status, holder, scope, until }
 */
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const { stop, db } = await creatorsAdmin(request, ['admin', 'editor']);
  if (stop) return stop;
  const [versions, consents] = await Promise.all([
    db.from('creators_site').select('id,status,doc,note,created_by,updated_at,published_by,published_at').order('id', { ascending: false }).limit(30),
    db.from('creators_consents').select('*'),
  ]);
  const error = versions.error ?? consents.error;
  if (error) return dbFail(error);
  return done({ versions: versions.data ?? [], consents: consents.data ?? [] });
}

export async function POST(request: NextRequest) {
  const { stop, db } = await creatorsAdmin(request, ['admin', 'editor']);
  if (stop) return stop;
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const expected = typeof body.expected === 'string' ? body.expected : null;

  if (body.action === 'save') {
    const doc = readDoc(body.doc);
    if (!doc) return fail('Kayıt okunamadı.', 422);
    const { data, error } = await db.rpc('creators_site_save', { p_doc: doc, p_expected: expected });
    return error ? dbFail(error) : done(data as object);
  }
  if (body.action === 'publish') {
    const found = await db.from('creators_site').select('doc').eq('status', 'draft').maybeSingle();
    if (found.error) return dbFail(found.error);
    const doc = readDoc(found.data?.doc);
    if (!doc) return fail('Yayımlanacak taslak yok.', 409);
    const stops = problems(doc).filter((p) => p.stop).map((p) => p.text);
    const files = Array.from(new Set([...Object.values(doc.photos).flatMap((p) => [p.src, p.small]), ...allFilms(doc).filter((f) => f.visible).flatMap((f) => [f.src, f.poster, f.small])].map(mediaFile).filter((f): f is string => f !== null)));
    for (const problem of await Promise.all(files.map(checkFile))) if (problem) stops.push(problem);
    if (stops.length) return fail(stops.join(' '), 422, 'problems');
    const { error } = await db.rpc('creators_site_publish', { p_expected: expected, p_note: String(body.note ?? '').slice(0, 300) });
    if (error) return dbFail(error);
    refreshCreators();
    return done();
  }
  if (body.action === 'discard') {
    const { error } = await db.rpc('creators_site_discard');
    return error ? dbFail(error) : done();
  }
  if (body.action === 'consent') {
    const film = String(body.film ?? '');
    const status = String(body.status ?? '');
    if (!/^[a-z0-9-]{1,80}$/.test(film) || !['pending', 'approved', 'withdrawn'].includes(status)) return fail('İzin kaydı okunamadı.', 422);
    const until = /^\d{4}-\d{2}-\d{2}$/.test(String(body.until ?? '')) ? body.until : null;
    const { error } = await db.from('creators_consents').upsert({ film_id: film, status, holder: String(body.holder ?? '').trim().slice(0, 190), scope: String(body.scope ?? '').trim().slice(0, 1000), valid_until: until }, { onConflict: 'film_id' });
    if (error) return dbFail(error);
    refreshCreators();
    return done();
  }
  return fail('Bilinmeyen işlem.', 400);
}
