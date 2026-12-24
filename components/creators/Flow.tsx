'use client';

import { useEffect, useRef, useState } from 'react';
import { start, useRun } from '@/components/creators/Player';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { FLOW } from '@/lib/creators/films';

/**
 * One product on its way through the five steps, left to right in every
 * language. Wide screens see the whole table, phones follow the product
 * (two cuts of the same film, same times). The words below are the content:
 * they are complete without the film, which only marks where it is.
 */
export default function Flow({ t, film, concept }: { t: CreatorsCopy['how']; film: CreatorsCopy['film']; concept: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [broken, setBroken] = useState(false);
  const [shown, setShown] = useState(false);
  const [now, setNow] = useState(-1);
  const [wide, setWide] = useState<boolean | null>(null);
  const { load, running, toggle, refused, pass } = useRun(box, 0.4, broken);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const read = () => setWide(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);
  const src = load && wide !== null ? (wide ? FLOW.wide : FLOW.tall) : undefined;
  useEffect(() => {
    if (running && src) void start(video.current, refused);
    else video.current?.pause();
  }, [running, src, refused]);

  // Where the product is: the step it stands at and how far that step has come.
  useEffect(() => {
    if (!running || !shown) return undefined;
    let frame = 0;
    const read = () => {
      const time = video.current?.currentTime ?? 0;
      const at = FLOW.from.filter((from) => time >= from).length - 1;
      setNow(at);
      Array.from(list.current?.children ?? []).forEach((item, i) => {
        const end = FLOW.from[i + 1] ?? FLOW.end;
        (item as HTMLElement).style.setProperty('--p', String(Math.min(1, Math.max(0, (time - FLOW.from[i]) / (end - FLOW.from[i])))));
      });
      frame = requestAnimationFrame(read);
    };
    frame = requestAnimationFrame(read);
    return () => cancelAnimationFrame(frame);
  }, [running, shown]);

  const go = (i: number) => {
    if (video.current) video.current.currentTime = FLOW.from[i] + 0.01;
    if (!running) toggle();
  };
  return (
    <>
      <div ref={box} className="cr-flow">
        <picture>
          <source media="(min-width: 768px)" srcSet={FLOW.widePoster} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FLOW.tallPoster} alt="" width={720} height={778} loading="lazy" />
        </picture>
        {!broken && <video ref={video} src={src} muted playsInline preload="auto" tabIndex={-1} aria-hidden="true" className={shown ? '' : 'opacity-0'} onPlaying={() => setShown(true)} onError={() => src && setBroken(true)} onEnded={() => { if (video.current && !pass()) { video.current.currentTime = 0; void start(video.current, refused); } }} />}
      </div>
      <ol ref={list} className="cr-steps" data-on={shown && !broken ? '' : undefined}>
        {t.steps.map((step, i) => (
          <li key={step.name} data-now={shown && now === i ? '' : undefined}>
            <button type="button" disabled={broken} onClick={() => go(i)} aria-current={shown && now === i ? 'step' : undefined}>
              <strong>{step.name}</strong>
              <span>{step.text}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="cr-flow-foot">
        <p>{concept}</p>
        {!broken && (
          <button type="button" className="cr-key" onClick={toggle} aria-label={running ? film.pause : film.play} title={running ? film.pause : film.play}>
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d={running ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 3l12 7-12 7z'} /></svg>
          </button>
        )}
      </div>
    </>
  );
}
