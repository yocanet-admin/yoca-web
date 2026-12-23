'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { Dict } from '@/lib/i18n';
import type { Locale } from '@/types';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';
import { brandText } from '@/components/ui/BrandText';
import LiveScreen from '@/components/live/LiveScreen';
import type { Screen } from '@/components/live/screen';

/** Every product on its own ground with its own live screen. */

const LOOK: Record<string, { scene: string; ground: string; dark?: boolean }> = {
  yocaserve: { scene: 'serve', ground: 'bg-[#F4F4F1]' },
  wonkick: { scene: 'kick', ground: 'bg-yoca-green' },
  yocastudio: { scene: 'runner', ground: 'bg-surface-deep', dark: true },
  'demo-hub': { scene: 'hub', ground: 'bg-yoca-lime' },
  labs: { scene: 'labs', ground: 'bg-surface-deep', dark: true },
};
const PLAY: Record<Locale, string> = {
  tr: 'Oyna: zıplamak için dokun',
  en: 'Play: tap to jump',
  az: 'Oyna: tullanmaq üçün toxun',
  ar: 'العب: انقر للقفز',
};

type Item = Dict['products']['items'][number];

export default function ProductStages({ p, base, locale }: { p: Dict['products']; base: string; locale: Locale }) {
  return (
    <ol>
      {p.items.map((product, index) => (
        <Stage key={product.key} p={p} product={product} index={index} base={base} locale={locale} />
      ))}
    </ol>
  );
}

function Stage({ p, product, index, base, locale }: { p: Dict['products']; product: Item; index: number; base: string; locale: Locale }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  const screen = useRef<Screen | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0.1, 1], [0.72, 1]);
  const rotate = useTransform(scrollYProgress, [0.1, 1], [index % 2 ? 5 : -5, 0]);
  const look = LOOK[product.key] ?? LOOK.labs;
  const status = { live: p.statusLive, soon: p.statusSoon, exp: p.statusExp }[product.status];
  const play = look.scene === 'runner';
  const button = look.dark ? 'bg-yoca-lime text-black hover:bg-white' : 'bg-black text-white hover:bg-[#2A2E37]';

  return (
    <li ref={ref} id={product.key} className={`relative z-[7] scroll-mt-16 overflow-hidden ${look.ground} ${look.dark ? 'text-white' : 'text-black'}`}>
      <div className="container-y grid items-center gap-10 py-20 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-[4vw] lg:py-28">
        <div className={`lg:col-span-5 ${index % 2 ? 'lg:order-2' : ''}`}>
          <p className="flex items-center gap-4 text-[14px] font-extrabold">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span className={`slant px-3 py-1 ${look.dark ? 'bg-white text-black' : 'bg-black text-white'}`}>{status}</span>
          </p>
          <h2 className="mt-6 text-[clamp(42px,4.3vw,72px)] font-extrabold leading-[0.95] tracking-[-0.045em]">{product.name}</h2>
          <p className={`mt-4 text-[17px] font-extrabold ${look.dark ? 'text-yoca-lime' : ''}`}>{brandText(product.category)}</p>
          <p className={`mt-5 max-w-[48ch] text-[17px] font-medium leading-relaxed ${look.dark ? 'text-muted' : 'text-black/75'}`}>{product.desc}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
            {product.capabilities.map((capability) => (
              <li key={capability} className="flex items-center gap-2.5 text-[15px] font-bold">
                <span aria-hidden="true" className={`slant block h-2.5 w-3 flex-none ${look.dark ? 'bg-yoca-lime' : 'bg-black'}`} />
                {capability}
              </li>
            ))}
          </ul>
          {product.url ? (
            <a href={product.url} target="_blank" rel="noopener noreferrer" className={`mt-9 inline-flex min-h-12 items-center gap-2 px-6 py-2.5 text-[15px] font-bold transition-colors ${button}`}>
              {product.cta} ↗
            </a>
          ) : (
            <Link href={`${base}/contact?product=${encodeURIComponent(product.key)}#contact-form`} className={`group mt-9 inline-flex min-h-12 items-center gap-2 px-6 py-2.5 text-[15px] font-bold transition-colors ${button}`}>
              {p.enquireCta} <span aria-hidden="true" className="icon-arrow">→</span>
            </Link>
          )}
        </div>
        <motion.div style={reduced ? undefined : { scale, rotate }} className={`lg:col-span-7 ${index % 2 ? 'live-bleed-start' : 'live-bleed-end'}`}>
          <div onPointerDown={play ? () => screen.current?.tap() : undefined} className={play ? 'cursor-pointer select-none' : undefined}>
            <LiveScreen scene={look.scene} control={screen} className={`aspect-[4/3] w-full lg:aspect-auto lg:h-[min(calc(100svh-230px),44vw)] ${look.dark ? 'border border-line' : ''}`} />
          </div>
          {play && !reduced && (
            <button type="button" onClick={() => screen.current?.tap()} className="mt-4 inline-flex min-h-12 items-center gap-3 border border-white/40 px-5 text-[15px] font-bold transition-colors hover:border-yoca-lime hover:text-yoca-lime">
              <span aria-hidden="true" className="slant block h-3.5 w-4 bg-yoca-lime" />
              {PLAY[locale]}
            </button>
          )}
        </motion.div>
      </div>
    </li>
  );
}
