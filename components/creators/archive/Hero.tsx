'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Film from '@/components/creators/archive/Film';
import { OPEN_FILM, useStill } from '@/components/creators/motion';
import type { CreatorsCopy } from '@/components/creators/archive/copy';
import { posterSet, say, thumbnail, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

const SIZES = '(min-width: 1024px) 30vw, (min-width: 640px) 380px, 66vw';

/** The cover of the next film, fetched and decoded: until then the old picture and its title stay. A cover that cannot be loaded does not hold the change back. */
const ready = (film: SiteFilm) => {
  const cover = new Image();
  cover.sizes = SIZES;
  const set = posterSet(film);
  if (set) cover.srcset = set;
  cover.src = film.poster;
  return cover.decode().catch(() => undefined);
};

/** One message and one large film. Choosing another example changes film, title and details together, in the same frame. */
export default function Hero({ t, films, words, concept, base, locale }: { t: CreatorsCopy['hero']; films: SiteFilm[]; words: CreatorsCopy['film']; concept: string; base: string; locale: Locale }) {
  const [at, setAt] = useState(0);
  const [coming, setComing] = useState<number | null>(null);
  const [play, setPlay] = useState(0);
  const [over, setOver] = useState(0);
  const [running, setRunning] = useState(false);
  const [called, setCalled] = useState(false);
  const still = useStill();
  const stage = useRef<HTMLDivElement>(null);
  const picks = useRef<HTMLDivElement>(null);
  const wanted = useRef(0);
  const film = films[at] ?? films[0];
  const first = films[0];
  /** To the examples. A film that already runs goes on; the visitor is shown where the others are. */
  const watch = () => {
    stage.current?.scrollIntoView({ block: window.innerWidth < 1024 ? 'start' : 'nearest', behavior: still ? 'auto' : 'smooth' });
    if (!running) setPlay((n) => n + 1);
    picks.current?.querySelector<HTMLElement>('[aria-pressed="false"]')?.focus({ preventScroll: true });
    setCalled(true);
  };
  const choose = async (index: number) => {
    wanted.current = index;
    if (index === at) return setComing(null);
    setComing(index);
    await ready(films[index]);
    if (wanted.current !== index) return;
    setComing(null);
    setAt(index);
    if (!still) setPlay((n) => n + 1);
  };
  // Another part of the page asks for one film: it opens over the page.
  useEffect(() => {
    const open = async (event: Event) => {
      const index = films.findIndex((one) => one.id === (event as CustomEvent<string>).detail);
      if (index < 0) return;
      wanted.current = index;
      await ready(films[index]);
      if (wanted.current !== index) return;
      setComing(null);
      setAt(index);
      setOver((n) => n + 1);
    };
    window.addEventListener(OPEN_FILM, open);
    return () => window.removeEventListener(OPEN_FILM, open);
  }, [films]);
  const titleOf = (one: SiteFilm) => [say(one.name, locale), say(one.format, locale)].filter(Boolean).join(' · ');
  const facts = [[t.idea, say(film.idea, locale)], [t.use, say(film.use, locale)]].filter(([, text]) => text);
  const notes = [film.kind === 'concept' ? t.made : t.real, say(film.note, locale)].filter(Boolean);
  const about = (
    <div className="cr-about">
      <div className="cr-about-title">
        <p aria-live="polite">{titleOf(film)}</p>
        {/* The longest title keeps its place, so a change of film moves nothing. */}
        {films.filter((one) => one.id !== film.id).map((one) => <span key={one.id} aria-hidden="true">{titleOf(one)}</span>)}
      </div>
      <details className="cr-more">
        <summary>{t.about}<span aria-hidden="true" className="cr-plus" /></summary>
        <div>
          {facts.length > 0 && <dl>{facts.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>}
          <p>{notes.join(' ')}</p>
        </div>
      </details>
    </div>
  );
  return (
    <section id="top" className="cr-hero" style={{ '--hero-ar': first.width / first.height } as React.CSSProperties}>
      {/* React lifts this into the head: the first frame starts before the scripts. */}
      <link rel="preload" as="image" href={first.poster} imageSrcSet={posterSet(first)} imageSizes={first.small ? SIZES : undefined} fetchPriority="high" />
      {/* The title stands above the film on phones, so its font comes early. */}
      <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href={`/creators/fonts/${locale === 'ar' ? 'kufi-title-arabic' : 'archivo-title-latin'}.woff2`} />
      <div className="cr-hero-copy">
        <p className="cr-eyebrow">{t.eyebrow}</p>
        <h1 className="cr-display">{t.title}</h1>
        <p className="cr-lead">{t.text}</p>
        <div className="cr-ways">
          <Link href={`${base}/creators/request-proposal?from=hero`} className="cr-button bg-[#A2FF00] text-black hover:bg-black hover:text-white">{t.offer}</Link>
          {films.length > 1 && <button type="button" onClick={watch} className="cr-watch">{t.watch}</button>}
        </div>
      </div>
      <div ref={stage} id="examples" className="cr-stand">
        <Film film={film} t={words} concept={concept} locale={locale} layout="open" priority sizes={SIZES} className="cr-hero-film" play={play} over={over} onRunning={setRunning} about={about} />
        {films.length > 1 && (
          <div ref={picks} role="group" aria-label={t.group} className="cr-picks" data-called={called || undefined} onAnimationEnd={() => setCalled(false)}>
            {films.map((one, index) => (
              <button key={one.id} type="button" aria-pressed={index === at} aria-busy={index === coming || undefined} onClick={() => void choose(index)}>
                <img src={thumbnail(one)} alt="" width={one.width} height={one.height} fetchPriority="low" style={{ objectPosition: `${one.focus.mobile[0]}% ${one.focus.mobile[1]}%` }} />
                <span>{say(one.name, locale) || say(one.format, locale)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
