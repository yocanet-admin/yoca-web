import { NextResponse } from 'next/server';
import { getSite } from '@/lib/creators/server';
import { sourcesOf } from '@/lib/creators/photos';
import type { PublicPhoto } from '@/lib/creators/site';

/** The current cover in both crops, for the passage from the main site. */
export async function GET() {
  const { photos } = await getSite();
  const one = (photo: PublicPhoto, side: 'mobile' | 'desktop') => ({ poster: photo.small || sourcesOf(photo).src, position: photo.focus[side].map((v) => v / 100) });
  return NextResponse.json({ wide: one(photos.opening, 'desktop'), tall: one(photos.openingTall, 'mobile') }, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=60' } });
}
export const dynamic = 'force-dynamic';
