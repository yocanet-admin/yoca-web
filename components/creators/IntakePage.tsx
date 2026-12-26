import Intake from '@/components/creators/Intake';
import IntakeCover from '@/components/creators/IntakeCover';
import Pic from '@/components/creators/Pic';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { INTERESTS, SERVICES, SOURCES, UNSURE } from '@/lib/creators/request';
import { COVERS } from '@/lib/creators/photos';
import { getSite } from '@/lib/creators/server';
import { getDict } from '@/lib/i18n';
import type { Locale } from '@/types';

type Query = Record<string, string | string[] | undefined>;
/**
 * Shared page of the two applications, clear on its own when a campaign link
 * opens it. The photograph belongs to the choice that led here (Way.tsx lets it
 * travel into this place); on phones it is a narrow band, so the first field
 * starts on the first screen. The service chosen before is chosen here too.
 */
export default async function IntakePage({ kind, locale, base, query }: { kind: 'creator' | 'brand'; locale: Locale; base: string; query: Query }) {
  const { form, concept, services } = CREATORS_COPY[locale];
  const { legal } = getDict(locale);
  const { photos } = await getSite();
  const creator = kind === 'creator';
  const t = form[kind];
  // An address of an older campaign keeps working: its codes are among these.
  const wanted = String(query.service ?? '').split(',');
  const chosen: string[] = creator ? INTERESTS.filter((one) => wanted.includes(one)) : wanted.includes(UNSURE) ? [UNSURE] : SERVICES.filter((one) => wanted.includes(one));
  const picture = creator ? photos.creator : photos[SERVICES.find((one) => one === chosen[0]) ?? 'influencer'];
  return (
    <div className="cr-intake" data-intake={kind}>
      {creator ? (
        // The three cover portraits; one is shown, the first unless a cover was chosen on the home page (IntakeCover).
        <figure className="cr-intake-photo">
          {COVERS.filter((one) => photos[one.slot]?.src).map((one, i) => <div key={one.slot} className="cr-intake-face" data-cover={one.slot} data-on={i === 0 ? '' : undefined}><Pic photo={photos[one.slot]} locale={locale} sizes="(min-width: 1024px) 42vw, 100vw" first={i === 0} plain /></div>)}
          <IntakeCover />
          {picture.kind === 'concept' && <figcaption>{concept}</figcaption>}
        </figure>
      ) : (
        <figure className="cr-intake-photo"><Pic photo={picture} locale={locale} sizes="(min-width: 1024px) 42vw, 100vw" first plain />{picture.kind === 'concept' && <figcaption>{concept}</figcaption>}</figure>
      )}
      <div className="cr-intake-body">
        <h1 className="cr-display">{t.title}</h1>
        {/* "e-posta" is one word: no line ends inside it. */}
        <p className="cr-intake-lead">{t.text.replace(/(e)-(po)/g, '$1\u2060-\u2060$2')}</p>
        <Intake key={wanted.join()} kind={kind} t={form} names={services.main.map((one) => one.name)} locale={locale} base={base} services={chosen} source={SOURCES.find((one) => one === query.from) ?? 'direct'} legal={{ before: legal.formNoticeBefore, link: legal.formNoticeLink, after: legal.formNoticeAfter }} />
        <section className="cr-faq">
          <h2 className="cr-display">{form.faq}</h2>
          {t.faq.map((one) => <details key={one.q}><summary>{one.q}<span aria-hidden="true" className="cr-plus" /></summary><p>{one.a}</p></details>)}
        </section>
      </div>
    </div>
  );
}
