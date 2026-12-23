'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { Captions, Controls } from '@/components/creators/Film';
import { useStill } from '@/components/creators/motion';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { PHONE_CUES, PHONE_FILM, ROOM_FILM, sameMoment } from '@/lib/creators/films';
import type { Locale } from '@/types';

type Angle = 'room' | 'phone';

/**
 * One moment from two cameras. The vertical film grows out of the phone that
 * stands on the counter, and goes on at the matching moment (sameMoment), so
 * the cream never falls twice. Only the angle changes here, nothing else.
 */
export default function View({ t, film, concept, locale }: { t: CreatorsCopy['view']; film: CreatorsCopy['film']; concept: string; locale: Locale }) {
  const stage = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLVideoElement>(null);
  const phone = useRef<HTMLVideoElement>(null);
  const still = useStill();
  const [angle, setAngle] = useState<Angle>('room');
  const [wish, setWish] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(true);
  const want = wish ?? !still;

  useEffect(() => {
    if (!stage.current) return undefined;
    const see = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.35), { threshold: [0, 0.35, 0.7] });
    const approach = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '200px' });
    see.observe(stage.current);
    approach.observe(stage.current);
    return () => {
      see.disconnect();
      approach.disconnect();
    };
  }, []);

  useEffect(() => {
    const [on, off] = angle === 'room' ? [room.current, phone.current] : [phone.current, room.current];
    off?.pause();
    if (want && visible) on?.play().catch(() => undefined);
    else on?.pause();
  }, [angle, want, visible, near]);

  const turn = (to: Angle) => {
    if (to === angle) return;
    const [from, next] = angle === 'room' ? [room.current, phone.current] : [phone.current, room.current];
    if (from && next) next.currentTime = sameMoment(from.currentTime, angle);
    setAngle(to);
  };
  const other: Angle = angle === 'room' ? 'phone' : 'room';

  return (
    <section id="cekim" className="scroll-mt-[72px] bg-[#C9DDE8] text-black" data-angle={angle}>
      <div className="mx-auto grid max-w-[1720px] gap-6 px-5 pb-5 pt-10 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10 lg:pb-7 lg:pt-10">
        <div>
          <h2 className="cr-display text-[clamp(42px,5vw,96px)] leading-[0.94]">{t.title}</h2>
          <p className="mt-4 max-w-[40ch] text-[18px] font-medium leading-snug lg:mt-3 lg:max-w-none lg:text-[20px]">{t.text}</p>
        </div>
        <div role="group" aria-label={t.group} className="grid grid-cols-2 border-2 border-black lg:min-w-[420px]">
          {([['room', t.behind], ['phone', t.ready]] as const).map(([key, name]) => (
            <button key={key} type="button" aria-pressed={angle === key} onClick={() => turn(key)} className={`min-h-14 px-3 text-[17px] font-bold transition-colors ${angle === key ? 'bg-black text-[#A2FF00]' : 'hover:bg-white/60'}`}>{name}</button>
          ))}
        </div>
      </div>
      <div ref={stage} className="cr-stage relative overflow-hidden bg-[#a9bcc6]">
        <img src={ROOM_FILM.poster} alt="" width={1920} height={1080} loading="lazy" className="cr-room" />
        <video ref={room} src={near ? ROOM_FILM.src : undefined} muted loop playsInline preload="auto" aria-label={t.behindAlt} aria-hidden={angle !== 'room'} className="cr-room" />
        <div className="cr-phone" aria-hidden={angle !== 'phone'}>
          <img src={PHONE_FILM.poster} alt="" width={1080} height={1920} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_74%]" />
          <video ref={phone} src={near ? PHONE_FILM.src : undefined} muted={muted || angle !== 'phone'} loop playsInline preload="auto" aria-label={t.readyAlt} className="absolute inset-0 h-full w-full object-cover object-[50%_74%]" />
          {captions && angle === 'phone' && <Captions video={phone} cues={PHONE_CUES} locale={locale} className="absolute inset-x-4 bottom-[68px]" />}
        </div>
        <span className="absolute start-3 top-3 bg-black/60 px-3 py-2 text-[14px] font-semibold leading-none text-white sm:start-8 sm:top-6">{concept}</span>
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-8 sm:bottom-6">
          <button type="button" onClick={() => turn(other)} className="min-h-12 bg-[#A2FF00] px-4 text-[16px] font-bold text-black transition-colors hover:bg-black hover:text-white">{angle === 'room' ? t.hint : t.back}</button>
          <Controls t={film} want={want} toggle={() => setWish(!want)} muted={muted} setMuted={setMuted} captions={captions} setCaptions={setCaptions} silent={angle === 'room'} />
        </div>
      </div>
    </section>
  );
}
