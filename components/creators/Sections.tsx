/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import Film from '@/components/creators/Film';
import { OPENING, PRODUCT } from '@/components/creators/photos';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { BAG_CUES, BAG_FILM, COFFEE_CUES, COFFEE_FILM, PHONE_FILM, ROOM_FILM } from '@/lib/creators/films';
import type { Locale } from '@/types';

/** Two more people, two more products: the format stays, the voice changes. */
export function Selected({ t, film, concept, locale }: { t: CreatorsCopy['selected']; film: CreatorsCopy['film']; concept: string; locale: Locale }) {
  const films = [{ film: BAG_FILM, cues: BAG_CUES }, { film: COFFEE_FILM, cues: COFFEE_CUES }];
  return (
    <section id="selected" className="scroll-mt-[72px] bg-[#F6F3EC] text-black">
      <div className="mx-auto grid max-w-[1720px] gap-x-6 gap-y-12 px-5 py-20 sm:grid-cols-2 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] lg:px-10 lg:py-32">
        <div className="sm:col-span-2 lg:col-span-1 lg:pe-[3vw]">
          <h2 className="cr-display text-[clamp(42px,4.8vw,88px)] leading-[0.96]">{t.title}</h2>
          <p className="mt-6 max-w-[36ch] text-[17px] leading-relaxed text-black/75">{t.note}</p>
        </div>
        {films.map((one, index) => (
          <figure key={one.film.src} className={index ? 'lg:mt-28' : ''}>
            <Film film={one.film} cues={one.cues} t={film} locale={locale} alt={t.items[index].alt} label={concept} position="50% 30%" className="aspect-[9/15]" />
            <figcaption className="mt-4">
              <h3 className="text-[clamp(24px,2vw,34px)] font-bold leading-tight tracking-[-0.03em]">{t.items[index].name}</h3>
              <p className="mt-1.5 max-w-[32ch] text-[17px] leading-snug text-black/75">{t.items[index].text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** One shoot told as five frames of a contact sheet. */
const FRAMES: Array<{ src: string; at: string; zoom: number; mark?: boolean }> = [
  { src: PRODUCT, at: '50% 50%', zoom: 1 },
  { src: OPENING, at: '78% 12%', zoom: 1.25 },
  { src: ROOM_FILM.poster, at: '66% 50%', zoom: 1 },
  { src: PHONE_FILM.poster, at: '40% 70%', zoom: 1 },
  { src: OPENING, at: '6% 38%', zoom: 1.9, mark: true },
];
export function How({ t }: { t: CreatorsCopy['how'] }) {
  return (
    <section id="how" className="scroll-mt-16 overflow-hidden bg-white py-20 text-black lg:py-32">
      <h2 className="cr-display mx-auto max-w-[1720px] px-5 lg:px-10 text-[clamp(40px,5.4vw,96px)] leading-[0.96] sm:px-8">{t.title}</h2>
      <ol className="cr-sheet mx-auto mt-10 flex max-w-[1720px] gap-3 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-10 lg:mt-16 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible" tabIndex={0} aria-label={t.title}>
        {t.steps.map((step, index) => (
          <li key={step.name} className="w-[68vw] max-w-[320px] flex-none lg:w-auto lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e6e2da]">
              <img src={FRAMES[index].src} alt="" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: FRAMES[index].at, transform: `scale(${FRAMES[index].zoom})`, transformOrigin: FRAMES[index].at }} />
              {FRAMES[index].mark && <span aria-hidden="true" className="cr-marks absolute inset-[14%]" />}
            </div>
            <h3 className="mt-5 text-[clamp(23px,1.9vw,30px)] font-bold tracking-[-0.03em]">{step.name}</h3>
            <p className="mt-1.5 max-w-[26ch] text-[17px] leading-snug text-black/75">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Services({ t }: { t: CreatorsCopy['services'] }) {
  return (
    <section id="services" className="scroll-mt-16 bg-[#E4DCCB] px-5 py-20 text-black sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[1640px]">
        <h2 className="text-[20px] font-bold">{t.title}</h2>
        <div className="mt-6 lg:mt-10">
          {t.main.map((service) => (
            <article key={service.name} className="grid gap-5 border-t border-black py-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[5vw] lg:py-12">
              <h3 className="cr-display text-[clamp(38px,5.6vw,100px)] leading-[0.94]">{service.name}</h3>
              <div>
                <p className="max-w-[34ch] text-[clamp(20px,1.6vw,26px)] font-semibold leading-snug">{service.text}</p>
                <details className="cr-more mt-5">
                  <summary className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-[17px] font-bold underline-offset-4 hover:underline">{t.more}<span aria-hidden="true" className="cr-plus" /></summary>
                  <dl className="mt-2 grid gap-4 pb-2">
                    {service.details.map((detail) => <div key={detail.name}><dt className="text-[18px] font-bold">{detail.name}</dt><dd className="max-w-[46ch] text-[17px] text-black/75">{detail.text}</dd></div>)}
                  </dl>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Academy({ t, base }: { t: CreatorsCopy['academy']; base: string }) {
  return (
    <section id="academy" className="scroll-mt-16 bg-[#A2FF00] px-5 py-14 text-black sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-[1640px] gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)_auto] lg:items-end lg:gap-[4vw]">
        <h2 className="cr-display text-[clamp(38px,4.2vw,76px)] leading-[0.96]">{t.title}</h2>
        <p className="max-w-[44ch] text-[18px] font-medium leading-snug lg:text-[20px]">{t.text}</p>
        <Link href={`${base}/contact`} className="cr-button w-fit bg-black text-white hover:bg-white hover:text-black">{t.cta}</Link>
      </div>
    </section>
  );
}

export function Closing({ t, hero, base }: { t: CreatorsCopy['closing']; hero: CreatorsCopy['hero']; base: string }) {
  const ways = [{ name: hero.creator, text: t.creatorText, path: 'apply', src: OPENING, at: '80% 14%' }, { name: hero.brand, text: t.brandText, path: 'request-proposal', src: PRODUCT, at: '50% 50%' }];
  return (
    <section className="bg-[#141210] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1640px]">
        <h2 className="cr-display text-[clamp(46px,8vw,148px)] leading-[0.92]">{t.title}</h2>
        <ul className="mt-10 grid gap-3 lg:mt-16 lg:grid-cols-2">
          {ways.map((way) => (
            <li key={way.path}>
              <Link href={`${base}/creators/${way.path}`} className="cr-way group grid grid-cols-[104px_minmax(0,1fr)] items-stretch bg-[#26221d] transition-colors hover:bg-[#A2FF00] hover:text-black sm:grid-cols-[180px_minmax(0,1fr)]">
                <span className="relative block overflow-hidden"><img src={way.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: way.at }} /></span>
                <span className="grid content-between gap-8 p-5 sm:p-8 lg:min-h-[260px]">
                  <span className="text-[17px] leading-snug sm:text-[19px]">{way.text}</span>
                  <span className="flex items-end justify-between gap-4 text-[clamp(26px,2.7vw,46px)] font-bold leading-none tracking-[-0.035em]">{way.name}<span aria-hidden="true" className="icon-arrow">→</span></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
