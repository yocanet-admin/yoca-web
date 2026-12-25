'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Failed, Keys, Picture, Spoken, start, useRun } from '@/components/creators/archive/Player';
import type { CreatorsCopy } from '@/components/creators/archive/copy';
import { say, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

interface Props {
  film: SiteFilm;
  t: CreatorsCopy['film'];
  /** Shown only when the record says the film is a concept. */
  concept: string;
  locale: Locale;
  /** open: the opening film, free on the page's own ground, can fill the screen. under: a card. */
  layout: 'open' | 'under';
  priority?: boolean;
  sizes: string;
  className?: string;
  /** Grows by one each time the page asks for the film to run. */
  play?: number;
  /** Grows by one each time the page asks for the film over the page. */
  over?: number;
  onRunning?: (running: boolean) => void;
  /** What the film is: stands right below the picture. */
  about?: React.ReactNode;
}

/** One film: the whole picture in its own proportions, nothing on top of it. */
export default function Film({ film, t, concept, locale, layout, priority, sizes, className = '', play = 0, over = 0, onRunning, about }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [shown, setShown] = useState(false);
  const [broken, setBroken] = useState(false);
  const { load, running, toggle, go, refused, pass } = useRun(box, 0.4, broken);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (running && load) void start(video.current, refused);
    else video.current?.pause();
  }, [running, load, refused, attempt, film.id]);
  // Another film in the same player: its own first frame, the visitor's sound and captions stay.
  const [now, setNow] = useState(film.id);
  if (now !== film.id) {
    setNow(film.id);
    setShown(false);
    setBroken(false);
  }
  useEffect(() => {
    if (!play) return;
    go();
  }, [play, go]);
  useEffect(() => onRunning?.(running), [running, onRunning]);
  // Full screen: the player itself grows over the page, so film, captions and keys stay the
  // same ones. The browser's own full screen is added where it exists (not on iPhones).
  const shell = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  const back = useRef<HTMLElement | null>(null);
  const leave = useCallback(() => {
    setFull(false);
    // Back to where it was opened from, without moving the page. While the browser's own full screen is on, nothing outside the player can take the focus.
    const settle = () => (back.current?.isConnected ? back.current : player.current?.querySelector<HTMLElement>('[data-full-key]'))?.focus({ preventScroll: true });
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined).then(settle);
    else settle();
  }, []);
  const grow = useCallback(() => {
    if (shell.current) shell.current.style.minHeight = `${shell.current.offsetHeight}px`;
    setFull(true);
    void player.current?.requestFullscreen?.().catch(() => undefined);
  }, []);
  const enter = () => {
    back.current = null;
    grow();
    if (!running) toggle();
  };
  useEffect(() => {
    if (!over) return;
    back.current = document.activeElement as HTMLElement | null;
    if (video.current) video.current.currentTime = 0;
    grow();
    go();
    player.current?.querySelector<HTMLElement>('[data-full-key]')?.focus({ preventScroll: true });
  }, [over, grow, go]);
  useEffect(() => {
    if (!full) {
      shell.current?.style.removeProperty('min-height');
      return undefined;
    }
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') leave();
      if (event.key !== 'Tab') return;
      const stops = Array.from(player.current?.querySelectorAll<HTMLElement>('button:not(:disabled):not([tabindex="-1"])') ?? []);
      const at = stops.indexOf(document.activeElement as HTMLElement);
      event.preventDefault();
      stops[(at + (event.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
    };
    const change = () => !document.fullscreenElement && leave();
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', key);
    document.addEventListener('fullscreenchange', change);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', key);
      document.removeEventListener('fullscreenchange', change);
    };
  }, [full, leave]);
  const open = layout === 'open';
  const lines = film.captions[locale];
  const retry = () => {
    setBroken(false);
    setShown(false);
    setAttempt((n) => n + 1);
  };
  return (
    <div ref={shell} className={className}>
      <div ref={player} className={`cr-player cr-player-${layout}`} style={{ '--ar': film.width / film.height } as React.CSSProperties} data-running={running || undefined} data-full={full || undefined} role={full ? 'dialog' : undefined} aria-modal={full || undefined} aria-label={full ? say(film.name, locale) || concept : undefined}>
        <div ref={box} className="cr-film">
          <div role="img" aria-label={say(film.alt, locale)} className="absolute inset-0">
            <Picture key={film.id} film={film} words={say(film.alt, locale)} priority={priority} sizes={sizes} video={!broken && (
              <video key={`${film.id}${attempt}`} ref={video} src={load ? film.src : undefined} muted={muted || !running} playsInline preload="auto" tabIndex={-1} aria-hidden="true" onError={() => load && setBroken(true)} onPlaying={() => setShown(true)} onEnded={() => { if (video.current && !pass()) { video.current.currentTime = 0; void start(video.current, refused); } }} className={shown ? '' : 'opacity-0'} />
            )} />
          </div>
          {/* A touch on the picture does the same as the key below; the key is the one for keyboards and screen readers. */}
          {open && !broken && <button type="button" tabIndex={-1} aria-hidden="true" className="absolute inset-0" onClick={full ? toggle : enter} />}
        </div>
        <div className="cr-side">
          {about}
          {film.kind === 'concept' && <p className="cr-kind">{concept}</p>}
          {broken ? <Failed t={t} retry={retry} /> : <Spoken video={video} lines={lines} locale={locale} on={captions && (open || shown)} waiting={!shown} />}
          <Keys t={t} running={running} toggle={broken ? retry : toggle} muted={muted} setMuted={setMuted} captions={captions} setCaptions={setCaptions} sound={film.sound} lines={lines.length > 0}>
            {open && (
              <button type="button" data-full-key="" className="cr-key" disabled={broken} onClick={full ? leave : enter} aria-label={full ? t.leave : t.full} title={full ? t.leave : t.full}>
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d={full ? 'M8 2v6H2M12 2v6h6M8 18v-6H2M12 18v-6h6' : 'M2 8V2h6M18 8V2h-6M2 12v6h6M18 12v6h-6'} /></svg>
              </button>
            )}
          </Keys>
        </div>
      </div>
    </div>
  );
}
