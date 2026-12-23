'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';

/**
 * Deliverables as cards. On wide screens they start as one deck and are dealt
 * out by scrolling, then stamped as delivered; on phones they pile up on each
 * other while the page moves.
 */
const LOOKS = ['bg-black text-white', 'bg-yoca-green text-black', 'bg-yoca-lime text-black', 'bg-white text-black'];
const STAMPS = ['bg-yoca-lime text-black', 'bg-black text-white', 'bg-black text-yoca-lime', 'bg-yoca-green text-black'];

export default function DealCards({ items, rtl }: { items: string[]; rtl: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'start 30%'] });
  return (
    <ol ref={ref} className="mt-10 grid gap-4 lg:mt-16 lg:grid-cols-4 lg:gap-5">
      {items.map((item, index) => (
        <Card key={item} item={item} index={index} count={items.length} progress={scrollYProgress} rtl={rtl} />
      ))}
    </ol>
  );
}

function Card({ item, index, count, progress, rtl }: { item: string; index: number; count: number; progress: MotionValue<number>; rtl: boolean }) {
  const reduced = usePrefersReducedMotion();
  const away = ((count - 1) / 2 - index) * (rtl ? -1 : 1);
  const from = 0.12 + index * 0.08;
  const x = useTransform(progress, [from, from + 0.55], [`${away * 107}%`, '0%']);
  const rotate = useTransform(progress, [from, from + 0.55], [away * -7 + 3, 0]);
  const stamp = useTransform(progress, [from + 0.5, from + 0.62], [0, 1]);
  return (
    <motion.li
      style={{ '--deal-x': reduced ? '0%' : x, '--deal-r': reduced ? 0 : rotate, '--stamp': reduced ? 1 : stamp, top: `${92 + index * 16}px`, zIndex: index } as never}
      className="deal-card sticky lg:static"
    >
      <div className={`flex min-h-[210px] flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-2 hover:-rotate-1 motion-reduce:transform-none lg:min-h-[clamp(300px,46svh,400px)] ${LOOKS[index % 4]}`}>
        <div className="flex items-start justify-between">
          <span className="text-[clamp(64px,7vw,108px)] font-extrabold leading-[0.8] tracking-[-0.06em]">{index + 1}</span>
          <span aria-hidden="true" className={`deal-stamp slant grid h-11 w-12 place-items-center ${STAMPS[index % 4]}`}>
            <svg viewBox="0 0 24 24" className="h-6 w-6"><path d="M4 12.5l5.5 5.5L20 6.5" fill="none" stroke="currentColor" strokeWidth="3.4" /></svg>
          </span>
        </div>
        <p className="mt-8 text-[clamp(22px,1.75vw,27px)] font-extrabold leading-[1.15] tracking-[-0.025em] [overflow-wrap:anywhere]">{item}</p>
      </div>
    </motion.li>
  );
}
