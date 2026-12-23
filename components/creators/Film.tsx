'use client';

import { useEffect, useRef, useState } from 'react';
import { Failed, Keys, Picture, Spoken, start, useRun } from '@/components/creators/Player';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { say, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

interface Props {
  film: SiteFilm;
  t: CreatorsCopy['film'];
  /** Shown only when the record says the film is a concept. */
  concept: string;
  locale: Locale;
  /** side: words and keys in a column next to the picture (opening film). under: below it. */
  layout: 'side' | 'under';
  priority?: boolean;
  sizes: string;
  className?: string;
}

/** One vertical film: the whole picture, nothing on top of it. */
export default function Film({ film, t, concept, locale, layout, priority, sizes, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [shown, setShown] = useState(false);
  const [broken, setBroken] = useState(false);
  const { load, running, toggle, refused, pass } = useRun(box, 0.4, broken);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (running && load) void start(video.current, refused);
    else video.current?.pause();
  }, [running, load, refused, attempt]);
  const lines = film.captions[locale];
  const retry = () => {
    setBroken(false);
    setShown(false);
    setAttempt((n) => n + 1);
  };
  return (
    <div className={`cr-player cr-player-${layout} ${className}`} data-running={running || undefined}>
      <div ref={box} className="cr-film" role="img" aria-label={say(film.alt, locale)}>
        <Picture film={film} words={say(film.alt, locale)} priority={priority} sizes={sizes} video={!broken && (
          <video key={attempt} ref={video} src={load ? film.src : undefined} muted={muted || !running} playsInline preload="auto" tabIndex={-1} aria-hidden="true" onError={() => load && setBroken(true)} onPlaying={() => setShown(true)} onEnded={() => { if (video.current && !pass()) { video.current.currentTime = 0; void start(video.current, refused); } }} className={shown ? '' : 'opacity-0'} />
        )} />
      </div>
      <div className="cr-side">
        {film.kind === 'concept' && <p className="cr-kind">{concept}</p>}
        {broken ? <Failed t={t} retry={retry} /> : <Spoken video={video} lines={lines} locale={locale} on={captions && shown} />}
        <Keys t={t} running={running} toggle={broken ? retry : toggle} muted={muted} setMuted={setMuted} captions={captions} setCaptions={setCaptions} sound={film.sound} lines={lines.length > 0} />
      </div>
    </div>
  );
}
