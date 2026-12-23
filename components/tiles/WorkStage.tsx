/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';

export interface StageProject {
  slug: string;
  name: string;
  sector: string;
  poster: string;
  video?: string;
}

/**
 * Homepage work stage: project names on one side, one large screen on the
 * other. The tiles build the picture, then the real recording plays. Every
 * project link is in the HTML; the rotation stops for good once the visitor
 * chooses, points at or tabs into the list.
 */
export default function WorkStage({ projects, base, viewCase }: { projects: StageProject[]; base: string; viewCase: string }) {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(true);
  const slot = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const project = projects[Math.min(active, projects.length - 1)];

  useEffect(() => {
    const el = slot.current;
    if (!el) return undefined;
    const onSettled = (event: Event) => setSettled((event as CustomEvent<boolean>).detail);
    el.addEventListener('tiles:settled', onSettled);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(el);
    return () => {
      el.removeEventListener('tiles:settled', onSettled);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!auto || !visible || reduced || projects.length < 2) return undefined;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % projects.length), 8000);
    return () => window.clearTimeout(id);
  }, [active, auto, visible, reduced, projects.length]);

  const play = settled && visible && !reduced;
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (play) el.play().catch(() => undefined);
    else el.pause();
  }, [play, active]);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:items-center lg:gap-[4vw]">
      <ul className="max-lg:order-2" onPointerEnter={(event) => event.pointerType === 'mouse' && setAuto(false)} onFocus={() => setAuto(false)}>
        {projects.map((item, index) => {
          const on = index === active;
          return (
            <li key={item.slug} className="border-b border-line">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setAuto(false);
                  setActive(index);
                }}
                className={`block w-full pt-4 text-start text-[clamp(19px,1.8vw,26px)] font-extrabold tracking-[-0.02em] transition-colors duration-300 hover:text-white ${on ? 'pb-1 text-white' : 'pb-4 text-subtle'}`}
              >
                {item.name}
              </button>
              <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${on ? 'grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}>
                <div className="flex flex-wrap items-center justify-between gap-x-5 overflow-hidden">
                  <span className="pb-3 text-[14px] text-muted">{item.sector}</span>
                  <Link href={`${base}/work/${item.slug}`} className="inline-flex min-h-11 items-center gap-2 pb-3 text-[14px] font-bold text-yoca-lime">
                    {viewCase}
                    <span className="sr-only">: {item.name}</span>
                    <span aria-hidden="true" className="icon-arrow">→</span>
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div ref={slot} data-tiles="photo" data-tiles-photo={project.poster} className="relative aspect-[16/10] w-full overflow-hidden" dir="ltr">
        <img
          key={project.poster}
          src={project.poster}
          alt={`${project.name} — ${project.sector}`}
          loading="lazy"
          decoding="async"
          width={1600}
          height={1000}
          className={`absolute inset-0 h-full w-full object-cover object-top ${settled ? '' : 'invisible'}`}
        />
        {project.video && !reduced && (visible || !settled) && (
          <video
            key={project.video}
            ref={video}
            src={project.video}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover ${settled ? '' : 'invisible'}`}
          />
        )}
      </div>
    </div>
  );
}
