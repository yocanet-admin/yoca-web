'use client';

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { FRAME_SIZES, frames, type Cue, type FilmSource } from '@/lib/creators/films';
import { useStill } from '@/components/creators/motion';
import type { Locale } from '@/types';

type Words = CreatorsCopy['film'];

/** Plays while on screen, stops off screen, and never starts by itself when the visitor asked for less motion or data. */
export function usePlayback(box: RefObject<HTMLElement | null>, video: RefObject<HTMLVideoElement | null>) {
  const still = useStill();
  /** null: nobody pressed anything yet. */
  const [wish, setWish] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const want = wish ?? !still;

  useEffect(() => {
    if (!box.current) return undefined;
    const see = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.4), { threshold: [0, 0.4, 0.8] });
    const approach = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '300px' });
    see.observe(box.current);
    approach.observe(box.current);
    return () => {
      see.disconnect();
      approach.disconnect();
    };
  }, [box]);

  // The first frame and the page come first; the film may use the line afterwards.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);

  const load = near && want && ready;
  useEffect(() => {
    const film = video.current;
    if (!film || !load) return;
    if (want && visible) film.play().catch(() => setPlaying(false));
    else film.pause();
  }, [video, load, want, visible]);
  useEffect(() => {
    if (!want) video.current?.pause();
  }, [video, want]);

  return { load, playing, want, toggle: useCallback(() => setWish(!want), [want]), on: { onPlaying: () => setPlaying(true), onPause: () => setPlaying(false) } };
}

const icon = 'grid h-12 w-12 place-items-center bg-black/60 text-white transition-colors hover:bg-[#A2FF00] hover:text-black aria-pressed:bg-[#A2FF00] aria-pressed:text-black';

export function Controls({ t, want, toggle, muted, setMuted, captions, setCaptions, silent }: { t: Words; want: boolean; toggle: () => void; muted: boolean; setMuted: (v: boolean) => void; captions: boolean; setCaptions: (v: boolean) => void; /** This picture has no sound of its own; the choices are kept for the one that has. */ silent?: boolean }) {
  return (
    <div className="flex gap-1">
      <button type="button" className={icon} onClick={toggle} aria-label={want ? t.pause : t.play} title={want ? t.pause : t.play}>
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">{want ? <path d="M4 3h4v14H4zM12 3h4v14h-4z" /> : <path d="M5 3l12 7-12 7z" />}</svg>
      </button>
      {!silent && (
        <>
          <button type="button" className={icon} onClick={() => setMuted(!muted)} aria-pressed={!muted} aria-label={muted ? t.unmute : t.mute} title={muted ? t.unmute : t.mute}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor" stroke="none" /><path d={muted ? 'M16.5 9.5l5 5M21.5 9.5l-5 5' : 'M16.5 9a4.5 4.5 0 010 6M19 6.5a8 8 0 010 11'} /></svg>
          </button>
          <button type="button" className={`${icon} text-[14px] font-bold`} onClick={() => setCaptions(!captions)} aria-pressed={captions} aria-label={t.captions} title={t.captions}>CC</button>
        </>
      )}
    </div>
  );
}

/** The line being spoken, kept in its own component so the page does not render at every frame. */
export function Captions({ video, cues, locale, className = '' }: { video: RefObject<HTMLVideoElement | null>; cues: Cue[]; locale: Locale; className?: string }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      const now = video.current?.currentTime ?? 0;
      setIndex(cues.findIndex((cue) => now >= cue.from && now < cue.to));
      frame = requestAnimationFrame(read);
    };
    frame = requestAnimationFrame(read);
    return () => cancelAnimationFrame(frame);
  }, [video, cues]);
  const cue = cues[index];
  return <p className={`cr-caption pointer-events-none ${className}`} lang={locale}>{cue && <span>{cue.text[locale]}</span>}</p>;
}

interface FilmProps { film: FilmSource; cues: Cue[]; t: Words; locale: Locale; alt: string; label: string; priority?: boolean; className?: string; position?: string }
export default function Film({ film, cues, t, locale, alt, label, priority, className = '', position = '50% 20%' }: FilmProps) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { load, playing, want, toggle, on } = usePlayback(box, video);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [shown, setShown] = useState(false);
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    if (playing) setShown(true);
  }, [playing]);
  return (
    <div ref={box} className={`relative overflow-hidden bg-[#d9d6cf] ${className}`} data-playing={playing || undefined}>
      <img src={film.poster} srcSet={frames(film)} sizes={film.small && FRAME_SIZES} alt={alt} width={film.width} height={film.height} fetchPriority={priority ? 'high' : undefined} loading={priority ? undefined : 'lazy'} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
      {!broken && (
        <video ref={video} src={load ? film.src : undefined} muted={muted} loop playsInline preload="auto" aria-label={alt} onError={() => load && setBroken(true)} {...on} className={`absolute inset-0 h-full w-full object-cover ${shown ? '' : 'opacity-0'}`} style={{ objectPosition: position }} />
      )}
      <span className="absolute start-3 top-3 bg-black/60 px-3 py-2 text-[14px] font-semibold leading-none text-white">{label}</span>
      {!broken && (
        <>
          {captions && shown && <Captions video={video} cues={cues} locale={locale} className={`absolute inset-x-4 bottom-[66px] ${priority ? 'sm:bottom-3.5 sm:end-[176px]' : ''}`} />}
          <div className="absolute bottom-3 end-3"><Controls t={t} want={want} toggle={toggle} muted={muted} setMuted={setMuted} captions={captions} setCaptions={setCaptions} /></div>
        </>
      )}
    </div>
  );
}
