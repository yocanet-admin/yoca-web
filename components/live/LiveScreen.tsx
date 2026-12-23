/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';
import type { Screen } from '@/components/live/screen';

interface LiveScreenProps {
  /** Name of a scene in components/live/scenes.ts. Changing it plays the next one. */
  scene: string;
  /** Picture shown until the screen is ready (and without JavaScript); it falls apart into the first scene. */
  photo?: string;
  priority?: boolean;
  bare?: boolean;
  className?: string;
  /** Gives the parent the running screen, so it can pass on taps. */
  control?: MutableRefObject<Screen | null>;
  onScore?: (score: number, over: boolean) => void;
}

/** Decorative: everything it shows is also said in the text beside it. */
export default function LiveScreen({ scene, photo, priority = false, bare = false, className = '', control, onScore }: LiveScreenProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const screen = useRef<Screen | null>(null);
  const wanted = useRef(scene);
  const score = useRef(onScore);
  score.current = onScore;
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let cancelled = false;
    const begin = async () => {
      const [{ startScreen }] = await Promise.all([import('@/components/live/screen'), document.fonts?.ready]);
      if (cancelled || !canvas.current) return;
      screen.current = startScreen(canvas.current, { still: reduced, bare, scene: wanted.current, photo: image.current, onScore: (value, over) => score.current?.(value, over) });
      if (control) control.current = screen.current;
    };
    const handle = window.setTimeout(begin, 150);
    return () => {
      cancelled = true;
      window.clearTimeout(handle);
      screen.current?.stop();
      screen.current = null;
      if (control) control.current = null;
    };
  }, [reduced, bare, control]);

  useEffect(() => {
    wanted.current = scene;
    screen.current?.show(scene);
  }, [scene]);

  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${bare ? '' : 'bg-[#0D0E12]'} ${className}`}>
      {photo && (
        <img
          ref={image}
          src={photo}
          alt=""
          width={1512}
          height={1008}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchPriority: 'high' as const } : {})}
          className="absolute inset-0 h-full w-full object-cover object-[62%_50%]"
        />
      )}
      <canvas ref={canvas} className="live-canvas absolute inset-0 h-full w-full" />
    </div>
  );
}
