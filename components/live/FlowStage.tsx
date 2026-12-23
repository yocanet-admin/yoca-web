'use client';

import { useEffect, useRef, useState } from 'react';
import LiveScreen from '@/components/live/LiveScreen';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';

/**
 * "How this becomes real": the section holds still while scrolling walks
 * through the steps; the screen shows a moving picture of the step at hand.
 * On very low windows the steps change by themselves; with "reduce motion"
 * (and without JavaScript) all steps are simply listed.
 */
export default function FlowStage({ title, steps, icons }: { title: string; steps: string[]; icons: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [mode, setMode] = useState<'list' | 'pinned' | 'auto'>('list');
  const [active, setActive] = useState(0);
  const [done, setDone] = useState(0);
  const count = steps.length;

  useEffect(() => {
    if (reduced) {
      setMode('list');
      return undefined;
    }
    const query = window.matchMedia('(min-height: 600px)');
    const apply = () => setMode(query.matches ? 'pinned' : 'auto');
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, [reduced]);

  useEffect(() => {
    if (mode === 'auto') {
      const timer = window.setInterval(() => setActive((i) => (i + 1) % count), 2800);
      return () => window.clearInterval(timer);
    }
    if (mode !== 'pinned') return undefined;
    let raf = 0;
    const read = () => {
      raf = 0;
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const p = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
      setDone(p);
      setActive(Math.min(count - 1, Math.floor(p * count * 0.999)));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [mode, count]);

  const list = mode === 'list';
  const fill = mode === 'pinned' ? done : (active + 1) / count;

  return (
    <section ref={ref} className="relative z-[7] bg-surface-deep" style={mode === 'pinned' ? { height: `${100 + count * 42}svh` } : undefined}>
      <div className={mode === 'pinned' ? 'sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-[72px]' : 'py-20'}>
        <div className="container-y grid items-center gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[5vw]">
          <div className="lg:order-2">
            <LiveScreen scene={icons[active] ?? icons[0]} bare className="mx-auto h-[32svh] w-full lg:h-[min(62svh,560px)]" />
          </div>
          <div>
            <h2 className="text-[clamp(20px,1.8vw,28px)] font-extrabold leading-tight tracking-[-0.02em]">{title}</h2>
            <div className="relative mt-5 ps-8 lg:mt-8 lg:ps-11">
              <span aria-hidden="true" className="absolute inset-y-1 start-0 w-1.5 bg-surface-elevated">
                <span className="absolute inset-0 origin-top bg-yoca-lime" style={{ transform: `scaleY(${list ? 1 : fill})` }} />
              </span>
              <ol>
                {steps.map((step, index) => {
                  const on = list || index === active;
                  return (
                    <li
                      key={step}
                      aria-current={!list && on ? 'step' : undefined}
                      className={`flex origin-[0%_50%] items-baseline gap-4 py-[0.7svh] text-[clamp(28px,min(4.4vw,7.4svh),68px)] font-extrabold leading-[1.08] tracking-[-0.04em] transition-[color,transform] duration-300 rtl:origin-[100%_50%] ${
                        on ? 'text-white' : index < active ? 'text-yoca-green' : 'text-[#737985]'
                      } ${!list && on ? 'translate-x-2 rtl:-translate-x-2' : ''}`}
                    >
                      <span className="w-6 flex-none text-[15px] tracking-normal">{index + 1}</span>
                      {step}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
