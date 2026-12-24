/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import Film from '@/components/creators/Film';
import Flow from '@/components/creators/Flow';
import { listed, readingTime, type Article } from '@/lib/creators/academy';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { KAVRA_FILM, onlyBuiltIn, say, type PublicSite, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

/** Two products, two ways to show them. What was made with AI is said once here, about the films it is true for. */
export function Selected({ t, film, concept, locale, examples }: { t: CreatorsCopy['selected']; film: CreatorsCopy['film']; concept: string; locale: Locale; examples: SiteFilm[] }) {
  if (!examples.length) return null;
  const made = examples.filter((one) => one.kind === 'concept');
  const which = made.length < examples.length ? `${made.map((one) => `“${say(one.name, locale)}”`).join(', ')}: ` : '';
  const note = made.length > 0 && `${which}${[t.note.made, made.some((one) => one.id === KAVRA_FILM) && t.note.kavra, t.note.client].filter(Boolean).join(' ')}`;
  return (
    <section id="selected" className="scroll-mt-[72px] bg-[#F6F3EC] text-black">
      <div className="mx-auto grid max-w-[1720px] gap-x-6 gap-y-14 px-5 py-20 sm:grid-cols-2 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] lg:px-10 lg:py-32">
        <div className="sm:col-span-2 lg:col-span-1 lg:pe-[3vw]">
          <h2 className="cr-display text-[clamp(42px,4.8vw,88px)] leading-[0.96]">{t.title}</h2>
          <p className="mt-6 max-w-[38ch] text-[clamp(18px,1.35vw,21px)] font-medium leading-relaxed">{onlyBuiltIn(examples) ? t.textBuiltIn : t.text}</p>
          {note && <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-black/75">{note}</p>}
        </div>
        {examples.map((one, index) => (
          <figure key={one.id} className={index === 1 ? 'lg:mt-28' : ''}>
            <Film film={one} t={film} concept={concept} locale={locale} layout="under" sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw" />
            <figcaption className="mt-4 text-[clamp(20px,1.5vw,24px)] leading-snug tracking-[-0.02em]">
              {say(one.format, locale) && <><strong className="font-bold">{say(one.format, locale)}</strong> · </>}{say(one.name, locale)}
              {say(one.note, locale) && <span className="mt-1 block text-[16px] tracking-normal text-black/70">{say(one.note, locale)}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** How a brief becomes a video: one moving table, five stops. */
export function How({ t, film, concept }: { t: CreatorsCopy['how']; film: CreatorsCopy['film']; concept: string }) {
  return (
    <section id="how" className="cr-how">
      <h2 className="cr-display">{t.title}</h2>
      <Flow t={t} film={film} concept={concept} />
    </section>
  );
}

/** Two services, two different ways to use a film; each leads to the brief with its choice already made. */
export function Services({ t, base }: { t: CreatorsCopy['services']; base: string }) {
  const brief = `${base}/creators/request-proposal?from=services&service=`;
  return (
    <section id="services" className="scroll-mt-16 bg-[#E4DCCB] px-5 py-20 text-black sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[1640px]">
        <h2 className="cr-display max-w-[16ch] text-[clamp(38px,4.8vw,84px)] leading-[0.98]">{t.title}</h2>
        <p className="mt-5 max-w-[52ch] text-[clamp(18px,1.4vw,22px)] font-medium leading-snug">{t.text}</p>
        <div className="mt-6 lg:mt-10">
          {t.main.map((service) => (
            <article key={service.key} className="grid gap-5 border-t border-black py-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[5vw] lg:py-12">
              <h3 className="cr-display text-[clamp(32px,3.9vw,68px)] leading-[0.98]">{service.name}</h3>
              <div>
                <p className="max-w-[44ch] text-[clamp(19px,1.45vw,24px)] font-semibold leading-snug">{service.text}</p>
                <Link href={brief + service.key} className="cr-button mt-6 bg-black text-white hover:bg-[#A2FF00] hover:text-black">{service.cta}</Link>
                <details open className="cr-more mt-4">
                  <summary className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-[17px] font-bold underline-offset-4 hover:underline">{service.more}<span aria-hidden="true" className="cr-plus" /></summary>
                  <dl className="mt-2 grid gap-4 pb-2">
                    {service.details.map((detail) => <div key={detail.name}><dt className="text-[18px] font-bold">{detail.name}</dt><dd className="max-w-[46ch] text-[17px] text-black/75">{detail.text}</dd></div>)}
                  </dl>
                </details>
              </div>
            </article>
          ))}
          <p className="border-t border-black pt-6"><Link href={`${brief}ugc,influencer`} className="inline-flex min-h-12 items-center text-[20px] font-bold underline decoration-2 underline-offset-[6px] hover:decoration-[6px]">{t.both}</Link></p>
        </div>
      </div>
    </section>
  );
}

/** Guides that exist in this language. None: no section and no link to it. */
export function Academy({ t, base, articles, locale, page }: { t: CreatorsCopy['academy']; base: string; articles: Article[]; locale: Locale; page?: boolean }) {
  const list = listed(articles, locale);
  if (!list.length) return null;
  const Title = page ? 'h1' : 'h2';
  return (
    <section id="academy" className={`scroll-mt-16 bg-[#A2FF00] px-5 text-black sm:px-8 lg:px-10 ${page ? 'min-h-svh pb-20 pt-32 lg:pt-40' : 'py-16 lg:py-24'}`}>
      <div className="mx-auto grid max-w-[1640px] gap-x-[5vw] gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <Title className="cr-display text-[clamp(42px,5vw,92px)] leading-[0.96]">{t.title}</Title>
          <p className="mt-5 max-w-[40ch] text-[18px] font-medium leading-snug lg:text-[20px]">{t.text}</p>
          {!page && <p className="mt-6"><Link href={`${base}/creators/academy`} className="inline-flex min-h-12 items-center text-[19px] font-bold underline decoration-2 underline-offset-[6px] hover:decoration-[6px]">{t.more}</Link></p>}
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

export function Closing({ t, hero, back, base, site }: { t: CreatorsCopy['closing']; hero: CreatorsCopy['hero']; back: string; base: string; site: PublicSite }) {
  const { opening } = site;
  const face = opening.small || opening.poster;
  const ways = [{ name: hero.creator, text: t.creatorText, path: 'apply', src: face, at: `${opening.focus.mobile[0]}% ${opening.focus.mobile[1]}%` }, { name: hero.brand, text: t.brandText, path: 'request-proposal', src: site.product || face, at: '50% 50%' }];
  return (
    <section className="bg-[#141210] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1640px]">
        <h2 className="cr-display text-[clamp(46px,8vw,148px)] leading-[0.92]">{t.title}</h2>
        <ul className="mt-10 grid gap-3 lg:mt-16 lg:grid-cols-2">
          {ways.map((way) => (
            <li key={way.path}>
              <Link href={`${base}/creators/${way.path}?from=closing`} className="cr-way group grid grid-cols-[104px_minmax(0,1fr)] items-stretch bg-[#26221d] transition-colors hover:bg-[#A2FF00] hover:text-black sm:grid-cols-[180px_minmax(0,1fr)]">
                <span className="relative block overflow-hidden"><img src={way.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: way.at }} /></span>
                <span className="grid min-w-0 content-between gap-8 p-5 [overflow-wrap:anywhere] sm:p-8 lg:min-h-[260px]">
                  <span className="text-[17px] leading-snug sm:text-[19px]">{way.text}</span>
                  <span className="flex items-end justify-between gap-4 text-[clamp(24px,2.3vw,38px)] font-bold leading-[1.05] tracking-[-0.035em]">{way.name}<span aria-hidden="true" className="icon-arrow">→</span></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8"><Link href={base} className="inline-flex min-h-12 items-center text-[19px] font-bold underline decoration-2 underline-offset-[6px] hover:text-[#A2FF00]">{back}</Link></p>
      </div>
    </section>
  );
}
