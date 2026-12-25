import { sourcesOf } from '@/lib/creators/photos';
import { say, type PublicPhoto } from '@/lib/creators/site';
import type { Locale } from '@/types';

/** Where the first screen shows the vertical picture; creators.css asks the same question. */
export const TALL = '(max-width: 767px), (orientation: portrait)';

/**
 * One photograph in the size and format the device needs. tall: a second crop
 * of the same scene for phones. The words are for people who do not see it;
 * plain: the picture only decorates what is said beside it.
 */
export default function Pic({ photo, tall, locale, sizes, first, plain, className }: { photo: PublicPhoto; tall?: PublicPhoto; locale: Locale; sizes: string; /** On the first screen: loaded at once. */ first?: boolean; plain?: boolean; className?: string }) {
  const wide = sourcesOf(photo);
  const high = tall && sourcesOf(tall);
  return (
    <picture className={className}>
      {high?.avif && <source media={TALL} type="image/avif" srcSet={high.avif} sizes="100vw" />}
      {high && <source media={TALL} srcSet={high.set || high.src} sizes="100vw" />}
      {wide.avif && <source type="image/avif" srcSet={wide.avif} sizes={sizes} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={wide.src} srcSet={wide.set || undefined} sizes={sizes} alt={plain ? '' : say(photo.alt, locale)} width={photo.width} height={photo.height} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : undefined} decoding={first ? 'sync' : 'async'} style={{ '--fm': `${(tall ?? photo).focus.mobile.join('% ')}%`, '--fd': `${photo.focus.desktop.join('% ')}%` } as React.CSSProperties} />
    </picture>
  );
}
