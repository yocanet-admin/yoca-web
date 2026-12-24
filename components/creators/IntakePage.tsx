/* eslint-disable @next/next/no-img-element */
import Intake from '@/components/creators/Intake';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { SERVICES, SOURCES } from '@/lib/creators/request';
import { getSite } from '@/lib/creators/server';
import { getDict } from '@/lib/i18n';
import type { Locale } from '@/types';

type Query = Record<string, string | string[] | undefined>;
/** Shared page of the two forms, clear on its own when an advertisement opens it: phones go straight to the form, wide screens keep a picture beside it. The service chosen on the page is chosen here too. */
export default async function IntakePage({ kind, locale, base, query }: { kind: 'creator' | 'brand'; locale: Locale; base: string; query: Query }) {
  const { form, concept } = CREATORS_COPY[locale];
  const { legal } = getDict(locale);
  const { films: [opening], product } = await getSite();
  const creator = kind === 'creator';
  const wanted = String(query.service ?? '').split(',');
  const face = creator || !product;
  return (
    <div className="grid bg-[#F6F3EC] text-black lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative mt-[72px] hidden overflow-hidden bg-[#dedede] lg:sticky lg:top-[72px] lg:block lg:h-[calc(100svh-72px)]">
        <img src={face ? opening.poster : product} alt="" width={1080} height={1920} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: face ? `${opening.focus.mobile[0]}% ${opening.focus.mobile[1]}%` : '50% 50%' }} />
        {face && opening.kind === 'concept' && <p className="absolute bottom-0 start-0 bg-black/75 px-4 py-2 text-[14px] font-semibold text-white">{concept}</p>}
      </div>
      <div className="px-5 pb-12 pt-24 sm:px-10 lg:px-[6vw] lg:pb-28 lg:pt-36">
        <h1 className="cr-display max-w-[15ch] text-[clamp(42px,5.6vw,96px)] ![text-wrap:wrap] leading-[0.95]">{creator ? form.applyTitle : form.briefTitle}</h1>
        <p className="mb-8 mt-4 max-w-[46ch] text-[18px] leading-snug lg:mb-12 lg:mt-5 lg:text-[20px] font-medium">{creator ? form.applyText : form.briefText}</p>
        <Intake key={wanted.join()} kind={kind} t={form} locale={locale} base={base} services={SERVICES.filter((one) => wanted.includes(one))} source={SOURCES.find((one) => one === query.from) ?? 'direct'} legal={{ before: legal.formNoticeBefore, link: legal.formNoticeLink, after: legal.formNoticeAfter }} />
      </div>
    </div>
  );
}
