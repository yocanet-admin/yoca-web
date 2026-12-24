import { NextResponse } from 'next/server';
import { getSite } from '@/lib/creators/server';

/** First frame of the current opening film, for the passage from the main site. */
export async function GET() {
  const { films: [opening] } = await getSite();
  return NextResponse.json({ poster: opening.poster, position: opening.focus.desktop.map((v) => v / 100) }, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=60' } });
}
export const dynamic = 'force-dynamic';
