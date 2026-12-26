'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export interface CoverOne { key: string; subject: string; accent: string; /** The photograph with its source line. */ figure: ReactNode }

/**
 * The cover the visitor chose last, for this visit only and only as a picture: the application page shows the
 * same portrait (IntakeCover). It is memory of this tab, never part of an address, a form, a record or an event.
 */
export const chosenCover = { key: '' };

/**
 * "Make your own cover": three editorial covers, one for each subject that has a portrait of its own.
 *
 * A choice is a wish first. The cover on the page stays as it is until the photograph of the wished one is
 * loaded and decoded; then photograph, strip, accent and pressed button change in one update. Of several
 * quick wishes only the last one counts, and a photograph that cannot be loaded leaves the working cover alone.
 * It is a preview: it neither fills the application nor says anything about a real person.
 */
export default function Cover({ covers, label }: { covers: CoverOne[]; /** What the buttons are about, for people who do not see them. */ label: string }) {
  const [now, setNow] = useState(0);
  const [wait, setWait] = useState(-1);
  const wish = useRef(0);
  const faces = useRef<(HTMLDivElement | null)[]>([]);
  const one = covers[Math.min(now, covers.length - 1)];

  const show = (i: number) => {
    setNow(i);
    setWait(-1);
    chosenCover.key = covers[i].key;
    // This entry of the history remembers its cover, as it remembers its place (Motion.tsx).
    window.history.replaceState({ ...window.history.state, crCover: covers[i].key }, '');
  };
  // Coming back to this entry: its cover, before the first paint. A first visit starts with the first cover.
  useLayoutEffect(() => {
    const i = covers.findIndex((cover) => cover.key === window.history.state?.crCover);
    if (i > 0) { wish.current = i; setNow(i); chosenCover.key = covers[i].key; } else chosenCover.key = covers[0]?.key ?? '';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (i: number) => {
    wish.current = i;
    if (i === now) return setWait(-1);
    const image = faces.current[i]?.querySelector('img');
    if (!image) return;
    setWait(i);
    const ready = () => image.decode().catch(() => undefined).then(() => { if (wish.current === i) show(i); });
    const failed = () => { if (wish.current === i) { wish.current = now; setWait(-1); } };
    image.loading = 'eager';
    if (image.complete) return void (image.naturalWidth ? ready() : failed());
    image.addEventListener('load', ready, { once: true });
    image.addEventListener('error', failed, { once: true });
  };

  return (
    <div className="st-cover-box" style={{ '--accent': one.accent } as CSSProperties}>
      <div className="st-cover">
        <p className="st-mast cr-display" aria-hidden="true" dir="ltr"><span>YOCA</span><span>CREATORS</span></p>
        <div className="st-faces">
          {covers.map((cover, i) => <div key={cover.key} ref={(node) => { faces.current[i] = node; }} className="st-face-one" data-on={i === now ? '' : undefined} data-way={i === now ? 'creator' : undefined} aria-hidden={i === now ? undefined : true}>{cover.figure}</div>)}
        </div>
        <p className="st-strip cr-display" aria-hidden="true"><span>{one.subject}</span><i /></p>
      </div>
      {covers.length > 1 && (
        <div className="st-pick" role="group" aria-label={label}>
          {covers.map((cover, i) => <button key={cover.key} type="button" aria-pressed={i === now} aria-busy={i === wait || undefined} onClick={() => choose(i)} style={{ '--own': cover.accent } as CSSProperties}><i aria-hidden="true" />{cover.subject}</button>)}
        </div>
      )}
    </div>
  );
}
