import { after, NextRequest, NextResponse } from 'next/server';
import { clientIp, rateLimited } from '@/lib/formGuard';
import { notifyCreators, summary, type Channels } from '@/lib/creators/notify';
import { fingerprint, readSubmission, type Submission } from '@/lib/creators/request';
import { creatorsClosed } from '@/lib/creators/environment';
import { logSpam, screenSubmission } from '@/lib/spam';
import { getSupabaseServiceRole } from '@/lib/supabase';

/**
 * Yoca Creators — application and brand request (v33: creators_requests).
 * Success is answered only when the row exists. The form sends one key per
 * filled-in form: a retry finds its own row. The same answers from the same
 * address within 30 minutes count as one as well. Unlike the older forms, a
 * submission that looks automated is told so instead of getting a silent "ok".
 * The visitor's texts for each code are in lib/creators/copy.ts.
 */
export const runtime = 'nodejs';
const WINDOW_MS = 30 * 60 * 1000;
const no = (code: string, status: number, more: object = {}) => NextResponse.json({ ok: false, code, ...more }, { status });

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== 'object') return no('invalid', 400);
  const read = readSubmission(body);
  if (!read.ok) return no('fields', 422, { fields: read.fields });
  const one = read.value;

  // Checked before the first connection: a preview never touches the live database.
  if (creatorsClosed()) return no('preview', 503);

  const verdict = screenSubmission({ honeypot: body.website, elapsed: body.elapsed, name: one.name, company: one.company, email: one.email, message: String(one.data.bio ?? one.data.summary ?? '') });
  if (verdict.spam) {
    await logSpam('creators', verdict.reasons);
    return no('spam', 422);
  }
  const db = getSupabaseServiceRole();
  if (!db) return no('failed', 503);

  // A retry of a stored form is answered before it can use up the hourly limit.
  const again = await db.from('creators_requests').select('id').eq('submission_key', one.submission_key).maybeSingle();
  if (again.data) return NextResponse.json({ ok: true, already: true, same: true });
  if (await rateLimited('creators', clientIp(request.headers))) return no('many', 429);

  const recent = await db.from('creators_requests').select('kind,name,email,company,services,data').eq('email', one.email).eq('kind', one.kind).gte('created_at', new Date(Date.now() - WINDOW_MS).toISOString()).limit(10);
  if ((recent.data ?? []).some((row) => fingerprint(row as Submission) === fingerprint(one))) return NextResponse.json({ ok: true, already: true });

  const { data, error } = await db.from('creators_requests').insert(one).select('id').single();
  if (error || !data) {
    if (error?.code === '23505') return NextResponse.json({ ok: true, already: true, same: true });
    console.error('creators request insert failed:', error?.message);
    return no('failed', 503);
  }
  after(async () => {
    // One message per channel, each result kept on its own (v35). Before v35 only the summary is written.
    const channels = await notifyCreators(data.id as string, one).catch((): Channels => ({ email: 'unknown', telegram: 'unknown' }));
    const { error: late } = await db.from('creators_requests').update({ notify_status: summary(channels), notify_channels: channels }).eq('id', data.id);
    if (late) await db.from('creators_requests').update({ notify_status: summary(channels) }).eq('id', data.id);
  });
  return NextResponse.json({ ok: true });
}
