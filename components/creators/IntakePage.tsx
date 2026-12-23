/* eslint-disable @next/next/no-img-element */
import Intake from '@/components/creators/Intake';
import { FINISHED, HERO_TALL } from '@/components/creators/photos';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { getDict } from '@/lib/i18n';
import type { Locale } from '@/types';

/** Shared page of the two forms: the side of the shoot the visitor comes from stays in view. */
export default function IntakePage({ kind, locale, base }: { kind: 'creator' | 'brand'; locale: Locale; base: string }) {
  const { form } = CREATORS_COPY[locale];
  const { legal } = getDict(locale);
  const creator = kind === 'creator';
  return (
    <div className="grid bg-[#F6F3EC] text-black lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative h-[34svh] overflow-hidden bg-[#1c1813] lg:sticky lg:top-0 lg:h-[100svh]">
        <img src={creator ? HERO_TALL : FINISHED} alt="" width={941} height={1672} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: creator ? '50% 24%' : '50% 45%' }} />
      </div>
      <div className="px-5 py-12 sm:px-10 lg:px-[6vw] lg:pb-28 lg:pt-36">
        <h1 className="cr-display max-w-[12ch] text-[clamp(44px,5.6vw,96px)] leading-[0.95]">{creator ? form.applyTitle : form.briefTitle}</h1>
        <p className="mb-12 mt-5 text-[20px] font-medium">{creator ? form.applyText : form.briefText}</p>
        <Intake kind={kind} t={form} locale={locale} base={base} legal={{ before: legal.formNoticeBefore, link: legal.formNoticeLink, after: legal.formNoticeAfter }} />
      </div>
    </div>
  );
}
