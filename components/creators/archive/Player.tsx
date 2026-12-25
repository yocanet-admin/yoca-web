'use client';

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { turns } from '@/components/creators/archive/turns';
import { useStill } from '@/components/creators/motion';
import type { CreatorsCopy } from '@/components/creators/archive/copy';
import { posterSet, type Line, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

type Words = CreatorsCopy['film'];

/**
 * When a film may run: on screen, wanted, and its turn (turns.ts). Nothing
 * starts by itself when the visitor asked for less motion or data, or when the
 * browser refuses; then the picture stands with a play button. A pause by the
 * visitor stays a pause. The file is fetched only when the film is on screen.
 */
export function useRun(box: RefObject<HTMLElement | null>, share = 0.4, /** The file cannot be played. */ broken = false) {
  const still = useStill();
  const [id] = useState(() => Symbol('film'));
  /** null: nobody pressed anything yet. */
  const [wish, setWish] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const [ready, setReady] = useState(false);
  const [mine, setMine] = useState(false);
  const want = wish ?? !still;

  useEffect(() => {
    if (!box.current) return undefined;
    const see = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= share);
      if (entry.isIntersecting) setSeen(true);
    }, { threshold: [0, share] });
    see.observe(box.current);
    return () => see.disconnect();
  }, [box, share]);
  // The first frame and the page come first; the film may use the line afterwards.
  useEffect(() => {
    const go = () => setReady(true);
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);

  const may = want && visible && ready && !broken;
  useEffect(() => {
    if (!may) return undefined;
    turns.join(id, setMine);
    return () => turns.leave(id);
  }, [may, id]);

  // Once fetched, the film keeps its file: a pause must not lose the moment.
  const [load, setLoad] = useState(false);
  useEffect(() => {
    if (seen && want && ready) setLoad(true);
  }, [seen, want, ready]);

  const running = may && mine;
  const toggle = useCallback(() => {
    if (running) return setWish(false);
    setWish(true);
    turns.take(id, setMine);
  }, [running, id]);
  /** Asked for by the visitor, wherever the press was. */
  const go = useCallback(() => {
    setWish(true);
    setSeen(true);
    turns.take(id, setMine);
  }, [id]);
  return { load, running, toggle, go, refused: useCallback(() => setWish(false), []), pass: useCallback(() => turns.pass(id), [id]) };
}

/** play() that knows the difference between "not allowed" and "interrupted". */
export const start = (film: HTMLVideoElement | null, refused: () => void) => film?.play().catch((error: Error) => error.name === 'NotAllowedError' && refused());

export function Picture({ film, words, priority, sizes, className = '', video }: { film: SiteFilm; /** Stands in for a picture that cannot be loaded. */ words: string; priority?: boolean; sizes: string; className?: string; video?: React.ReactNode }) {
  const [gone, setGone] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  // An error before hydration is not reported to React.
  useEffect(() => {
    if (image.current?.complete && !image.current.naturalWidth) setGone(true);
  }, [film.poster]);
  return (
    <div className={`cr-picture ${className}`} style={{ '--fm': `${film.focus.mobile[0]}% ${film.focus.mobile[1]}%`, '--fd': `${film.focus.desktop[0]}% ${film.focus.desktop[1]}%` } as React.CSSProperties}>
      {film.poster && !gone && <img ref={image} src={film.poster} srcSet={posterSet(film)} sizes={film.small ? sizes : undefined} alt="" width={film.width} height={film.height} fetchPriority={priority ? 'high' : undefined} loading={priority ? undefined : 'lazy'} decoding={priority ? 'sync' : undefined} onError={() => setGone(true)} />}
      {(gone || !film.poster) && <p aria-hidden="true" className="absolute inset-0 grid place-content-center p-8 text-center text-[17px] font-medium leading-snug text-black/75">{words}</p>}
      {video}
    </div>
  );
}

interface KeysProps { t: Words; running: boolean; toggle: () => void; muted: boolean; setMuted: (v: boolean) => void; captions: boolean; setCaptions: (v: boolean) => void; sound: boolean; lines: boolean; children?: React.ReactNode }
/** Pause, sound, captions. A picture without sound or words keeps its keys, switched off, so nothing jumps. */
export function Keys({ t, running, toggle, muted, setMuted, captions, setCaptions, sound, lines, children }: KeysProps) {
  return (
    <div className="cr-keys">
      <button type="button" className={`cr-key ${running ? '' : 'cr-key-play'}`} onClick={toggle} aria-label={running ? t.pause : t.play} title={running ? t.pause : t.play}>
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">{running ? <path d="M4 3h4v14H4zM12 3h4v14h-4z" /> : <path d="M5 3l12 7-12 7z" />}</svg>
      </button>
      <button type="button" className="cr-key" disabled={!sound} onClick={() => setMuted(!muted)} aria-pressed={!muted} aria-label={!sound ? t.noSound : muted ? t.unmute : t.mute} title={!sound ? t.noSound : muted ? t.unmute : t.mute}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor" stroke="none" /><path d={muted ? 'M16.5 9.5l5 5M21.5 9.5l-5 5' : 'M16.5 9a4.5 4.5 0 010 6M19 6.5a8 8 0 010 11'} /></svg>
      </button>
      <button type="button" className="cr-key text-[14px] font-bold" disabled={!lines} onClick={() => setCaptions(!captions)} aria-pressed={captions} aria-label={lines ? t.captions : t.noCaptions} title={lines ? t.captions : t.noCaptions}>CC</button>
      {children}
    </div>
  );
}

/** The line being spoken, in a place of its own next to the picture. Renders only when the line changes. */
export function Spoken({ video, lines, locale, on, waiting }: { video: RefObject<HTMLVideoElement | null>; lines: Line[]; locale: Locale; on: boolean; /** Not playing yet: the first line already stands with the first frame. */ waiting?: boolean }) {
  const [index, setIndex] = useState(-1);
  useEffect(() => {
    if (!on || waiting) return undefined;
    let frame = 0;
    const read = () => {
      const now = video.current?.currentTime ?? 0;
      setIndex(lines.findIndex((line) => now >= line.from && now < line.to));
      frame = requestAnimationFrame(read);
    };
    frame = requestAnimationFrame(read);
    return () => cancelAnimationFrame(frame);
  }, [video, lines, on, waiting]);
  return <p className="cr-spoken" lang={locale}>{on ? lines[waiting ? 0 : index]?.text : null}</p>;
}

export function Failed({ t, retry }: { t: Words; retry: () => void }) {
  return <p role="status" className="cr-spoken"><span>{t.failed} <button type="button" onClick={retry} className="font-bold text-[#A2FF00] underline underline-offset-4">{t.retry}</button></span></p>;
}
