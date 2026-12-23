import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServiceRole } from '@/lib/supabase';
import { getSite } from '@/lib/creators/server';
import { creatorsClosed } from '@/lib/creators/environment';
import { BUCKET, isMediaFile, showsFile } from '@/lib/creators/site';

/**
 * Yoca Creators — films and pictures uploaded in the panel: /media/creators/<id>.<ext>
 * The bucket is private. A file is handed out only while the published version
 * shows it (visible, and with a valid usage permission when it is a real
 * shoot): a draft, a hidden or a withdrawn film answers 404. The visitor is
 * sent to a signed address of the storage, which also serves parts of a video
 * (needed by Safari) and is not bound to the function's size limit.
 */
export const dynamic = 'force-dynamic';
const HOURS = 2;

export async function GET(_request: NextRequest, props: { params: Promise<{ file: string }> }) {
  const { file } = await props.params;
  const no = (status: number) => new NextResponse(null, { status, headers: { 'Cache-Control': 'no-store' } });
  if (creatorsClosed() || !isMediaFile(file) || !showsFile(await getSite(), file)) return no(404);
  const service = getSupabaseServiceRole();
  if (!service) return no(503);
  const { data, error } = await service.storage.from(BUCKET).createSignedUrl(file, HOURS * 3600);
  if (error || !data?.signedUrl) return no(404);
  return NextResponse.redirect(data.signedUrl, { status: 302, headers: { 'Cache-Control': 'private, max-age=300' } });
}
export const HEAD = GET;
