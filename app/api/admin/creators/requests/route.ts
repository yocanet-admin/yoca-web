import { NextRequest } from 'next/server';
import { creatorsAdmin, dbFail, done, fail } from '@/lib/creators/server';
import { CHANNELS, notifyCreators, resendable, type Channel, type Channels, type Outcome } from '@/lib/creators/notify';
import { BRAND_STATUS, CREATOR_STATUS, type Submission } from '@/lib/creators/request';
import { getSupabaseServiceRole } from '@/lib/supabase';

/**
 * Creators Admin — applications and brand requests (admin only).
 * GET ?kind=creator|brand   the newest 1000 rows of one list, and who may be responsible
 * GET ?id=…                 one row with its notes and history
 * POST { id, status?, owner?, note? }
 * POST { id, action: 'renotify' }   sends the team notification again, only on the channels that failed
 * The list of admins is closed to every signed-in user (no policy on admin_users), so only that
 * one read uses the service role, after the role check. Everything else runs as the signed-in admin: RLS allows status and owner only, and
 * the history is written by the database (v33), not by this route.
 */
export const dynamic = 'force-dynamic';
const UUID = /^[0-9a-f-]{36}$/i;

export async function GET(request: NextRequest) {
  const { stop, db } = await creatorsAdmin(request, ['admin']);
  if (stop) return stop;
  const id = request.nextUrl.searchParams.get('id');
  if (id) {
    if (!UUID.test(id)) return fail('Kayıt bulunamadı.', 404);
    const [row, notes, events] = await Promise.all([
      db.from('creators_requests').select('*').eq('id', id).maybeSingle(),
      db.from('creators_notes').select('id,body,author,created_at').eq('request_id', id).order('created_at', { ascending: false }),
      db.from('creators_events').select('id,actor,field,old_value,new_value,created_at').eq('request_id', id).order('created_at', { ascending: false }),
    ]);
    const error = row.error ?? notes.error ?? events.error;
    if (error) return dbFail(error);
    if (!row.data) return fail('Kayıt bulunamadı.', 404);
    return done({ row: row.data, notes: notes.data ?? [], events: events.data ?? [] });
  }
  const kind = request.nextUrl.searchParams.get('kind') === 'brand' ? 'brand' : 'creator';
  const [rows, owners] = await Promise.all([
    db.from('creators_requests').select('id,kind,status,name,email,company,services,data,locale,source,owner_email,created_at').eq('kind', kind).order('created_at', { ascending: false }).limit(1000),
    (getSupabaseServiceRole() ?? db).from('admin_users').select('email').eq('role', 'admin').eq('status', 'active').order('email'),
  ]);
  if (rows.error) return dbFail(rows.error);
  if (owners.error) return dbFail(owners.error);
  return done({ rows: rows.data ?? [], owners: (owners.data ?? []).map((o) => o.email as string) });
}

export async function POST(request: NextRequest) {
  const { stop, db } = await creatorsAdmin(request, ['admin']);
  if (stop) return stop;
  const body = (await request.json().catch(() => ({}))) as { id?: string; status?: string; owner?: string | null; note?: string; action?: string };
  if (!body.id || !UUID.test(body.id)) return fail('Kayıt bulunamadı.', 404);
  if (body.action === 'renotify') return renotify(db, body.id);
  const found = await db.from('creators_requests').select('kind').eq('id', body.id).maybeSingle();
  if (found.error) return dbFail(found.error);
  if (!found.data) return fail('Kayıt bulunamadı.', 404);
  const patch: { status?: string; owner_email?: string | null } = {};
  if (body.status !== undefined) {
    if (!((found.data.kind === 'brand' ? BRAND_STATUS : CREATOR_STATUS) as readonly string[]).includes(body.status)) return fail('Bu durum bu kayıt türünde yok.', 422);
    patch.status = body.status;
  }
  if (body.owner !== undefined) patch.owner_email = body.owner || null;
  if (Object.keys(patch).length) {
    const { error } = await db.from('creators_requests').update(patch).eq('id', body.id);
    if (error) return dbFail(error);
  }
  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 4000) : '';
  if (note) {
    const { error } = await db.from('creators_notes').insert({ request_id: body.id, body: note });
    if (error) return dbFail(error);
  }
  return done();
}

/**
 * "Send the notification again": only an administrator, only for a stored row, only on the channels whose last
 * result allows it (resendable). Each channel is claimed in the database in one atomic step first, so a second
 * press, a second tab or a second administrator finds nothing left to send. No row is created or changed
 * otherwise, and nothing of this reaches the visitor or any measurement.
 */
async function renotify(db: Awaited<ReturnType<typeof creatorsAdmin>>['db'], id: string) {
  const service = getSupabaseServiceRole();
  if (!db || !service) return fail('Bildirim bu ortamda yeniden gönderilemiyor.', 503);
  const found = await db.from('creators_requests').select('kind,services,data,locale,notify_channels').eq('id', id).maybeSingle();
  if (found.error) return dbFail(found.error);
  if (!found.data) return fail('Kayıt bulunamadı.', 404);
  const before = (found.data.notify_channels ?? {}) as Channels;
  const mine: Channel[] = [];
  for (const channel of CHANNELS) {
    if (!resendable(channel, before[channel])) continue;
    const claim = await service.rpc('creators_notify_claim', { p_id: id, p_channel: channel, p_from: before[channel] });
    if (claim.error) return dbFail(claim.error);
    if (claim.data === true) mine.push(channel);
  }
  if (!mine.length) return done({ channels: before, sent: [] });
  // A refused channel starts afresh; an e-mail without a clear answer repeats the first attempt under its own key.
  const again = Object.fromEntries(mine.map((channel) => [channel, before[channel] === 'failed']));
  const results = await notifyCreators(id, found.data as unknown as Submission, mine, again).catch(() => Object.fromEntries(mine.map((channel) => [channel, 'unknown'])) as Channels);
  let channels: Channels = before;
  for (const channel of mine) {
    const saved = await service.rpc('creators_notify_done', { p_id: id, p_channel: channel, p_result: (results[channel] ?? 'unknown') as Outcome });
    if (saved.error) return dbFail(saved.error);
    if (saved.data) channels = saved.data as Channels;
  }
  return done({ channels, sent: mine });
}
