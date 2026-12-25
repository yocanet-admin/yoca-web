'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Failed, Keys, Picture, Spoken, start, useRun } from '@/components/creators/archive/Player';
import { useStill } from '@/components/creators/motion';
import type { CreatorsCopy } from '@/components/creators/archive/copy';
import { sameMoment, say, type Pair, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

type Angle = 'room' | 'phone';
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * One moment from two cameras. The section comes in with the vertical film and,
 * while the page moves on, the picture steps back until it is the phone in the
 * room (--p: 0 film, 1 phone in the room). The page itself is never held. From
 * then on the two choices change the angle and nothing else: moment, pause,
 * sound and captions stay. Without a phone position in the record, or with
 * reduced motion, it is a plain cut.
 */
export default function View({ t, film, concept, locale, pair }: { t: CreatorsCopy['view']; film: CreatorsCopy['film']; concept: string; locale: Locale; pair: Pair & { room: SiteFilm; phone: SiteFilm } }) {
  const stage = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLVideoElement>(null);
  const phone = useRef<HTMLVideoElement>(null);
  const still = useStill();
  const [angle, setAngle] = useState<Angle>('room');
  /** The picture follows the page until it has arrived or somebody chose an angle. */
  const [opening, setOpening] = useState(false);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [broken, setBroken] = useState<Record<Angle, boolean>>({ room: false, phone: false });
  const [attempt, setAttempt] = useState(0);
  const { load, running, toggle, refused } = useRun(stage, 0.3, broken[angle]);
  const { place } = pair;

  // Where the phone stands in the room picture as it is cropped right now.
  const measure = useCallback(() => {
    const box = stage.current;
    const card = layer.current;
    if (!box || !card || !place) return;
    const [w, h] = [box.clientWidth, box.clientHeight];
    const scale = Math.max(w / pair.room.width, h / pair.room.height);
    const [iw, ih] = [pair.room.width * scale, pair.room.height * scale];
    const [fx, fy] = window.innerWidth >= 768 ? pair.room.focus.desktop : pair.room.focus.mobile;
    const x = ((w - iw) * fx) / 100 + (iw * place[0]) / 100 - w / 2;
    const y = ((h - ih) * fy) / 100 + (ih * place[1]) / 100 - h / 2;
    box.style.setProperty('--x', `${x.toFixed(1)}px`);
    box.style.setProperty('--y', `${y.toFixed(1)}px`);
    box.style.setProperty('--s', ((ih * place[2]) / 100 / card.offsetHeight).toFixed(4));
  }, [pair, place]);
  useEffect(() => {
    measure();
    if (!stage.current) return undefined;
    const watch = new ResizeObserver(measure);
    watch.observe(stage.current);
    return () => watch.disconnect();
  }, [measure]);

  // The way from the film to the room, tied to the page.
  useEffect(() => {
    if (still || !place || !stage.current || stage.current.getBoundingClientRect().top < window.innerHeight * 0.8) return undefined;
    setOpening(true);
    return () => setOpening(false);
  }, [still, place]);
  useEffect(() => {
    const box = stage.current;
    if (!opening || !box) return undefined;
    let frame = 0;
    const read = () => {
      frame = 0;
      const { top } = box.getBoundingClientRect();
      const h = window.innerHeight;
      const p = clamp((h * 0.72 - top) / (h * 0.5));
      box.style.setProperty('--p', p.toFixed(3));
      if (p >= 1) setOpening(false);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      box.style.removeProperty('--p');
    };
  }, [opening]);

  useEffect(() => {
    const [on, off] = angle === 'room' ? [room.current, phone.current] : [phone.current, room.current];
    if (!running || !load) {
      on?.pause();
      off?.pause();
      return;
    }
    void start(on, refused);
    // On the way into the room both pictures are visible, silent, at the same moment.
    if (opening && off) {
      if (on && off.paused) off.currentTime = sameMoment(on.currentTime, angle, pair);
      void start(off, refused);
    } else off?.pause();
  }, [angle, running, load, opening, refused, pair, attempt]);

  const turn = (to: Angle) => {
    if (opening) setOpening(false);
    if (to === angle) return;
    const [from, next] = angle === 'room' ? [room.current, phone.current] : [phone.current, room.current];
    if (from && next) {
      const at = sameMoment(from.currentTime, angle, pair);
      next.currentTime = Number.isFinite(next.duration) ? Math.min(at, Math.max(0, next.duration - 0.05)) : at;
    }
    setAngle(to);
  };
  const now = pair[angle];
  const lines = now.captions[locale];
  const failed = broken[angle];
  const retry = () => {
    setBroken({ room: false, phone: false });
    setAttempt((n) => n + 1);
  };
  const video = (which: Angle, ref: typeof room) => !broken[which] && (
    <video key={`${which}${attempt}`} ref={ref} src={load ? pair[which].src : undefined} muted={muted || angle !== which || opening} loop playsInline preload="auto" tabIndex={-1} aria-hidden="true" onError={() => load && setBroken((all) => ({ ...all, [which]: true }))} />
  );

  return (
    <section id="cekim" className="scroll-mt-[72px] bg-[#C9DDE8] text-black" data-angle={angle} data-opening={opening || undefined} data-cut={place ? undefined : ''}>
      <div className="mx-auto grid max-w-[1720px] gap-6 px-5 pb-5 pt-10 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10 lg:pb-7">
        <div>
          <h2 className="cr-display text-[clamp(42px,5vw,96px)] leading-[0.94]">{t.title}</h2>
          <p className="mt-4 max-w-[40ch] text-[18px] font-medium leading-snug lg:mt-3 lg:max-w-none lg:text-[20px]">{t.text}</p>
        </div>
        <div role="group" aria-label={t.group} className="grid grid-cols-2 border-2 border-black lg:min-w-[420px]">
          {([['room', t.behind], ['phone', t.ready]] as const).map(([key, name]) => (
            <button key={key} type="button" aria-pressed={angle === key} onClick={() => turn(key)} className={`flex min-h-14 items-center justify-center gap-2 px-3 text-[17px] font-bold transition-colors ${angle === key ? 'bg-black text-[#A2FF00]' : 'hover:bg-white/60'}`}>
              <span aria-hidden="true" className={`h-2.5 w-2.5 flex-none rounded-full border-2 border-current ${angle === key ? 'bg-current' : ''}`} />{name}
            </button>
          ))}
        </div>
      </div>
      <div ref={stage} className="cr-stage" role="img" aria-label={say(now.alt, locale)}>
        <Picture film={pair.room} words={say(pair.room.alt, locale)} sizes="100vw" className="cr-room" video={video('room', room)} />
        <div ref={layer} className="cr-phone"><Picture film={pair.phone} words={say(pair.phone.alt, locale)} sizes="(min-width: 768px) 40vw, 100vw" video={video('phone', phone)} /></div>
      </div>
      <div className="cr-strip">
        {now.kind === 'concept' && <p className="cr-kind">{concept}</p>}
        {failed ? <Failed t={film} retry={retry} /> : <Spoken video={angle === 'room' ? room : phone} lines={lines} locale={locale} on={captions && load} />}
        <Keys t={film} running={running} toggle={failed ? retry : toggle} muted={muted} setMuted={setMuted} captions={captions} setCaptions={setCaptions} sound={now.sound} lines={lines.length > 0} />
      </div>
    </section>
  );
}
