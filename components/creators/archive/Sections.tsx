import Link from 'next/link';
import Flow from '@/components/creators/archive/Flow';
import { listed, readingTime, type Article } from '@/lib/creators/academy';
import type { CreatorsCopy } from '@/components/creators/archive/copy';
import type { Locale } from '@/types';

/** How a brief becomes a video: one moving table, five stops. */
export function How({ t, film, concept }: { t: CreatorsCopy['how']; film: CreatorsCopy['film']; concept: string }) {
  return (
    <section id="how" className="cr-how">
      <h2 className="cr-display">{t.title}</h2>
      <Flow t={t} film={film} concept={concept} />
    </section>
  );
}

/** What a brand can order and what the proposal settles; each way leads to the form with its choice already made. */
export function Services({ t, base }: { t: CreatorsCopy['services']; base: string }) {
  const brief = `${base}/creators/request-proposal?from=services&service=`;
  return (
    <section id="services" className="scroll-mt-[72px] bg-[#E4DCCB] px-5 py-16 text-black sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[1640px]">
        <h2 className="cr-display max-w-[17ch] text-[clamp(38px,4.8vw,84px)] leading-[0.98]">{t.title}</h2>
        <div className="mt-10 grid gap-x-[5vw] lg:mt-14 lg:grid-cols-2">
          {t.main.map((service) => (
            <article key={service.key} className="flex flex-col items-start border-t-2 border-black py-7 lg:pb-10 lg:pt-8">
              <h3 className="cr-display text-[clamp(30px,3.1vw,54px)] leading-[1]">{service.name}</h3>
              <p className="mb-6 mt-4 max-w-[46ch] text-[18px] font-medium leading-snug lg:text-[21px]">{service.text}</p>
              <Link href={brief + service.key} className="cr-button mt-auto bg-black text-center leading-tight text-white hover:bg-[#A2FF00] hover:text-black">{service.cta}</Link>
            </article>
          ))}
        </div>
        <p className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 border-t-2 border-black py-6">
          <span className="text-[18px] font-bold leading-snug lg:text-[21px]">{t.both.name}</span>
          <Link href={`${brief}ugc,influencer`} className="inline-flex min-h-12 items-center text-[19px] font-bold underline decoration-2 underline-offset-[6px] hover:decoration-[6px]">{t.both.cta}</Link>
        </p>
        <p className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 border-t border-black/30 py-6">
          <span className="max-w-[60ch] text-[18px] font-medium leading-snug lg:text-[21px]">{t.unsure.name}</span>
          <Link href={`${brief}unsure`} className="inline-flex min-h-12 items-center text-[19px] font-bold underline decoration-2 underline-offset-[6px] hover:decoration-[6px]">{t.unsure.cta}</Link>
        </p>
        <details className="cr-more bg-[#F6F3EC] px-5 py-3 sm:px-8">
          <summary className="flex min-h-14 cursor-pointer flex-wrap items-center gap-x-8 gap-y-1 py-1">
            <span className="flex items-center gap-3 text-[20px] font-bold tracking-[-0.02em] underline-offset-4 hover:underline lg:text-[24px]">{t.offer}<span aria-hidden="true" className="cr-plus" /></span>
            <span className="text-[17px] text-black/75">{t.ads}</span>
          </summary>
          <dl className="grid gap-x-6 gap-y-4 pb-5 pt-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.terms.map((term) => <div key={term.name} className="border-t border-black/30 pt-3"><dt className="text-[17px] font-bold leading-tight">{term.name}</dt><dd className="mt-1 text-[16px] leading-snug text-black/75">{term.text}</dd></div>)}
          </dl>
        </details>
      </div>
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

/** The one place on the brand page that speaks to creators. */
export function CreatorCall({ t, apply, base, guides }: { t: CreatorsCopy['creator']; apply: string; base: string; /** Is there a guide in this language? */ guides: boolean }) {
  return (
    <section id="creator" className="bg-[#A2FF00] px-5 py-16 text-black sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[1640px] gap-x-[5vw] gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <h2 className="cr-display text-[clamp(42px,6.4vw,116px)] leading-[0.95]">{t.title}</h2>
        <div>
          <p className="max-w-[46ch] text-[18px] font-medium leading-snug lg:text-[21px]">{t.text}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href={`${base}/creators/apply?from=closing`} className="cr-button bg-black text-white hover:bg-white hover:text-black">{apply}</Link>
            {guides && <Link href={`${base}/creators/academy`} className="inline-flex min-h-12 items-center text-[18px] font-bold underline decoration-2 underline-offset-[6px] hover:decoration-[6px]">{t.guides}</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
