'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import LiveScreen from '@/components/live/LiveScreen';
import type { Screen } from '@/components/live/screen';
import { GAME_COPY } from '@/lib/gameCopy';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';
import type { Locale } from '@/types';

interface Props {
  /** Scene of the service; its game is called `${scene}-play`. */
  scene: string;
  locale: Locale;
  photo?: string;
  priority?: boolean;
  className?: string;
  /** Ground the controls stand on. */
  dark?: boolean;
}

const bestKey = (scene: string) => `yoca-best-${scene}`;

/** A live screen with a small game in it: the story plays until someone presses Play. */
export default function GameScreen({ scene, locale, photo, priority, className = '', dark = false }: Props) {
  const words = GAME_COPY[locale] ?? GAME_COPY.en;
  const copy = words.games[scene];
  const reduced = usePrefersReducedMotion();
  const screen = useRef<Screen | null>(null);
  const field = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const [best, setBest] = useState(0);

  // Reading on to another service ends the round.
  useEffect(() => {
    setPlaying(false);
    setOver(false);
    try {
      setBest(Number(window.localStorage.getItem(bestKey(scene))) || 0);
    } catch {
      setBest(0);
    }
  }, [scene]);

  const start = () => {
    setScore(0);
    setOver(false);
    setPlaying(true);
    window.setTimeout(() => field.current?.focus({ preventScroll: true }), 0);
  };
  const stop = useCallback(() => {
    setPlaying(false);
    setOver(false);
  }, []);
  const onScore = (value: number, done: boolean) => {
    setScore(value);
    if (!done) return;
    setOver(true);
    setBest((previous) => {
      const next = Math.max(previous, value);
      try {
        window.localStorage.setItem(bestKey(scene), String(next));
      } catch {
        // private mode: the record simply lasts for this visit
      }
      return next;
    });
  };
  const button = `inline-flex min-h-12 items-center gap-3 px-5 text-[15px] font-bold transition-colors ${
    dark ? 'bg-yoca-lime text-black hover:bg-white' : 'bg-black text-white hover:bg-[#2A2E37]'
  }`;

  return (
    <div>
      <div className="relative">
        <LiveScreen scene={playing ? `${scene}-play` : scene} photo={photo} priority={priority} control={screen} onScore={onScore} className={className} />
        {playing && !over && copy && (
          <button
            ref={field}
            type="button"
            aria-label={`${copy.name}. ${copy.how}`}
            className="absolute inset-0 cursor-pointer touch-pan-y select-none outline-offset-[-3px]"
            onPointerDown={(event) => screen.current?.tap(event.clientX, event.clientY)}
            onClick={(event) => {
              // detail 0 = pressed with the keyboard; pointers were counted on the way down
              if (event.detail === 0) screen.current?.tap();
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                screen.current?.nudge(event.key === 'ArrowLeft' ? -8 : 8);
              }
              if (event.key === 'Escape') stop();
            }}
          />
        )}
      </div>
      {copy && !reduced && (
        <div className="mt-4 flex min-h-12 flex-wrap items-center gap-x-5 gap-y-3 text-[15px] font-bold">
          {!playing && (
            <>
              <button type="button" onClick={start} className={button}>
                <span aria-hidden="true" className={`game-cue slant block h-3.5 w-4 ${dark ? 'bg-black' : 'bg-yoca-lime'}`} />
                {words.play}: {copy.name}
              </button>
              {best > 0 && <span>{words.best}: {best}</span>}
            </>
          )}
          {playing && !over && (
            <>
              <button type="button" onClick={stop} className={button}>{words.stop}</button>
              <span>{copy.how}</span>
              <span className="ms-auto text-[20px] font-extrabold tabular-nums">{words.score}: {score}</span>
            </>
          )}
          {playing && over && (
            <>
              <button type="button" onClick={() => { setPlaying(false); window.setTimeout(start, 60); }} className={button}>{words.again}</button>
              <button type="button" onClick={stop} className="min-h-12 px-2 underline underline-offset-4">{words.stop}</button>
              <span role="status" className="ms-auto">{words.score}: {score} · {words.best}: {Math.max(best, score)}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
