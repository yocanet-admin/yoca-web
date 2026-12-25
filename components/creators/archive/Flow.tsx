'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { start, useRun } from '@/components/creators/archive/Player';
import type { CreatorsCopy } from '@/components/creators/archive/copy';
import { FLOW } from '@/lib/creators/films';

const stepAt = (time: number) => Math.max(0, FLOW.from.filter((from) => time >= from).length - 1);

/**
 * One product on its way through the five steps, left to right in every
 * language. Wide screens see the whole table and all five texts; phones follow
 * the product and show the text of the step right below it. Both are cuts of
 * one film, and the film's own clock (lib/creators/flow.json, written by the
 * render) decides which step is on. The words are complete without the film.
 */
export default function Flow({ t, film, concept }: { t: CreatorsCopy['how']; film: CreatorsCopy['film']; concept: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [broken, setBroken] = useState(false);
  const [shown, setShown] = useState(false);
  const [now, setNow] = useState(0);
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

  /** Everything that follows the film is set here, from one moment of it. */
  const follow = useCallback((time: number) => {
    setNow(stepAt(time));
    const ends = [...FLOW.from.slice(1), FLOW.out];
    Array.from(list.current?.children ?? []).forEach((item, i) => (item as HTMLElement).style.setProperty('--p', String(Math.min(1, Math.max(0, (time - FLOW.from[i]) / (ends[i] - FLOW.from[i]))))));
    list.current?.toggleAttribute('data-out', time >= FLOW.out);
  }, []);
  useEffect(() => {
    if (!running || !shown) return undefined;
    let frame = 0;
    let last = 0;
    const read = () => {
      const time = video.current?.currentTime ?? 0;
      follow(time);
      // The film loops by itself; a new turn is the moment to let a waiting film play.
      if (time < last - 5) pass();
      last = time;
      frame = requestAnimationFrame(read);
    };
    frame = requestAnimationFrame(read);
    return () => cancelAnimationFrame(frame);
  }, [running, shown, follow, pass]);

  /** Running: goes on from there. Standing: shows that step and stays still. */
  const go = (i: number) => {
    const time = running ? FLOW.from[i] : FLOW.still[i];
    if (video.current && src && !broken) {
      video.current.currentTime = time + 0.01;
      setShown(true);
    }
    follow(time);
  };
  const count = t.steps.length;
  return (
    <>
      <div className="cr-flow-foot">
        <p>{concept}</p>
        {!broken && (
          <button type="button" className="cr-key" onClick={toggle} aria-label={running ? film.pause : film.play} title={running ? film.pause : film.play}>
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d={running ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 3l12 7-12 7z'} /></svg>
          </button>
        )}
      </div>
      <div ref={box} className="cr-flow">
        <picture>
          <source media="(min-width: 768px) and (prefers-reduced-motion: reduce)" srcSet={FLOW.wideStill} />
          <source media="(prefers-reduced-motion: reduce)" srcSet={FLOW.tallStill} />
          <source media="(min-width: 768px)" srcSet={FLOW.widePoster} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FLOW.tallPoster} alt="" width={864} height={980} loading="lazy" />
        </picture>
        {!broken && <video ref={video} src={src} loop muted playsInline preload="auto" tabIndex={-1} aria-hidden="true" className={shown ? '' : 'opacity-0'} onPlaying={() => setShown(true)} onError={() => src && setBroken(true)} />}
      </div>
      <ol ref={list} className="cr-steps" data-on={shown && !broken ? '' : undefined}>
        {t.steps.map((step, i) => (
          <li key={step.name} data-now={now === i ? '' : undefined}>
            <div className="cr-step">
              <h3><span className="cr-step-at" aria-hidden="true">{`0${i + 1} / 0${count}`}</span>{step.name}</h3>
              <p>{step.text}</p>
            </div>
            <button type="button" onClick={() => go(i)} aria-label={`${i + 1}. ${step.name}`} aria-current={now === i ? 'step' : undefined}><span aria-hidden="true">{`0${i + 1}`}</span></button>
          </li>
        ))}
      </ol>
    </>
  );
}
