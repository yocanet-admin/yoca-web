'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

export interface ReelItem {
  name: string;
  desc: string;
  result: string;
  href: string;
  shape: string;
}

/**
 * Six services side by side on a light ground. On desktop the section holds
 * still and scrolling moves the row sideways; on touch screens (and without
 * JavaScript or with "reduce motion") it is an ordinary sideways scroller.
 * The tiles build the panel in focus; the others wait with their number.
 */
export default function ServicesReel({ items, heading, sub, more, actions }: { items: ReelItem[]; heading: ReactNode; sub: string; more: string; actions: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const travel = useRef(0);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)');
    const apply = () => setPinned(query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const sec = section.current;
    const box = view.current;
    const row = track.current;
    if (!sec || !box || !row) return undefined;
    const sign = document.documentElement.dir === 'rtl' ? 1 : -1;
    let raf = 0;

    const focus = () => {
      if (pinned && travel.current > 0) {
        // First panel at the start of the travel, last panel at its end.
        const done = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / travel.current));
        setActive(Math.round(done * (row.children.length - 1)));
        return;
      }
      const line = window.innerWidth / 2;
      let best = 0;
      let distance = Infinity;
      Array.from(row.children).forEach((panel, i) => {
        const r = panel.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - line);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      setActive(best);
    };
    const move = () => {
      raf = 0;
      if (pinned) {
        const done = Math.min(travel.current, Math.max(0, -sec.getBoundingClientRect().top));
        row.style.transform = `translate3d(${sign * done}px,0,0)`;
      }
      focus();
    };
    const measure = () => {
      row.style.transform = '';
      travel.current = pinned ? Math.max(0, row.scrollWidth - box.clientWidth) : 0;
      sec.style.height = pinned ? `calc(100svh + ${travel.current}px)` : '';
      move();
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(move);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(box);
    window.addEventListener('scroll', queue, { passive: true });
    box.addEventListener('scroll', queue, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      window.removeEventListener('scroll', queue);
      box.removeEventListener('scroll', queue);
      sec.style.height = '';
      row.style.transform = '';
    };
  }, [pinned]);

  /** Keyboard: a focused panel is brought into view by scrolling the page to its place. */
  const reveal = useCallback(
    (index: number) => {
      if (!pinned || !section.current || !track.current) return;
      const panel = track.current.children[index] as HTMLElement;
      const first = track.current.children[0] as HTMLElement;
      const offset = Math.min(travel.current, Math.abs(panel.offsetLeft - first.offsetLeft));
      window.scrollTo({ top: section.current.getBoundingClientRect().top + window.scrollY + offset, behavior: 'instant' });
    },
    [pinned],
  );

  return (
    <section ref={section} className="section-light relative z-[7]">
      <div className={pinned ? 'sticky top-0 flex h-[100svh] flex-col justify-center overflow-x-clip pt-[72px]' : 'py-20'}>
        <div className="container-y">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
            <h2 className="max-w-[30ch] text-[clamp(30px,min(3.2vw,5.4svh),45px)] font-extrabold leading-[1.05] tracking-[-0.03em]">{heading}</h2>
            <p className="light-muted max-w-[46ch] text-[16px] leading-relaxed lg:justify-self-end">{sub}</p>
          </div>
        </div>
        <div ref={view} className={`mt-8 lg:mt-[4svh] ${pinned ? 'overflow-x-clip' : 'reel-scroll overflow-x-auto'}`}>
          <ol ref={track} className="reel-track flex w-max">
            {items.map((item, index) => {
              const on = active === index;
              return (
                <li key={item.name} className="reel-panel snap-center border-s border-black/15 last:border-e">
                  <Link href={item.href} draggable={false} onFocus={() => reveal(index)} className={`group flex h-full flex-col px-6 transition-opacity duration-500 lg:px-10 ${on ? 'opacity-100' : 'opacity-50'}`}>
                    <div aria-hidden="true" className="relative h-[30svh] w-full lg:h-[clamp(130px,calc(100svh-585px),380px)]">
                      <span className={`absolute bottom-0 start-0 text-[clamp(120px,24svh,230px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-black/10 transition-opacity duration-300 ${on ? 'opacity-0' : ''}`}>{index + 1}</span>
                      <div data-tiles={item.shape} data-tiles-tone="light" data-tiles-idle={on ? undefined : ''} className="absolute inset-0" />
                    </div>
                    <h3 className="mt-7 lg:mt-[3svh] text-[clamp(24px,2.3vw,34px)] font-extrabold leading-[1.1] tracking-[-0.03em]">{item.name}</h3>
                    <p className="light-muted mt-3 max-w-[48ch] text-[16px] leading-relaxed">{item.desc}</p>
                    <p className="mt-3 max-w-[48ch] text-[15px] font-bold leading-relaxed text-[#267800]">{item.result}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-extrabold">
                      {more} <span aria-hidden="true" className="icon-arrow">→</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="container-y mt-7 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-[3svh]">
          {actions}
          <span aria-hidden="true" className="ms-auto flex gap-1.5">
            {items.map((item, index) => (
              <span key={item.name} className={`slant block h-3 transition-all duration-300 ${active === index ? 'w-9 bg-black' : 'w-4 bg-black/20'}`} />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
