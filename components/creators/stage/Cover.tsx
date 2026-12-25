'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';

/** Accent of the cover for each subject on offer; ink type stands on all three. */
const ACCENT = ['#a2ff00', '#ff7a59', '#8fd0ff'];

/**
 * "Make your own cover": the portrait as the cover of a magazine. A subject
 * changes the accent and the word on the strip, nothing else: it is a preview,
 * it neither fills the application nor says anything about a real person.
 */
export default function Cover({ subjects, label, children }: { subjects: string[]; /** What the three buttons are about, for people who do not see them. */ label: string; /** The photograph with its source line. */ children: ReactNode }) {
  const [now, setNow] = useState(0);
  return (
    <div className="st-cover-box" style={{ '--accent': ACCENT[now % ACCENT.length] } as CSSProperties}>
      <div className="st-cover">
        <p className="st-mast cr-display" aria-hidden="true" dir="ltr"><span>YOCA</span><span>CREATORS</span></p>
        {children}
        <p className="st-strip cr-display" aria-hidden="true"><span key={now}>{subjects[now]}</span><i /></p>
      </div>
      <div className="st-pick" role="group" aria-label={label}>
        {subjects.map((one, i) => <button key={one} type="button" aria-pressed={i === now} onClick={() => setNow(i)} style={{ '--own': ACCENT[i % ACCENT.length] } as CSSProperties}><i aria-hidden="true" />{one}</button>)}
      </div>
    </div>
  );
}
