'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useRef, useState } from 'react';
import Film from '@/components/creators/Film';
import { useStill } from '@/components/creators/motion';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { posterSet, say, thumbnail, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

const SIZES = '(min-width: 1024px) 28vw, (min-width: 640px) 380px, 66vw';

/** The offer, one film and the idea behind it. Choosing another example changes film, question and idea together. */
export default function Hero({ t, films, words, concept, base, locale }: { t: CreatorsCopy['hero']; films: SiteFilm[]; words: CreatorsCopy['film']; concept: string; base: string; locale: Locale }) {
  const [at, setAt] = useState(0);
  const [play, setPlay] = useState(0);
  const still = useStill();
  const stage = useRef<HTMLDivElement>(null);
  const film = films[at] ?? films[0];
  const first = films[0];
  const watch = () => {
    stage.current?.scrollIntoView({ block: window.innerWidth < 1024 ? 'start' : 'nearest', behavior: still ? 'auto' : 'smooth' });
    setPlay((n) => n + 1);
  };
  const choose = (index: number) => {
    if (index === at) return;
    setAt(index);
    if (!still) setPlay((n) => n + 1);
  };
  const facts = [[t.idea, say(film.idea, locale)], [t.use, say(film.use, locale)]].filter(([, text]) => text);
  const notes = [film.kind === 'concept' ? t.made : '', say(film.note, locale)].filter(Boolean);
  return (
    <section id="top" className="cr-hero" style={{ '--hero-ar': film.width / film.height } as React.CSSProperties}>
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
          <button type="button" onClick={watch} className="cr-watch">{t.watch}</button>
        </div>
      </div>
      <div ref={stage} id="examples" className="cr-stand">
        <Film film={film} t={words} concept={concept} locale={locale} layout="open" priority sizes={SIZES} className="cr-hero-film" play={play} />
        {films.length > 1 && (
          <div role="group" aria-label={t.group} className="cr-picks">
            {films.map((one, index) => (
              <button key={one.id} type="button" aria-pressed={index === at} onClick={() => choose(index)}>
                <img src={thumbnail(one)} alt="" width={one.width} height={one.height} fetchPriority="low" style={{ objectPosition: `${one.focus.mobile[0]}% ${one.focus.mobile[1]}%` }} />
                <span>{say(one.format, locale) || say(one.name, locale)}</span>
              </button>
            ))}
          </div>
        )}
        <div className="cr-idea" aria-live="polite">
          {say(film.name, locale) && <h2>{say(film.name, locale)}</h2>}
          {facts.length > 0 && <dl>{facts.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>}
          {notes.length > 0 && <p>{notes.join(' ')}</p>}
        </div>
      </div>
    </section>
  );
}
