'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { BEHIND, FINISHED } from '@/components/creators/photos';

/** The same shoot seen by the creator and by the brand: the finished frame opens like a lens around the bottle. */
export default function View({ t, concept, base }: { t: CreatorsCopy['view']; concept: string; base: string }) {
  const [side, setSide] = useState<'behind' | 'finished'>('behind');
  useEffect(() => {
    const listen = (event: Event) => setSide((event as CustomEvent<'behind' | 'finished'>).detail);
    window.addEventListener('creators:side', listen);
    return () => window.removeEventListener('creators:side', listen);
  }, []);
  const behind = side === 'behind';
  return (
    <section id="cekim" className="cr-view scroll-mt-0 bg-[#F6F3EC] text-black" data-side={side}>
      <div className="grid lg:min-h-[100svh] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#1c1813] lg:aspect-auto">
          <img src={BEHIND} alt={behind ? t.behindAlt : ''} aria-hidden={!behind} width={1122} height={1402} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[60%_62%]" />
          <img src={FINISHED} alt={behind ? '' : t.finishedAlt} aria-hidden={behind} width={1122} height={1402} loading="lazy" className="cr-lens absolute inset-0 h-full w-full object-cover object-[60%_62%]" />
          <span className="absolute bottom-4 start-4 bg-black/65 px-3 py-2 text-[14px] font-semibold text-white">{concept}</span>
        </div>
        <div className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:px-[4vw] lg:py-28">
          <h2 className="cr-display text-[clamp(40px,4.6vw,80px)] leading-[0.96]">{t.title}</h2>
          <div role="group" aria-label={t.group} className="mt-8 grid grid-cols-2 border border-black lg:mt-12">
            {(['behind', 'finished'] as const).map((key) => (
              <button key={key} type="button" aria-pressed={side === key} onClick={() => setSide(key)} className={`min-h-14 px-3 text-[16px] font-bold transition-colors lg:text-[17px] ${side === key ? 'bg-black text-white' : 'hover:bg-black/10'}`}>{t[key]}</button>
            ))}
          </div>
          <div className="mt-7 grid" aria-live="polite">
            {([['behind', t.creatorText, t.creatorCta, 'apply'], ['finished', t.brandText, t.brandCta, 'request-proposal']] as const).map(([key, text, cta, path]) => (
              <div key={key} className={`cr-side col-start-1 row-start-1 ${side === key ? 'is-on' : ''}`}>
                <p className="max-w-[34ch] text-[clamp(21px,1.75vw,28px)] font-semibold leading-snug tracking-[-0.015em]">{text}</p>
                <Link href={`${base}/creators/${path}`} className="cr-button mt-7 bg-[#A2FF00] text-black hover:bg-black hover:text-white">{cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
