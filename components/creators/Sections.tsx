'use client';

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { FilmKey } from '@/lib/creators/films';
import Film from '@/components/creators/Film';
import { useProgress, useStill } from '@/components/creators/motion';

/* ── Choose your world ────────────────────────────────────────────────── */
export function Worlds({ t, base }: { t: CreatorsCopy['worlds']; base: string }) {
  const [open, setOpen] = useState<0 | 1 | null>(null);
  const sides = [
    { id: 'creators', world: 'creator', title: t.create, tag: t.createTag, text: t.createText, points: t.createPoints, cta: t.createCta, film: 'beauty' as FilmKey, ground: 'bg-[#FFB3D9] text-black', button: 'bg-black text-white' },
    { id: 'brands', world: 'brand', title: t.represent, tag: t.representTag, text: t.representText, points: t.representPoints, cta: t.representCta, film: 'fashion' as FilmKey, ground: 'bg-[#0A0A0A] text-white', button: 'bg-[#A2FF00] text-black' },
  ];
  return (
    <section className="cr-worlds grid" data-open={open ?? undefined}>
      {sides.map((side, index) => (
        <article key={side.id} id={side.id} onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(index as 0 | 1)} onPointerLeave={() => setOpen(null)} onFocus={() => setOpen(index as 0 | 1)} className={`relative flex min-h-[92svh] scroll-mt-20 flex-col justify-between gap-10 overflow-hidden p-5 pt-24 sm:p-8 sm:pt-28 ${side.ground}`}>
          <div className="cr-world-film absolute end-0 top-0 h-full w-[46%] [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] rtl:[clip-path:polygon(0_0,82%_0,100%_100%,0_100%)]"><Film film={side.film} active={open === null || open === index} /></div>
          <div className="relative">
            <p className="text-[18px] font-bold">{side.tag}</p>
            <h2 className="cr-display mt-3 max-w-[9ch] text-[clamp(40px,4.1vw,80px)] leading-[0.88]">{side.title}</h2>
          </div>
          <div className={`cr-world-copy relative max-w-[440px] p-5 ${index ? 'bg-[#0A0A0A]' : 'bg-[#FFB3D9]'} -ms-5`}>
            <p className="text-[18px] font-semibold leading-snug">{side.text}</p>
            <ul className="mt-5 grid gap-2 text-[16px] font-bold">
              {side.points.map((point) => <li key={point} className="flex gap-3"><span aria-hidden="true" className={`slant mt-1.5 block h-3 w-3.5 flex-none ${index ? 'bg-[#A2FF00]' : 'bg-black'}`} />{point}</li>)}
            </ul>
            <a href={`${base}/contact`} className={`cr-button mt-7 ${side.button}`}>{side.cta}</a>
          </div>
        </article>
      ))}
    </section>
  );
}

