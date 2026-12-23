import { NextResponse } from 'next/server';
import { closedFor, projectOf, TEST_PROJECT } from '@/lib/creators/environment';
import { BUCKET } from '@/lib/creators/site';

/** To confirm a preview before testing on it: what it is connected to, in words. No key, no connection. */
export const dynamic = 'force-dynamic';
export function GET() {
  const stage = process.env.VERCEL_ENV ?? 'local';
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const closed = closedFor(stage, url);
  return NextResponse.json({ stage, creators: closed ? 'closed' : 'open', reason: closed, database: projectOf(url) === TEST_PROJECT ? 'test' : closed ? 'none' : stage, storage: closed ? null : BUCKET }, { headers: { 'Cache-Control': 'no-store' } });
}
