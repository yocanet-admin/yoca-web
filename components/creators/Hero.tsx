import Link from 'next/link';
import Film from '@/components/creators/Film';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

const SIZES = '(min-width: 1024px) 32vw, 66vw';

/** A creator talks to the visitor from the first frame. The words stand beside the film, never on it. */
export default function Hero({ t, film, words, concept, base, locale }: { t: CreatorsCopy['hero']; film: SiteFilm; words: CreatorsCopy['film']; concept: string; base: string; locale: Locale }) {
  return (
    <section id="top" className="cr-hero">
      {/* React lifts this into the head: the first frame starts before the scripts. */}
      <link rel="preload" as="image" href={film.poster} imageSrcSet={film.small ? `${film.small} 800w, ${film.poster} ${film.width}w` : undefined} imageSizes={film.small ? SIZES : undefined} fetchPriority="high" />
      <Film film={film} t={words} concept={concept} locale={locale} layout="side" priority sizes={SIZES} />
      <div className="cr-hero-copy">
        <h1 className="cr-display">{t.lines.map((line, i) => <span key={line}>{i > 0 && ' '}{line}</span>)}</h1>
        <p className="mt-3 max-w-[36ch] text-[17px] font-medium leading-snug lg:mt-7 lg:text-[24px]">{t.text}</p>
        <div className="cr-ways">
          <Link href={`${base}/creators/apply?from=hero`} className="cr-button cr-tight bg-[#A2FF00] text-black hover:bg-black hover:text-white">{t.creator}</Link>
          <Link href={`${base}/creators/request-proposal?from=hero`} className="cr-button cr-tight border-2 border-black text-black hover:bg-black hover:text-white">{t.brand}</Link>
        </div>
      </div>
    </section>
  );
}
