import Link from 'next/link';
import type { CSSProperties } from 'react';
import Pic from '@/components/creators/Pic';
import Way, { Arrow } from '@/components/creators/Way';
import Cover from '@/components/creators/stage/Cover';
import Motion, { STAGE_ON } from '@/components/creators/stage/Motion';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { COVERS } from '@/lib/creators/photos';
import type { PublicSite } from '@/lib/creators/site';
import type { Locale } from '@/types';

/**
 * Yoca Creators V6 — the page as a stage. The markup is complete and readable
 * without script and with reduced motion (a cover, a list of services, the
 * invitation, two doors). Motion.tsx turns it into five scenes once motion is welcome.
 */
const var_ = (o: Record<string, string | number>) => o as CSSProperties;
/** Flood of each service and whether black or white type stands on it. */
export const FLOOD: Record<string, [string, 'dark' | 'light']> = { influencer: ['#0a0a0a', 'dark'], pr: ['#b4431f', 'dark'], launch: ['#1c2b57', 'dark'], ambassador: ['#2e4a2b', 'dark'], ugc: ['#ede6d8', 'light'], digitalpr: ['#a2ff00', 'light'] };

/** Letters that rise one by one. Arabic keeps its words whole: its letters join. */
function Rise({ text, locale, from = 0 }: { text: string; locale: Locale; from?: number }) {
  const parts = locale === 'ar' ? text.split(/(\s+)/) : Array.from(text);
  return <>{parts.map((one, i) => (/^\s+$/.test(one) ? ' ' : <span key={i} className="st-ch" style={var_({ '--i': from + i })}>{one}</span>))}</>;
}
function Words({ text }: { text: string }) {
  return <>{text.split(' ').map((one, i) => <span key={i} className="st-w"><span style={var_({ '--i': i })}>{one}</span></span>)}</>;
}