/* ── The creator wall ─────────────────────────────────────────────────── */
const WALL: Array<{ name: number; film?: FilmKey; ground?: string; tall?: boolean }> = [
  { name: 0, film: 'beauty', tall: true }, { name: 9, ground: 'bg-[#A2FF00]' }, { name: 6, film: 'food' },
  { name: 1, ground: 'bg-[#FFB3D9]' }, { name: 2, film: 'fashion', tall: true }, { name: 7, film: 'tech' },
  { name: 4, film: 'travel' }, { name: 10, ground: 'bg-[#FFC93C]' }, { name: 3, film: 'fitness', tall: true },
  { name: 8, film: 'gaming', tall: true }, { name: 12, ground: 'bg-[#9FD8FF]' }, { name: 5, film: 'creator' }, { name: 11, ground: 'bg-[#FF4A1C]' },
];
export function Wall({ t }: { t: CreatorsCopy['wall'] }) {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  useProgress(ref, (p) => ref.current?.style.setProperty('--p', still ? '0.5' : p.toFixed(4)));
  const columns = [WALL.slice(0, 3), WALL.slice(3, 6), WALL.slice(6, 9), WALL.slice(9)];
  return (
    <section ref={ref} className="cr-wall relative overflow-hidden bg-[#F6F3EC] px-3 py-24 sm:px-5 lg:py-36">
      <div className="mx-2 mb-14 grid gap-5 lg:mx-3 lg:mb-24 lg:grid-cols-[2fr_1fr] lg:items-end">
        <h2 className="cr-display text-[clamp(44px,8.4vw,150px)] leading-[0.86]">{t.title}</h2>
        <p className="max-w-[30ch] text-[20px] font-semibold leading-snug lg:justify-self-end">{t.text}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {columns.map((column, c) => (
          <ul key={c} className="cr-column grid content-start gap-2 sm:gap-3" style={{ '--c': c % 2 ? -1 : 1 } as React.CSSProperties}>
            {column.map((tile) => (
              <li key={tile.name} className={`group relative overflow-hidden ${tile.ground ?? ''} ${tile.film ? (tile.tall ? 'aspect-[9/15]' : 'aspect-[4/5]') : 'aspect-square'}`}>
                {tile.film ? <Film film={tile.film} className="transition-transform duration-500 group-hover:scale-105" /> : <span aria-hidden="true" className="cr-display absolute -bottom-[0.16em] end-[-0.06em] text-[clamp(190px,27vw,470px)] leading-[0.7] transition-transform duration-500 group-hover:-translate-x-4">{Array.from(t.names[tile.name].replace(/^ال/, ''))[0]}</span>}
                <span className={`cr-tag absolute start-0 top-0 max-w-full bg-black px-3 py-2 text-[clamp(14px,1.3vw,20px)] font-extrabold text-white`}>{t.names[tile.name]}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

/* ── Services ─────────────────────────────────────────────────────────── */
const SERVICE_FILMS: FilmKey[] = ['creator', 'beauty', 'tech', 'travel', 'fashion', 'food', 'gaming', 'fitness'];
export function Services({ t }: { t: CreatorsCopy['services'] }) {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="scroll-mt-16 bg-[#A2FF00] px-5 py-24 text-black sm:px-8 lg:py-32">
      <h2 className="text-[clamp(24px,2.2vw,34px)] font-extrabold tracking-[-0.03em]">{t.title}</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(260px,24vw)] lg:gap-14">
        <ul>
          {t.items.map((item, index) => {
            const on = active === index;
            return (
              <li key={item.name} className="border-t-[3px] border-black last:border-b-[3px]">
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`cr-service-${index}`} onClick={() => setActive(index)} onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)} className={`cr-display cr-service block w-full py-3 text-start text-[clamp(30px,5.3vw,92px)] leading-[0.94] ${on ? 'is-on' : ''}`}>{item.name}</button>
                </h3>
                <div id={`cr-service-${index}`} className={`cr-fold ${on ? 'is-open' : ''}`}><div><p className="max-w-[46ch] pb-6 pt-1 text-[clamp(18px,1.6vw,24px)] font-semibold leading-snug">{item.text}</p></div></div>
              </li>
            );
          })}
        </ul>
        <div className="hidden lg:block"><div className="sticky top-28 aspect-[9/16] overflow-hidden">{SERVICE_FILMS.map((film, index) => <div key={film} className={`cr-swap absolute inset-0 ${index === active ? 'is-on' : ''}`}><Film film={film} active={index === active} /></div>)}</div></div>
      </div>
    </section>
  );
}

/* ── Real people, real stories ────────────────────────────────────────── */
const STORY_FILMS: FilmKey[] = ['tech', 'beauty', 'creator', 'travel', 'gaming', 'fitness', 'food', 'fashion'];
export function Stories({ t }: { t: CreatorsCopy['stories'] }) {
  const strip = useRef<HTMLUListElement>(null);
  const go = (way: number) => {
    const el = strip.current;
    if (!el) return;
    const rtl = document.documentElement.dir === 'rtl' ? -1 : 1;
    el.scrollBy({ left: way * rtl * (el.firstElementChild as HTMLElement).offsetWidth * 1.05, behavior: 'smooth' });
  };
  return (
    <section id="ugc" className="scroll-mt-16 overflow-hidden bg-[#FF4A1C] py-24 text-black lg:py-32">
      <div className="px-5 sm:px-8">
        <h2 className="cr-display text-[clamp(42px,9.2vw,168px)] leading-[0.84]"><span className="block">{t.title[0]}</span><span className="block text-[#F6F3EC]">{t.title[1]}</span></h2>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-[40ch] text-[20px] font-bold leading-snug">{t.text}</p>
          <div className="flex gap-2">
            {[[-1, t.previous], [1, t.next]].map(([way, label]) => (
              <button key={label} type="button" aria-label={label as string} onClick={() => go(way as number)} className="grid h-14 w-16 place-items-center bg-black text-white hover:bg-[#A2FF00] hover:text-black">
                <svg viewBox="0 0 24 24" className={`h-7 w-7 ${way === -1 ? 'rotate-180 rtl:rotate-0' : 'rtl:rotate-180'}`} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7" /></svg>
              </button>
            ))}
          </div>
        </div>
      </div>
      <ul ref={strip} tabIndex={0} aria-label={t.title.join(' ')} className="cr-strip mt-12 flex gap-3 overflow-x-auto bg-black px-5 py-9 sm:px-8">
        {t.items.map((item, index) => (
          <li key={item.name} className="relative aspect-[9/16] w-[64vw] flex-none overflow-hidden sm:w-[300px] lg:w-[23vw]">
            <Film film={STORY_FILMS[index]} />
            <div className="absolute inset-x-0 bottom-0 bg-black p-4 text-white"><h3 className="text-[clamp(22px,1.9vw,30px)] font-extrabold leading-tight tracking-[-0.03em]">{item.name}</h3><p className="mt-1 text-[16px] font-semibold text-white/80">{item.text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── From idea to impact: the same six films, five choreographies ─────── */
// x, y (% of the stage, centre of the card), width (% of stage height), turn
const SCENES: number[][][] = [
  [[14, 24, 20, -14], [38, 68, 17, 9], [60, 22, 19, 16], [84, 60, 21, -8], [22, 82, 15, 20], [86, 16, 14, 12]],
  [[36, 50, 34, -5], [64, 50, 34, 5], [6, 22, 12, -10], [94, 24, 12, 8], [8, 80, 12, 12], [92, 80, 12, -12]],
  [[50, 50, 50, 0], [20, 34, 22, -8], [80, 34, 22, 8], [16, 74, 16, 6], [84, 74, 16, -6], [50, 50, 20, 0]],
  [[10, 50, 24, -3], [26, 40, 24, -3], [42, 56, 24, -3], [58, 40, 24, -3], [74, 56, 24, -3], [90, 44, 24, -3]],
  [[12, 88, 23, 0], [27, 76, 23, 0], [42, 80, 23, 0], [57, 62, 23, 0], [72, 50, 23, 0], [87, 30, 23, 0]],
];
const IMPACT_FILMS: FilmKey[] = ['creator', 'beauty', 'food', 'travel', 'gaming', 'fashion'];
const IMPACT_GROUND = ['#EADFCB', '#FFB3D9', '#A2FF00', '#9FD8FF', '#0A0A0A'];
export function Impact({ t }: { t: CreatorsCopy['impact'] }) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  useProgress(ref, (p) => setStep(Math.min(4, Math.floor(p * 4.999))), true);
  return (
    <section ref={ref} className="relative h-[430svh]" style={{ backgroundColor: IMPACT_GROUND[step], transition: 'background-color .5s' }}>
      <div className={`sticky top-0 flex h-[100svh] flex-col overflow-hidden px-5 pb-6 pt-24 sm:px-8 sm:pt-28 ${step === 4 ? 'text-white' : 'text-black'}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1">
          <h2 className="text-[clamp(24px,2.2vw,34px)] font-extrabold tracking-[-0.03em]">{t.title}</h2>
          <p className="text-[17px] font-bold">{t.text}</p>
        </div>
        <div aria-hidden="true" className="cr-stage relative my-4 min-h-0 flex-1">
          {IMPACT_FILMS.map((film, index) => {
            const [x, y, w, r] = SCENES[step][index];
            return <div key={film} className="cr-actor absolute aspect-[9/16] overflow-hidden" style={{ '--x': x, top: `${y}%`, width: `calc(${w * 0.5625}cqh * var(--k, 1.15))`, transform: `translate(-50%,-50%) rotate(${r}deg)`, zIndex: step === 2 && index === 0 ? 3 : 1 } as React.CSSProperties}><Film film={film} /></div>;
          })}
        </div>
        <ol className="relative grid">
          {t.steps.map((item, index) => (
            <li key={item.name} className={`cr-step col-start-1 row-start-1 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between ${index === step ? 'is-on' : ''}`}>
              <h3 className="cr-display text-[clamp(44px,min(10.5vw,22svh),190px)] leading-[0.82]">{item.name}</h3>
              <p className="max-w-[28ch] text-[clamp(18px,1.6vw,24px)] font-bold leading-snug lg:pb-2">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Matching: pick criteria, see who moves closer ────────────────────── */
const PEOPLE = Array.from({ length: 16 }, (_, i) => ({ angle: (i / 16) * Math.PI * 2 + (i % 2) * 0.16, fits: [i % 3 === 0, i % 2 === 0, i % 4 < 2, i % 5 !== 1, (i * 7) % 4 === 1, i % 3 !== 1, (i * 3) % 5 < 2, i % 6 > 2], film: (['creator', 'beauty', 'fashion', 'food', 'tech', 'gaming', 'travel', 'fitness'] as FilmKey[])[i % 8] }));
export function Matching({ t }: { t: CreatorsCopy['matching'] }) {
  const [chosen, setChosen] = useState<number[]>([1, 5]);
  const toggle = (index: number) => setChosen((list) => (list.includes(index) ? list.filter((i) => i !== index) : [...list, index]));
  return (
    <section id="matching" className="scroll-mt-16 bg-[#0A0A0A] px-5 py-24 text-white sm:px-8 lg:py-32">
      <h2 className="cr-display text-[clamp(38px,7.4vw,134px)] leading-[0.86]"><span className="block">{t.title[0]}</span><span className="block text-[#A2FF00]">{t.title[1]}</span></h2>
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div>
          <p className="max-w-[40ch] text-[20px] font-semibold leading-snug">{t.text}</p>
          <div role="group" aria-label={t.hint} className="mt-8 flex flex-wrap gap-2">
            {t.criteria.map((name, index) => {
              const on = chosen.includes(index);
              return <button key={name} type="button" aria-pressed={on} onClick={() => toggle(index)} className={`min-h-12 px-4 text-[17px] font-bold transition-colors ${on ? 'bg-[#A2FF00] text-black' : 'bg-white/10 text-white hover:bg-white/20'}`}>{name}</button>;
            })}
          </div>
          <p className="mt-6 text-[15px] text-white/70">{t.note}</p>
        </div>
        <div aria-hidden="true" className="cr-net relative mx-auto lg:-mt-[8vw] aspect-square w-full max-w-[720px]">
          <svg viewBox="-50 -50 100 100" className="absolute inset-0 h-full w-full">
            {PEOPLE.map((person, i) => {
              const score = chosen.length ? chosen.filter((c) => person.fits[c]).length / chosen.length : 0;
              const r = 45 - score * 23;
              return <line key={i} x1="0" y1="0" x2={Math.cos(person.angle) * r} y2={Math.sin(person.angle) * r} className="cr-wire" stroke="#A2FF00" strokeWidth={score === 1 ? 0.9 : 0.25} opacity={score === 1 ? 1 : score * 0.4} />;
            })}
          </svg>
          {PEOPLE.map((person, i) => {
            const score = chosen.length ? chosen.filter((c) => person.fits[c]).length / chosen.length : 0;
            const r = 45 - score * 23;
            const size = 7.5 + score * 5;
            return <span key={i} className="cr-node absolute" style={{ left: `${50 + Math.cos(person.angle) * r}%`, top: `${50 + Math.sin(person.angle) * r}%`, width: `${size}%`, opacity: score === 1 ? 1 : 0.32 + score * 0.3, backgroundImage: `url(/creators/films/${person.film}.jpg)` }} />;
          })}
          <span className="slant absolute left-1/2 top-1/2 grid h-[17%] w-[25%] -translate-x-1/2 -translate-y-1/2 place-items-center bg-[#A2FF00] text-[clamp(14px,1.6vw,24px)] font-extrabold text-black">{t.brand}</span>
        </div>
      </div>
    </section>
  );
}

/* ── Academy ──────────────────────────────────────────────────────────── */
export function Academy({ t, base }: { t: CreatorsCopy['academy']; base: string }) {
  return (
    <section id="academy" className="scroll-mt-16 bg-[#7A5CFF] px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="cr-display text-[clamp(64px,11.4vw,210px)] leading-[0.82] text-[#0A0A0A]">{t.title.map((word) => <span key={word} className="cr-stamp block">{word}</span>)}</h2>
        </div>
        <div className="lg:pt-4">
          <ol>
            {t.topics.map((topic) => <li key={topic} className="cr-topic border-b-2 border-black py-3 text-[clamp(22px,2.4vw,40px)] font-extrabold leading-tight tracking-[-0.035em]">{topic}</li>)}
          </ol>
          <p className="mt-8 max-w-[44ch] text-[19px] font-bold leading-snug">{t.text} {t.note}</p>
          <a href={`${base}/contact`} className="cr-button mt-7 bg-black text-white">{t.cta}</a>
        </div>
      </div>
    </section>
  );
}

/* ── Final experience ─────────────────────────────────────────────────── */
export function Finale({ t, base }: { t: CreatorsCopy['finale']; base: string }) {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  useProgress(ref, (p) => ref.current?.style.setProperty('--p', still ? '0.6' : p.toFixed(4)));
  return (
    <section ref={ref} className="cr-finale relative flex min-h-[100svh] lg:min-h-[132svh] flex-col justify-between overflow-hidden bg-[#F6F3EC] px-5 pb-8 pt-28 text-black sm:px-8">
      <div aria-hidden="true" className="cr-parade absolute inset-x-0 top-[12%] flex gap-3">
        {(['fitness', 'beauty', 'tech', 'food', 'travel', 'gaming', 'fashion', 'creator'] as FilmKey[]).map((film) => <div key={film} className="aspect-[9/16] h-[42svh] flex-none"><Film film={film} /></div>)}
      </div>
      <div className="mt-auto">
        <h2 className="cr-display relative text-[clamp(40px,9.6vw,176px)] leading-[0.84] [overflow-wrap:anywhere]"><span className="block">{t.title[0]}</span><span className="block">{t.title[1]}</span></h2>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <div className="cr-finale-actions flex flex-wrap gap-2">
            <a href={`${base}/contact`} data-for="creator" className="cr-button bg-black text-white">{t.creator}</a>
            <a href={`${base}/contact`} data-for="brand" className="cr-button bg-[#A2FF00] text-black">{t.brand}</a>
          </div>
          <img src="/creators/brand/creators-horizontal-light-ground.svg" alt="Yoca Creators" width={650} height={69} className="cr-lockup h-auto w-[min(420px,80vw)]" />
        </div>
      </div>
    </section>
  );
}
