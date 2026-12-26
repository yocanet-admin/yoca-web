'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';

export interface CoverOne { key: string; subject: string; accent: string; /** The photograph with its source line. */ figure: ReactNode }

/**
 * "Make your own cover": three editorial covers, one for each subject that has a portrait of its own.
 * A subject changes photograph, strip and accent in one step, because all three hang on one number. All
 * covers are in the page from the start and only one is shown, so a quick choice never shows the portrait
 * of another subject. It is a preview: it neither fills the application nor says anything about a real person.
 */
export default function Cover({ covers, label }: { covers: CoverOne[]; /** What the buttons are about, for people who do not see them. */ label: string }) {
  const [now, setNow] = useState(0);
  const one = covers[Math.min(now, covers.length - 1)];
  return (
    <div className="st-cover-box" style={{ '--accent': one.accent } as CSSProperties}>
      <div className="st-cover">
        <p className="st-mast cr-display" aria-hidden="true" dir="ltr"><span>YOCA</span><span>CREATORS</span></p>
        <div className="st-faces">
          {covers.map((cover, i) => <div key={cover.key} className="st-face-one" data-on={i === now ? '' : undefined} data-way={i === now ? 'creator' : undefined} aria-hidden={i === now ? undefined : true}>{cover.figure}</div>)}
        </div>
        <p className="st-strip cr-display" aria-hidden="true"><span>{one.subject}</span><i /></p>
      </div>
      {covers.length > 1 && (
        <div className="st-pick" role="group" aria-label={label}>
          {covers.map((cover, i) => <button key={cover.key} type="button" aria-pressed={i === now} onClick={() => setNow(i)} style={{ '--own': cover.accent } as CSSProperties}><i aria-hidden="true" />{cover.subject}</button>)}
        </div>
      )}
    </div>
  );
}
