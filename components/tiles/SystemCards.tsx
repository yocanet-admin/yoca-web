'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export interface SystemCard {
  name: string;
  tagline: string;
  body: string;
  points: string[];
  href: string;
}

const LOOK = [
  { card: 'bg-[#0D0E12] text-white', soft: 'text-white/70', chip: 'border-white/30', shape: 'mark', tone: 'dark' },
  { card: 'bg-yoca-green text-black', soft: 'text-black/75', chip: 'border-black/45', shape: 'growth', tone: 'green' },
  { card: 'bg-yoca-lime text-black', soft: 'text-black/75', chip: 'border-black/40', shape: 'scale', tone: 'lime' },
];

/**
 * Three systems as three large cards, each in its own colour. While scrolling,
 * every card slides over the one before it and leaves a strip of it visible —
 * brand, then growth, then scale, one built on the other.
 */
export default function SystemCards({ cards, heading, sub, more }: { cards: SystemCard[]; heading: ReactNode; sub: string; more: string }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      let next = 0;
      Array.from(list.current?.children ?? []).forEach((card, i) => {
        // The tiles leave for the next card as soon as it starts to cover this one.
        if (card.getBoundingClientRect().top < window.innerHeight * 0.8) next = i;
      });
      setActive(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="section-light relative z-[7] py-20 lg:py-32">
      <div className="container-y">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <h2 className="max-w-[16ch] text-[clamp(34px,4.6vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em]">{heading}</h2>
          <p className="light-muted max-w-[46ch] text-[16px] leading-relaxed lg:justify-self-end lg:text-[17px]">{sub}</p>
        </div>
      </div>
      <ol ref={list} className="mx-auto mt-10 grid w-full max-w-[1360px] gap-6 px-3 sm:px-6 lg:mt-16 lg:gap-[12svh]">
        {cards.map((card, index) => {
          const look = LOOK[index % LOOK.length];
          return (
            <li key={card.name} className="system-card" style={{ '--i': index } as CSSProperties}>
              <Link href={card.href} className={`group grid h-full gap-8 overflow-hidden max-lg:content-center rounded-[6px] p-6 sm:p-9 lg:grid-cols-2 lg:items-center lg:gap-[5vw] lg:px-16 lg:py-10 ${look.card}`}>
                <div className="max-lg:order-2">
                  <p className="flex items-baseline gap-4 text-[15px] font-bold lg:text-[17px]">
                    <span className="text-[clamp(40px,5vw,76px)] font-extrabold leading-none tracking-[-0.05em]">{index + 1}</span>
                    {card.tagline}
                  </p>
                  <h3 className="mt-4 text-[clamp(28px,3.8vw,56px)] font-extrabold leading-[1.04] tracking-[-0.035em] lg:mt-7">{card.name}</h3>
                  <p className={`mt-4 max-w-[46ch] text-[16px] font-medium leading-relaxed lg:text-[18px] ${look.soft}`}>{card.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2 max-sm:hidden">
                    {card.points.map((point) => (
                      <li key={point} className={`rounded-[3px] border px-3 py-1.5 text-[14px] font-bold ${look.chip}`}>{point}</li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-[16px] font-extrabold">
                    {more} <span aria-hidden="true" className="icon-arrow">→</span>
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  data-tiles={look.shape}
                  data-tiles-tone={look.tone}
                  data-tiles-idle={active === index ? undefined : ''}
                  className="h-[32svh] w-full lg:h-[min(54svh,480px)]"
                />
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
