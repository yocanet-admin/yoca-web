'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { BEHIND, FINISHED, HERO_TALL, HERO_WIDE, STREET, STUDIO, TALL_POSITION, TALL_QUERY, WIDE_POSITION } from '@/components/creators/photos';
import { useStill } from '@/components/creators/motion';

/**
 * Film cover. The first photograph is the page; the others are fetched after
 * it and cut in as a ten second loop. This is a sequence of photographs, not a
 * finished film: no face is animated, the camera only leans in a little.
 */
const CUTS: Array<{ src: string; ms: number; at: string; turn?: boolean }> = [
  { src: BEHIND, ms: 1500, at: '60% 40%' },
  { src: FINISHED, ms: 2000, at: '60% 50%' },
  { src: STREET, ms: 2000, at: '50% 22%' },
  // Mirrored on wide screens: her face has to stay clear of the title.
  { src: STUDIO, ms: 2000, at: '50% 26%', turn: true },
];
const FIRST_MS = 2500;
const percent = ([x, y]: [number, number]) => `${x * 100}% ${y * 100}%`;

/** Opens one side of the shoot in the next section. */
export const showSide = (side: 'behind' | 'finished') => window.dispatchEvent(new CustomEvent('creators:side', { detail: side }));

export default function Hero({ t, concept, signature }: { t: CreatorsCopy['hero']; concept: string; signature: string }) {
  const root = useRef<HTMLElement>(null);
  const still = useStill();
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [shot, setShot] = useState(0);
  const running = ready && !still && !paused && visible;

  // The other photographs wait until the first one is on screen and the page is quiet.
  useEffect(() => {
    if (still) return undefined;
    let cancelled = false;
    const begin = () =>
      window.setTimeout(async () => {
        if (cancelled) return;
        setLoad(true);
        const all = await Promise.allSettled(CUTS.map(({ src }) => { const image = new Image(); image.src = src; return image.decode(); }));
        // One missing photograph and the cover simply stays as it is.
        if (!cancelled && all.every((one) => one.status === 'fulfilled')) setReady(true);
      }, 1200);
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', begin);
    };
  }, [still]);

  useEffect(() => {
    if (!root.current) return undefined;
    const watch = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.7] });
    watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => setShot((n) => (n + 1) % (CUTS.length + 1)), shot === 0 ? FIRST_MS : CUTS[shot - 1].ms);
    return () => window.clearTimeout(timer);
  }, [running, shot]);

  return (
    <section ref={root} id="top" className="cr-hero relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#1c1813] text-white" data-running={running || undefined}>
      {/* React lifts these into the head: the photograph starts before the scripts. */}
      <link rel="preload" as="image" href={HERO_TALL} media={TALL_QUERY} fetchPriority="high" />
      <link rel="preload" as="image" href={HERO_WIDE} media={`not all and ${TALL_QUERY}`} fetchPriority="high" />
      <div className={`cr-shot absolute inset-0 -z-10 ${shot === 0 ? 'is-on' : ''}`}>
        <picture>
          <source media={TALL_QUERY} srcSet={HERO_TALL} width={941} height={1672} />
          <img src={HERO_WIDE} alt={t.alt} width={1672} height={941} fetchPriority="high" className="cr-cover absolute inset-0 h-full w-full object-cover" style={{ '--wide': percent(WIDE_POSITION), '--tall': percent(TALL_POSITION) } as React.CSSProperties} />
        </picture>
      </div>
      {load && CUTS.map((cut, index) => (
        <div key={cut.src} aria-hidden="true" className={`cr-shot cr-insert absolute inset-y-0 right-0 -z-10 ${shot === index + 1 ? 'is-on' : ''}`}>
          <img src={cut.src} alt="" className={`h-full w-full object-cover ${cut.turn ? 'cr-turn' : ''}`} style={{ objectPosition: cut.at }} />
        </div>
      ))}
      <div aria-hidden="true" className="cr-shade absolute inset-0 -z-10" />

      <div className="cr-hero-copy px-5 pb-6 pt-[46svh] sm:px-8 lg:w-[47%] lg:pb-12 lg:pt-32 lg:ps-10">
        <h1 className="cr-display text-[clamp(46px,min(13.4vw,9svh),84px)] leading-[0.94] lg:text-[clamp(64px,min(8.2vw,16svh),158px)]">{t.title}</h1>
        <p className="mt-4 max-w-[36ch] text-[18px] font-medium leading-snug lg:mt-7 lg:text-[22px]">{t.text}</p>
        <div className="mt-6 grid gap-2.5 sm:flex lg:mt-9">
          <a href="#cekim" onClick={() => showSide('behind')} className="cr-button bg-[#A2FF00] text-black hover:bg-white">{t.creator}</a>
          <a href="#cekim" onClick={() => showSide('finished')} className="cr-button border border-white/70 bg-black/25 text-white hover:bg-white hover:text-black">{t.brand}</a>
        </div>
        <img src={signature} alt="Powered by Yoca Growth Engine" width={470} height={40} className="mt-7 hidden h-[18px] w-auto lg:block" />
      </div>
      <div className="absolute end-4 top-[84px] flex items-center gap-1 text-[14px] font-semibold lg:bottom-10 lg:end-8 lg:top-auto">
        <span className="bg-black/55 px-3 py-3">{concept}</span>
        {ready && !still && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? t.play : t.pause} title={paused ? t.play : t.pause} className="grid h-11 w-11 place-items-center bg-black/55 hover:bg-[#A2FF00] hover:text-black">
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">{paused ? <path d="M5 3l12 7-12 7z" /> : <path d="M4 3h4v14H4zM12 3h4v14h-4z" />}</svg>
          </button>
        )}
      </div>
    </section>
  );
}
