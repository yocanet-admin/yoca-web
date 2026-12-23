'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Dict } from '@/lib/i18n';
import LiveScreen from '@/components/live/LiveScreen';
import { SERVICE_PAGES } from '@/lib/servicePages';

/**
 * The services page as three coloured chapters, one per system. On wide
 * screens a live screen holds still beside the text and plays the story of
 * the service being read; on phones every service carries its own screen.
 */

const GROUNDS = [
  { section: 'bg-[#F4F4F1]', accent: 'text-[#267800]', slab: 'bg-yoca-green' },
  { section: 'bg-yoca-green', accent: 'text-black', slab: 'bg-black' },
  { section: 'bg-yoca-lime', accent: 'text-black', slab: 'bg-black' },
];

interface Props {
  t: Dict['servicesPage'];
  items: Dict['services']['items'];
  more: string;
  base: string;
}

export default function ServiceStages({ t, items, more, base }: Props) {
  return (
    <>
      {t.groups.map((group, index) => (
        <Chapter key={group.key} t={t} group={group} index={index} items={items} more={more} base={base} />
      ))}
    </>
  );
}

function Chapter({ t, group, index, items, more, base }: Props & { group: Dict['servicesPage']['groups'][number]; index: number }) {
  const pages = SERVICE_PAGES.filter((page) => page.group === index);
  const ground = GROUNDS[index % GROUNDS.length];
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const box = list.current;
    if (!box) return undefined;
    let raf = 0;
    const find = () => {
      raf = 0;
      const middle = window.innerHeight * 0.55;
      let next = 0;
      Array.from(box.querySelectorAll('[data-service]')).forEach((el, i) => {
        if (el.getBoundingClientRect().top < middle) next = i;
      });
      setActive(next);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(find);
    };
    find();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <section id={group.key} className={`relative z-[7] scroll-mt-16 text-black ${ground.section}`}>
      <div className="container-y grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[5vw]">
        <div className="pt-16 lg:pb-[12svh] lg:pt-[16svh]">
          <header>
            <p className={`text-[13px] font-extrabold tracking-[0.1em] ${ground.accent}`}>
              {String(index + 1).padStart(2, '0')} · {group.system}
            </p>
            <h2 className="mt-4 text-[clamp(36px,3.3vw,50px)] font-extrabold leading-[1] tracking-[-0.04em]">{group.title}</h2>
            <p className="mt-5 max-w-[46ch] text-[17px] font-medium leading-relaxed text-black/75">{group.desc}</p>
            <div className="mt-8 border-s-4 border-black ps-5">
              <h3 className="text-[13px] font-extrabold">{t.tabs.problem}</h3>
              <p className="mt-2 max-w-[44ch] text-[17px] font-bold leading-relaxed">{group.problem}</p>
            </div>
          </header>

          <div ref={list}>
            {pages.map((page) => {
              const item = items[page.item];
              if (!item) return null;
              return (
                <article key={page.slug} data-service id={page.slug} className="mt-16 scroll-mt-24 border-t-2 border-black pt-8 lg:mt-0 lg:flex lg:min-h-[78svh] lg:flex-col lg:justify-center lg:border-t-0 lg:pt-0">
                  <LiveScreen scene={page.scene} photo={`/visuals/services/${page.slug}.webp`} className="mb-8 aspect-[4/3] lg:hidden" />
                  <h3 className="text-[clamp(30px,3.2vw,48px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
                    <Link href={`${base}/services/${page.slug}`} className="underline-offset-[6px] hover:underline hover:decoration-4">
                      {item.name}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-[48ch] text-[17px] font-medium leading-relaxed text-black/75">{item.desc}</p>
                  <p className={`mt-3 max-w-[48ch] text-[17px] font-extrabold leading-relaxed ${ground.accent}`}>{item.changes}</p>
                  <ul className="mt-6 grid max-w-[52ch] border-t border-black/20">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-3 border-b border-black/20 py-2.5 text-[15px] font-bold">
                        <span aria-hidden="true" className={`slant block h-2.5 w-3 flex-none ${ground.slab}`} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`${base}/services/${page.slug}`}
                    aria-label={`${more}: ${item.name}`}
                    className="group mt-7 inline-flex min-h-12 w-fit items-center gap-2 bg-black px-6 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-[#2A2E37]"
                  >
                    {more} <span aria-hidden="true" className="icon-arrow">→</span>
                  </Link>
                </article>
              );
            })}
          </div>

          <footer className="mt-16 border-t-2 border-black pb-20 pt-6 lg:mt-0 lg:pb-0">
            <h3 className="text-[13px] font-extrabold">{t.tabs.changes}</h3>
            <p className="mt-2 max-w-[34ch] text-[clamp(20px,1.7vw,26px)] font-extrabold leading-snug tracking-[-0.02em]">{group.changes}</p>
            <h3 className="mt-7 text-[13px] font-extrabold">{t.tabs.stack}</h3>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] font-bold">
              {group.stack.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </p>
            <p className="mt-2 text-[14px] font-medium text-black/70">{t.stackNote}</p>
          </footer>
        </div>

        <div className="live-bleed-end hidden lg:block">
          <div className="sticky top-0 flex h-[100svh] flex-col justify-center pt-[72px]">
            <LiveScreen scene={pages[active]?.scene ?? pages[0].scene} photo={`/visuals/services/${pages[0].slug}.webp`} className="h-[min(calc(100svh-190px),62vw)] w-full" />
            <div aria-hidden="true" className="mt-4 flex items-center justify-between gap-6 text-[14px] font-extrabold">
              <span>{items[pages[active]?.item]?.name}</span>
              <span className="flex gap-1.5">
                {pages.map((page, i) => (
                  <span key={page.slug} className={`slant block h-3 transition-all duration-300 ${i === active ? 'w-9 bg-black' : 'w-4 bg-black/25'}`} />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