export default function Home({ t, photos, base, locale, guides }: { t: CreatorsCopy; photos: PublicSite['photos']; base: string; locale: Locale; guides: boolean }) {
  const list = t.services.main;
  const form = `${base}/creators/request-proposal?from=services&service=`;
  const side = [list[0], list[2], list[1], list[3], list[4], list[5]];
  const two = String(list.length).padStart(2, '0');
  return (
    <div className="st" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: STAGE_ON }} />
      <Motion />
      <i className="st-progress" aria-hidden="true" />

      {/* Scene 1: a lime line opens into a window, the window into the whole screen, the screen into one card of an arc. */}
      <section className="st-hero">
        <div className="st-pin">
          <h1 className="st-title cr-display" aria-label={t.hero.title.join(' ')}>
            <span className="st-l1" aria-hidden="true"><Rise text={t.hero.title[0]} locale={locale} /></span>
            <span className="st-l2" aria-hidden="true"><Rise text={t.hero.title[1]} locale={locale} from={6} /></span>
          </h1>
          {/* The same words once more above the photograph, as outlines: solid beside the window, drawn over it. */}
          <p className="st-title st-over cr-display" aria-hidden="true">
            <span className="st-l1"><Rise text={t.hero.title[0]} locale={locale} /></span>
            <span className="st-l2"><Rise text={t.hero.title[1]} locale={locale} from={6} /></span>
          </p>
          <div className="st-lens">
            <figure><Pic photo={photos.opening} tall={photos.openingTall} locale={locale} sizes="100vw" first /></figure>
            <i className="st-lime" aria-hidden="true" />
          </div>
          <div className="st-arc">
            <h2 className="cr-display st-arc-head"><Words text={t.sheet.label} /></h2>
            <ul>
              {side.map((one, i) => (
                <li key={one.key} data-j={list.indexOf(one)} style={var_({ '--k': i < 3 ? i - 3 : i - 2 })}>
                  <a href={`#service-${one.key}`}>
                    <figure><Pic photo={photos[one.key]} locale={locale} sizes="(min-width: 768px) 20vw, 46vw" plain /></figure>
                    <span>{one.name}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="st-arc-name cr-display" href={`#service-${list[0].key}`}><span>{list[0].name}</span><Arrow /></a>
          </div>
          {photos.opening.kind === 'concept' && <p className="st-cap">{t.concept}</p>}
          <div className="st-bar">
            <div>
              <Way href={`${base}/creators/request-proposal?from=hero`} className="cr-button cr-lime" ><span data-band="">{t.nav.brand}</span><Arrow /></Way>
              <Way href={`${base}/creators/apply?from=hero`} photo="creator" className="cr-button cr-paper"><span data-band="">{t.nav.apply}</span><Arrow /></Way>
            </div>
            <p className="st-eyebrow"><i aria-hidden="true" />{t.hero.eyebrow}</p>
          </div>
          <i className="st-cue" aria-hidden="true" />
        </div>
      </section>

      {/* Scene 2: one sentence, lit word by word. */}
      <section className="st-say">
        <p className="cr-display">{t.hero.text.split(' ').map((one, i) => <span key={i}>{one} </span>)}</p>
      </section>

      {/* Scene 3: six services as a deck of photographs; each one floods the stage with its colour. */}
      <section id="services" className="st-svc" style={var_({ '--n': list.length })}>
        {list.map((one, i) => <span key={one.key} id={`service-${one.key}`} className="st-anchor" style={var_({ '--i': i })} />)}
        <div className="st-pin">
          <h2 className="cr-display st-svc-title">{t.services.title}</h2>
          {/* Colour only: the circle opens these, never the words. */}
          <div className="st-floods" aria-hidden="true">{list.map((one) => <i key={one.key} data-tone={FLOOD[one.key]?.[1]} style={{ background: FLOOD[one.key]?.[0] }}><span className="st-ghost cr-display">{one.name}</span></i>)}</div>
          <ol className="st-list">
            {list.map((one, i) => {
              const photo = photos[one.key];
              return (
                <li key={one.key} data-tone={FLOOD[one.key]?.[1]} style={var_({ '--i': i, '--flood': FLOOD[one.key]?.[0] ?? '#0a0a0a' })}>
                  <p className="st-top cr-display" aria-hidden="true"><span>{t.services.title}</span><span className="st-count">{String(i + 1).padStart(2, '0')} <i>/ {two}</i></span></p>
                  <figure className="st-still"><Pic photo={photo} locale={locale} sizes="(min-width: 1024px) 34vw, 90vw" />{photo.kind === 'concept' && <figcaption>{t.concept}</figcaption>}</figure>
                  <div className="st-panel">
                    <h3 className="cr-display">{one.name}</h3>
                    <p>{one.text}</p>
                    {one.note && <p className="st-note">{one.note}</p>}
                    <ul aria-label={t.services.includes}>{one.scope.map((part) => <li key={part}>{part}</li>)}</ul>
                    <Way href={form + one.key} photo={one.key} className="cr-button st-go">{t.services.cta}<Arrow /></Way>
                  </div>
                  <div className="st-foot">
                    <p className="st-unsure"><span>{t.services.unsure}</span> <Way href={`${form}unsure`} className="cr-link">{t.services.unsureCta}</Way></p>
                    <nav className="st-rail" aria-label={t.services.title}>{list.map((other, j) => <a key={other.key} href={`#service-${other.key}`} aria-current={j === i ? 'true' : undefined} aria-label={other.name}>{String(j + 1).padStart(2, '0')}</a>)}</nav>
                  </div>
                </li>
              );
            })}
          </ol>
          {/* The same photographs as one deck: only this box moves, the words keep their place. */}
          <div className="st-deck" aria-hidden="true">
            {list.map((one) => <figure key={one.key} data-way={one.key} className="st-card"><Pic photo={photos[one.key]} locale={locale} sizes="(min-width: 1024px) 34vw, 70vw" plain />{photos[one.key].kind === 'concept' && <figcaption>{t.concept}</figcaption>}</figure>)}
          </div>
        </div>
      </section>

      {/* Scene 4: "make your own cover" — the portrait as the cover of a magazine, the subject on its strip. */}
      <section id="creator" className="st-call">
        <h2 className="cr-display" data-in=""><Words text={t.creator.title} /></h2>
        <div className="st-call-words">
          <p>{t.creator.text}</p>
          <Way href={`${base}/creators/apply?from=creators`} photo="creator" className="cr-button cr-black"><span data-band="">{t.nav.apply}</span><Arrow /></Way>
          {guides && <Link href={`${base}/creators/academy`} className="cr-link">{t.creator.guides}</Link>}
        </div>
        {/* A cover for every subject that has a portrait of its own; a slot without a picture has no button. */}
        <Cover
          label={t.form.fields}
          covers={COVERS.filter((one) => photos[one.slot]?.src).map((one) => ({
            key: one.slot,
            subject: t.form.categories[one.subject],
            accent: one.accent,
            figure: <figure className="st-face"><Pic photo={photos[one.slot]} locale={locale} sizes="(min-width: 1024px) 34vw, 90vw" />{photos[one.slot].kind === 'concept' && <figcaption>{t.concept}</figcaption>}</figure>,
          }))}
        />
      </section>

      {/* Scene 5: a running band of everything on offer, then two doors. */}
      <section className="st-end">
        <div className="st-marq cr-display" aria-hidden="true"><div>{[0, 1].map((n) => <span key={n}>{list.map((one) => <b key={one.key}>{one.name}<i /></b>)}</span>)}</div></div>
        <div className="st-doors">
          <Way href={`${base}/creators/request-proposal?from=closing`} className="st-door cr-lime">
            <h2 className="cr-display">{t.closing.brand}</h2><p>{t.closing.brandText}</p><span data-band="">{t.nav.brand}<Arrow /></span>
          </Way>
          <Way href={`${base}/creators/apply?from=closing`} className="st-door cr-paper">
            <h2 className="cr-display">{t.closing.creator}</h2><p>{t.closing.creatorText}</p><span data-band="">{t.nav.apply}<Arrow /></span>
          </Way>
        </div>
        <p className="st-big cr-display" aria-hidden="true" dir="ltr">{Array.from('CREATORS').map((one, i) => <span key={i} style={var_({ '--i': i })}>{one}</span>)}</p>
      </section>
    </div>
  );
}
