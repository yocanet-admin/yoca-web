'use client';

/* eslint-disable @next/next/no-img-element */
import { OPEN_FILM } from '@/components/creators/motion';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { oneProduct, say, stillOf, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

/**
 * The thinking behind the examples: how each film opens, its idea and where it
 * can be used. The picture is another moment than the cover above. The film
 * opens over the page in the one player of the first screen (Hero.tsx), and
 * closing it brings the visitor back here.
 */
export default function Ideas({ t, use, films, concept, locale }: { t: CreatorsCopy['ideas']; /** Label of the suggested use. */ use: string; films: SiteFilm[]; concept: string; locale: Locale }) {
  const shown = films.filter((film) => say(film.idea, locale)).slice(0, 3);
  if (shown.length < 2) return null;
  const one = oneProduct(films);
  const open = (film: SiteFilm) => window.dispatchEvent(new CustomEvent(OPEN_FILM, { detail: film.id }));
  return (
    <section id="ideas" className="cr-ideas">
      <div className="cr-ideas-head">
        <h2 className="cr-display">{one ? t.title : t.mixed}</h2>
        <p>{one ? t.text : t.mixedText}</p>
      </div>
      <ul>
        {shown.map((film) => (
          <li key={film.id}>
            {/* The button below says the same in words. */}
            <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => open(film)} className="cr-idea-picture"><img src={stillOf(film)} alt="" width={720} height={900} loading="lazy" decoding="async" /></button>
            <div>
              <h3>{film.captions[locale][0] ? (locale === 'ar' ? `«${film.captions[locale][0].text}»` : `“${film.captions[locale][0].text}”`) : say(film.name, locale)}</h3>
              <p>{say(film.idea, locale)}</p>
              {say(film.use, locale) && <p className="cr-idea-use"><span>{use}</span> {say(film.use, locale)}</p>}
              <button type="button" onClick={() => open(film)} aria-label={`${t.watch}: ${say(film.name, locale)}`} className="cr-idea-watch"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 3l12 7-12 7z" /></svg>{t.watch}</button>
            </div>
          </li>
        ))}
      </ul>
      {shown.some((film) => film.kind === 'concept') && <p className="cr-ideas-kind">{concept}</p>}
    </section>
  );
}
