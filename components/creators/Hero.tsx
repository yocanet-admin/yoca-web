import Link from 'next/link';
import Film from '@/components/creators/Film';
import { OPENING } from '@/components/creators/photos';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { FRAME_SIZES, frames, HERO_CUES, HERO_FILM } from '@/lib/creators/films';
import type { Locale } from '@/types';

/** A creator talks to the visitor from the first frame. The words stand beside the film, never on it. */
export default function Hero({ t, film, concept, base, locale }: { t: CreatorsCopy['hero']; film: CreatorsCopy['film']; concept: string; base: string; locale: Locale }) {
  return (
    <section id="top" className="cr-hero">
      {/* React lifts this into the head: the first frame starts before the scripts. */}
      <link rel="preload" as="image" href={OPENING} imageSrcSet={frames(HERO_FILM)} imageSizes={FRAME_SIZES} fetchPriority="high" />
      <Film film={HERO_FILM} cues={HERO_CUES} t={film} locale={locale} alt={t.alt} label={concept} priority position="40% 20%" className="cr-hero-film" />
      <div className="cr-hero-copy">
        <h1 className="cr-display">{t.title}</h1>
        <p className="mt-3 max-w-[34ch] text-[17px] font-medium leading-snug lg:mt-7 lg:text-[24px]">{t.text}</p>
        <div className="mt-4 flex gap-2 lg:mt-10 lg:gap-3">
          <Link href={`${base}/creators/apply`} className="cr-button cr-tight flex-auto bg-[#A2FF00] text-black hover:bg-black hover:text-white lg:flex-none">{t.creator}</Link>
          <Link href={`${base}/creators/request-proposal`} className="cr-button cr-tight flex-auto border-2 border-black text-black hover:bg-black hover:text-white lg:flex-none">{t.brand}</Link>
        </div>
      </div>
    </section>
  );
}
