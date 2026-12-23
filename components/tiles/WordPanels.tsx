'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';

/**
 * The band under the hero: the index line ("Strateji. Kimlik. Deneyim. Büyüme.")
 * as four solid panels leaning like the Y. One is open at a time; it opens by
 * itself while on screen, or where the pointer is. All words are always visible.
 */

const TONES = ['bg-yoca-lime text-black', 'bg-yoca-green text-black', 'bg-white text-black', 'bg-[#267800] text-white'];

/** The open panel is this many times as large as a closed one. */
const GROW = 3.4;

export default function WordPanels({ line }: { line: string }) {
  const reduced = usePrefersReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const words = line.split('.').map((word) => word.trim()).filter(Boolean);

  useEffect(() => {
    if (!host.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || held || reduced || words.length < 2) return undefined;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % words.length), 2400);
    return () => window.clearTimeout(id);
  }, [active, visible, held, reduced, words.length]);

  return (
    <div
      ref={host}
      onPointerLeave={() => setHeld(false)}
      className="word-panels relative z-[7] h-[300px] overflow-hidden lg:h-[clamp(200px,17vw,290px)]"
    >
      {words.map((word, index) => {
        const open = index === active;
        // Every panel is full size and only slides (no layout change): the next one covers its rest.
        const start = (index + (index > active ? GROW - 1 : 0)) / (words.length - 1 + GROW);
        return (
          <div
            key={word}
            onPointerEnter={(event) => {
              if (event.pointerType !== 'mouse') return;
              setHeld(true);
              setActive(index);
            }}
            className={`word-panel ${open ? 'is-open' : ''} ${TONES[index % TONES.length]}`}
            style={{ '--start': start } as CSSProperties}
          >
            <span className="word-panel-text">{word}</span>
          </div>
        );
      })}
    </div>
  );
}
