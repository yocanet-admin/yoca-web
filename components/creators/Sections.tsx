import Link from 'next/link';
import Pic from '@/components/creators/Pic';
import Way, { Arrow } from '@/components/creators/Way';
import { listed, readingTime, type Article } from '@/lib/creators/academy';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { say, type PublicSite, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

/** Real shoots with a recorded permission. Without one there is no section and no link to it. */
export function Works({ t, works, locale }: { t: CreatorsCopy['works']; works: SiteFilm[]; locale: Locale }) {
  if (!works.length) return null;
  return (
    <section id="projects" className="cr-works">
      <h2 className="cr-display">{t.title}</h2>
      <ul>
        {works.map((film) => (
          <li key={film.id}>
            {/* Nothing of the film is loaded before somebody starts it. */}
            <video src={film.src} poster={film.poster} controls playsInline preload="none" width={film.width} height={film.height} aria-label={say(film.alt, locale)}>
              {film.captions[locale].length > 0 && <track kind="captions" srcLang={locale} label={locale.toUpperCase()} src={`data:text/vtt,${encodeURIComponent(vtt(film.captions[locale]))}`} />}
            </video>
            <h3>{say(film.name, locale)}</h3>
            {say(film.note, locale) && <p>{say(film.note, locale)}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
const stamp = (s: number) => new Date(s * 1000).toISOString().slice(11, 23);
const vtt = (lines: SiteFilm['captions']['tr']) => `WEBVTT\n\n${lines.map((l) => `${stamp(l.from)} --> ${stamp(l.to)}\n${l.text}`).join('\n\n')}`;

/** The invitation to creators: one portrait, one page of paper. */
export function CreatorCall({ t, apply, concept, photo, base, guides, locale }: { t: CreatorsCopy['creator']; apply: string; concept: string; photo: PublicSite['photos']['creator']; base: string; /** Is there a guide in this language? */ guides: boolean; locale: Locale }) {
  return (
    <section id="creator" className="cr-call">
      <figure data-way="creator"><Pic photo={photo} locale={locale} sizes="(min-width: 768px) 56vw, 100vw" />{photo.kind === 'concept' && <figcaption>{concept}</figcaption>}</figure>
      <div>
        <h2 className="cr-display">{t.title}</h2>
        <p>{t.text}</p>
        <Way href={`${base}/creators/apply?from=creators`} photo="creator" className="cr-button cr-black">{apply}<Arrow /></Way>
        {guides && <Link href={`${base}/creators/academy`} className="cr-link">{t.guides}</Link>}
      </div>
    </section>
  );
}

/** Both ways in once more, side by side and equally large. */
export function Closing({ t, nav, base }: { t: CreatorsCopy['closing']; nav: CreatorsCopy['nav']; base: string }) {
  const half = (title: string, text: string, name: string, href: string, look: string) => (
    <Way href={`${base}/creators/${href}?from=closing`} className={look}>
      <h2 className="cr-display">{title}</h2>
      <p>{text}</p>
      <span data-band="">{name}<Arrow /></span>
    </Way>
  );
  return (
    <section className="cr-closing">
      {half(t.brand, t.brandText, nav.brand, 'request-proposal', 'cr-lime')}
      {half(t.creator, t.creatorText, nav.apply, 'apply', 'cr-paper')}
    </section>
  );
}

/** The Academy page: guides that exist in this language. */
export function Academy({ t, base, articles, locale }: { t: CreatorsCopy['academy']; base: string; articles: Article[]; locale: Locale }) {
  const list = listed(articles, locale);
  if (!list.length) return null;
  return (
    <section id="academy" className="min-h-svh bg-[#A2FF00] px-5 pb-20 pt-32 text-black sm:px-8 lg:px-10 lg:pt-40">
      <div className="mx-auto grid max-w-[1640px] gap-x-[5vw] gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h1 className="cr-display text-[clamp(42px,5vw,92px)] leading-[0.96]">{t.title}</h1>
          <p className="mt-5 max-w-[40ch] text-[18px] font-medium leading-snug lg:text-[20px]">{t.text}</p>
        </div>
        <ul>
          {list.map(({ slug, text }) => (
            <li key={slug} className="border-t-2 border-black last:border-b-2">
              <Link href={`${base}/creators/academy/${slug}`} className="group grid gap-2 py-6 lg:py-8">
                <span className="flex items-start justify-between gap-6 text-[clamp(23px,2.1vw,36px)] font-bold leading-[1.12] tracking-[-0.03em] underline-offset-4 group-hover:underline">{text[locale].title}<span aria-hidden="true" className="icon-arrow">→</span></span>
                <span className="max-w-[56ch] text-[17px] leading-snug">{text[locale].summary}</span>
                <span className="text-[15px] font-semibold">{readingTime(text[locale].body, t.reading)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
