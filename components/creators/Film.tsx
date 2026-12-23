'use client';

import { useEffect, useRef } from 'react';
import { FILM_GROUND, filmSrc, type FilmKey } from '@/lib/creators/films';
import { useStill } from '@/components/creators/motion';

/** A looping film without sound. It loads and plays only while it is on screen and motion is allowed. */
export default function Film({ film, className = '', active = true, priority = false }: { film: FilmKey; className?: string; active?: boolean; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useStill();
  const src = filmSrc(film);
  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    if (still || !active) {
      video.pause();
      return undefined;
    }
    const watch = new IntersectionObserver(([entry]) => (entry.isIntersecting ? void video.play().catch(() => undefined) : video.pause()), { rootMargin: '60px' });
    watch.observe(video);
    return () => watch.disconnect();
  }, [still, active]);
  return (
    <video ref={ref} muted loop playsInline preload={priority ? 'metadata' : 'none'} poster={src.poster} aria-hidden="true" tabIndex={-1} style={{ backgroundColor: FILM_GROUND[film] }} className={`block h-full w-full object-cover ${className}`}>
      <source src={src.mp4} type="video/mp4" />
    </video>
  );
}
