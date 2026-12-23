import { NextRequest } from 'next/server';
import { creatorsAdmin, dbFail, done, previewOnLive } from '@/lib/creators/server';
import { OPEN } from '@/lib/creators/request';

/** Creators Admin overview: what waits for somebody, counted from the stored rows. Admin only. */
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  const { stop, db } = await creatorsAdmin(request, ['admin']);
  if (stop) return stop;
  const [rows, site, academy, consents] = await Promise.all([
    db.from('creators_requests').select('id,kind,status,name,company,owner_email,created_at,notify_status').in('status', Array.from(new Set([...OPEN.creator, ...OPEN.brand]))).order('created_at', { ascending: true }).limit(1000),
    db.from('creators_site').select('id,status,updated_at,published_at').in('status', ['draft', 'published']),
    db.from('creators_academy').select('slug,visible,draft,published'),
    db.from('creators_consents').select('film_id,status'),
  ]);
  const error = rows.error ?? site.error ?? academy.error ?? consents.error;
  if (error) return dbFail(error);
  const articles = (academy.data ?? []) as Array<{ slug: string; draft: unknown; published: unknown }>;
  return done({
    open: rows.data ?? [],
    draft: (site.data ?? []).find((s) => s.status === 'draft') ?? null,
    published: (site.data ?? []).find((s) => s.status === 'published') ?? null,
    articlesWaiting: articles.filter((a) => JSON.stringify(a.draft) !== JSON.stringify(a.published)).length,
    consentsWaiting: (consents.data ?? []).filter((c) => c.status === 'pending').length,
    readOnly: previewOnLive(),
  });
}
