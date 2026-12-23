'use client';

import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import { useNearestRow } from '@/components/tiles/useNearestRow';

export interface StoryRow {
  title: string;
  body: string;
  /** One closing line in the accent colour (services: what changes). */
  result?: string;
  href: string;
  shape: string;
}

/**
 * Homepage story: large rows on one side, one pinned shape on the other. The
 * row in the middle of the screen (or the one pointed at / focused) decides
 * what the tiles build. Every row stays readable text and a real link.
 */
export default function StoryRows({ rows, light = false, heading, sub, footer }: {
  rows: StoryRow[];
  light?: boolean;
  heading: ReactNode;
  sub: string;
  footer?: ReactNode;
}) {
  const list = useRef<HTMLOListElement>(null);
  const nearest = useNearestRow(list);
  const [chosen, setChosen] = useState<number | null>(null);
  const active = chosen ?? nearest;
  const surface = light ? 'section-light' : 'bg-surface-deep';

  return (
    <section className={`relative z-[7] pb-6 pt-20 lg:pb-10 lg:pt-32 ${surface}`}>
      <div className="container-y">
        <h2 className="max-w-[17ch] text-[clamp(34px,4.6vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em]">{heading}</h2>
        <p className={`mt-6 max-w-[52ch] text-[16px] leading-relaxed lg:text-[17px] ${light ? 'light-muted' : 'text-muted'}`}>{sub}</p>
        <div className="max-lg:mt-6 lg:grid lg:grid-cols-2 lg:gap-[6vw]">
          <div aria-hidden="true" className={`sticky top-[72px] z-10 flex h-[36svh] items-center lg:col-start-2 lg:row-start-1 lg:h-[calc(100svh-72px)] ${light ? 'bg-[#f4f4f1]' : 'bg-surface-deep'}`}>
            <div data-tiles={rows[active]?.shape ?? 'mark'} data-tiles-light={light ? '' : undefined} className="h-[31svh] w-full lg:h-[min(60svh,540px)]" />
          </div>
          <ol ref={list} className="lg:col-start-1 lg:row-start-1 lg:pb-[17svh]">
            {rows.map((row, index) => (
              <li key={row.title} className={`flex min-h-[44svh] flex-col justify-start pt-7 transition-opacity duration-500 lg:justify-center lg:pt-0 ${light ? 'lg:min-h-[70svh]' : 'lg:min-h-[58svh]'} ${active === index ? 'opacity-100' : 'opacity-40'}`}>
                <Link
                  href={row.href}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setChosen(index)}
                  onPointerLeave={() => setChosen(null)}
                  onFocus={() => setChosen(index)}
                  onBlur={() => setChosen(null)}
                  className="group block"
                >
                  <h3 className="text-[clamp(27px,3vw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                    {/* The arrow never wraps alone: it stays with the last word. */}
                    {row.title.split(' ').slice(0, -1).join(' ')}{' '}
                    <span className="whitespace-nowrap">
                      {row.title.split(' ').slice(-1)}
                      <span aria-hidden="true" className={`icon-arrow ms-3 text-[0.7em] ${light ? 'text-[#267800]' : 'text-yoca-lime'}`}>→</span>
                    </span>
                  </h3>
                  <p className={`mt-4 max-w-[44ch] text-[16px] leading-relaxed lg:text-[17px] ${light ? 'light-muted' : 'text-muted'}`}>{row.body}</p>
                  {row.result && <p className="mt-4 max-w-[44ch] text-[15px] font-bold leading-relaxed text-yoca-lime lg:text-[16px]">{row.result}</p>}
                </Link>
              </li>
            ))}
          </ol>
        </div>
        {footer}
      </div>
    </section>
  );
}
