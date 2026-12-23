'use client';

import { useEffect, useRef } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { FilmKey } from '@/lib/creators/films';
import Film from '@/components/creators/Film';
import { isStill, useProgress } from '@/components/creators/motion';

/**
 * A creator universe: vertical films hang at different depths behind the
 * headline. The pointer turns the room, scrolling flies the camera through it,
 * and the letters get wider where the pointer is (width axis of Archivo).
 */
const CARDS: Array<{ film: FilmKey; x: number; y: number; z: number; r: number }> = [
  { film: 'fashion', x: 27, y: -17, z: -260, r: 5 },
  { film: 'beauty', x: 41, y: 15, z: 40, r: -4 },
  { film: 'food', x: 12, y: 21, z: -420, r: -6 },
  { film: 'travel', x: -8, y: -25, z: -640, r: 4 },
  { film: 'gaming', x: -31, y: 12, z: -300, r: 6 },
  { film: 'fitness', x: -44, y: -20, z: -120, r: -5 },
  { film: 'creator', x: 60, y: -28, z: -560, r: 3 },
];

export default function Hero({ t }: { t: CreatorsCopy['hero'] }) {
  const root = useRef<HTMLElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const paint = useRef<() => void>(() => undefined);
  useProgress(root, (p) => {
    progress.current = p;
    paint.current();
  }, true);

  useEffect(() => {
    const el = root.current;
    const space = room.current;
    if (!el || !space) return undefined;
    const lines = Array.from(el.querySelectorAll<HTMLElement>('[data-line]')).map((line) => Array.from(line.querySelectorAll<HTMLElement>('[data-l]')));
    const goal = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let raf = 0;
    const draw = () => {
      raf = 0;
      now.x += (goal.x - now.x) * 0.09;
      now.y += (goal.y - now.y) * 0.09;
      const p = isStill() ? 0 : progress.current;
      space.style.transform = `translateZ(${p * 900}px) rotateY(${now.x * 7}deg) rotateX(${now.y * -5}deg)`;
      el.style.setProperty('--fly', String(p));
      if (Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.002) raf = requestAnimationFrame(draw);
    };
    paint.current = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || isStill()) return;
      goal.x = event.clientX / window.innerWidth - 0.5;
      goal.y = event.clientY / window.innerHeight - 0.5;
      paint.current();
      lines.forEach((letters) => {
        if (!letters.length) return;
        const pull = letters.map((letter) => {
          const box = letter.getBoundingClientRect();
          const dx = (box.left + box.width / 2 - event.clientX) / (box.height * 1.3);
          const dy = (box.top + box.height / 2 - event.clientY) / (box.height * 0.8);
          return Math.exp(-(dx * dx + dy * dy));
        });
        const mean = pull.reduce((a, b) => a + b, 0) / pull.length;
        letters.forEach((letter, i) => letter.style.setProperty('--w', String(Math.round(Math.min(125, Math.max(66, 98 + (pull[i] - mean) * 44))))));
      });
    };
    const settle = () => {
      goal.x = 0;
      goal.y = 0;
      paint.current();
      lines.flat().forEach((letter) => letter.style.removeProperty('--w'));
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', settle);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', settle);
    };
  }, []);

  const choose = (world: string) => () => document.querySelector('.cr')?.setAttribute('data-world', world);
  // Arabic letters join, so a line stays in one piece there.
  const split = (line: string) => (/[\u0600-\u06FF]/.test(line) ? [line] : Array.from(line));

  // The longest word decides the size, so every language fills the width without leaving it.
  const size = Math.min(17, 127 / Math.max(...t.lines.map((line) => line.length)));

  return (
    <section ref={root} id="top" className="cr-hero relative h-[190svh] bg-[#F6F3EC]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div aria-hidden="true" className="cr-room absolute inset-0">
          <div ref={room} className="absolute inset-0 [transform-style:preserve-3d]">
            {CARDS.map((card, index) => (
              <div key={card.film} className="cr-card absolute left-1/2 top-1/2 aspect-[9/16]" style={{ '--x': card.x, '--y': card.y, '--z': `${card.z}px`, '--r': `${card.r}deg`, '--i': index } as React.CSSProperties}>
                <Film film={card.film} priority={index < 3} />
              </div>
            ))}
          </div>
        </div>
        <div className="cr-hero-copy relative flex h-full flex-col justify-end px-5 pb-6 pt-28 sm:px-8 sm:pb-9">
          <h1 aria-label={t.lines.join(' ')} className="cr-display leading-[0.84]" style={{ fontSize: `min(${size.toFixed(2)}vw, 20svh)` }}>
            {t.lines.map((line, index) => (
              <span key={line} aria-hidden="true" data-line className="cr-line block whitespace-nowrap" style={{ '--i': index } as React.CSSProperties}>
                {split(line).map((letter, i) => <span key={i} data-l className="cr-letter inline-block">{letter}</span>)}
              </span>
            ))}
          </h1>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[46ch] text-[18px] font-semibold leading-snug sm:text-[20px]">{t.sub}</p>
            <div className="flex flex-wrap gap-2">
              <a href="#creators" onClick={choose('creator')} className="cr-button bg-black text-white">{t.creator}</a>
              <a href="#brands" onClick={choose('brand')} className="cr-button bg-[#A2FF00] text-black">{t.brand}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
