'use client';

import { useEffect, useRef } from 'react';
import Pic from '@/components/creators/Pic';
import Way, { Arrow } from '@/components/creators/Way';
import { PICK_SERVICE, useStill } from '@/components/creators/motion';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { PublicSite } from '@/lib/creators/site';
import type { Locale } from '@/types';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = (u: number) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);
const LOOK = '(min-width: 768px) and (orientation: landscape)';

/**
 * The cover and what it turns into. While the page moves on, the mask of the
 * cover photograph closes until it is the middle frame of a contact sheet, and
 * two more frames open from the sides. The page is never held: the picture only
 * takes a longer way down than the page. It is scaled as a whole and cropped,
 * never stretched. Phones: the sheet has a frame of its own that narrows, with
 * two small ones below. Without motion the finished sheet simply stands there.
 */
export default function Opening({ t, nav, sheet, concept, photos, base, locale }: { t: CreatorsCopy['hero']; nav: CreatorsCopy['nav']; sheet: CreatorsCopy['sheet']; concept: string; photos: PublicSite['photos']; base: string; locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const marks = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLSpanElement>(null);
  const still = useStill();
  const [fx, fy] = photos.opening.focus.desktop;

  useEffect(() => {
    // The entrance belongs to the first look only.
    const timer = window.setTimeout(() => { document.documentElement.dataset.crSeen = ''; }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const [box, picture, corners, cell] = [root.current, photo.current, marks.current, frame.current];
    if (still || !box || !picture || !corners || !cell) return undefined;
    const look = window.matchMedia(LOOK);
    let asked = 0;
    let size = { w: 0, h: 0, x: 0, y: 0, cw: 1, ch: 1, top: 0 };
    const measure = () => {
      const [a, b] = [box.getBoundingClientRect(), cell.getBoundingClientRect()];
      size = { w: picture.offsetWidth, h: picture.offsetHeight, x: b.left - a.left, y: b.top - a.top, cw: b.width, ch: b.height, top: a.top + window.scrollY };
    };
    const draw = () => {
      asked = 0;
      const { w, h, x, y, cw, ch, top } = size;
      const seen = window.scrollY - top;
      const middle = Math.max(window.innerHeight * 0.45, y + ch / 2 - window.innerHeight / 2);
      const p = clamp(seen / middle);
      box.style.setProperty('--p', p.toFixed(4));
      if (!look.matches || p <= 0) {
        picture.removeAttribute('style');
        corners.removeAttribute('style');
        return;
      }
      const u = ease(p);
      const s = { x: mix(0, x, u), y: mix(0, y, u), w: mix(w, cw, u), h: mix(h, ch, u) };
      // The part of the photograph that is still to be seen, in the proportions of the mask.
      const rh = mix(h, h * 0.88, u);
      const rw = Math.min(w, (rh * s.w) / s.h);
      const rx = ((w - rw) * fx) / 100;
      const ry = ((h - rh) * fy) / 100;
      const scale = s.h / rh;
      picture.style.transform = `translate(${(s.x - rx * scale).toFixed(2)}px, ${(s.y - ry * scale).toFixed(2)}px) scale(${scale.toFixed(5)})`;
      picture.style.clipPath = `inset(${ry.toFixed(1)}px ${(w - rx - rw).toFixed(1)}px ${(h - ry - rh).toFixed(1)}px ${rx.toFixed(1)}px)`;
      const inset = mix(20, 0, u);
      corners.style.cssText = `inset:auto;left:${(s.x + inset).toFixed(1)}px;top:${(s.y + mix(84, 0, u)).toFixed(1)}px;width:${(s.w - 2 * inset).toFixed(1)}px;height:${(s.h - mix(104, 0, u)).toFixed(1)}px`;
    };
    const ask = () => { if (!asked) asked = requestAnimationFrame(draw); };
    const again = () => { measure(); ask(); };
    box.dataset.live = '';
    again();
    const watch = new ResizeObserver(again);
    watch.observe(box);
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', again);
    return () => {
      cancelAnimationFrame(asked);
      watch.disconnect();
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', again);
      delete box.dataset.live;
      box.style.removeProperty('--p');
      picture.removeAttribute('style');
      corners.removeAttribute('style');
    };
  }, [still, fx, fy]);

  const pick = (key: string) => () => window.dispatchEvent(new CustomEvent(PICK_SERVICE, { detail: key }));
  const home = `${base}/creators`;
  // A wide photograph fills its upright frame by height, so it is needed larger than the frame is wide.
  const small = (key: 'influencer' | 'pr', side: 'start' | 'end') => (
    <a href={`#service-${key}`} onClick={pick(key)} className={`cr-shot cr-shot-${side}`}>
      <span className="cr-shot-frame"><Pic photo={photos[key]} locale={locale} sizes={photos[key].width > photos[key].height ? '(min-width: 768px) 50vw, 75vw' : '(min-width: 768px) 30vw, 50vw'} plain /></span>
      <span className="cr-shot-name">{sheet[key]}<Arrow /></span>
    </a>
  );
  return (
    <section ref={root} className="cr-open">
      {/* Before the first paint: the entrance plays once per visit. */}
      <script dangerouslySetInnerHTML={{ __html: "try{var s=sessionStorage;if(s.getItem('cr-seen'))document.documentElement.dataset.crSeen='';s.setItem('cr-seen','1')}catch(e){}" }} />
      <div className="cr-cover">
        <div ref={photo} className="cr-cover-photo" data-way="opening"><Pic photo={photos.opening} tall={photos.openingTall} locale={locale} sizes="100vw" first /></div>
        <div ref={marks} className="cr-marks" aria-hidden="true"><i /><i /></div>
        <div className="cr-cover-copy">
          <p className="cr-eyebrow">{t.eyebrow}</p>
          <h1 className="cr-display">{t.title.map((line, i) => <span key={line} style={{ '--i': i } as React.CSSProperties}>{line}{i < t.title.length - 1 ? ' ' : ''}</span>)}</h1>
          <p className="cr-lead">{t.text}</p>
          <div className="cr-ways">
            <Way href={`${home}/request-proposal?from=hero`} photo="opening" className="cr-button cr-lime">{nav.brand}<Arrow /></Way>
            <Way href={`${home}/apply?from=hero`} photo="opening" className="cr-button cr-paper">{nav.apply}<Arrow /></Way>
          </div>
        </div>
        {photos.opening.kind === 'concept' && <p className="cr-credit">{concept}</p>}
      </div>
      <nav className="cr-sheet" aria-label={sheet.label}>
        {small('influencer', 'start')}
        <a href="#service-launch" onClick={pick('launch')} className="cr-shot cr-shot-main">
          <span ref={frame} className="cr-shot-frame">{/* Phones have just seen the cover above: the frame shows the launch itself there. */}<Pic photo={photos.opening} tall={photos.launch} locale={locale} sizes="45vw" plain /></span>
          <span className="cr-shot-name">{sheet.launch}<Arrow /></span>
        </a>
        {small('pr', 'end')}
      </nav>
      {(['influencer', 'launch', 'pr'] as const).some((key) => photos[key].kind === 'concept') && <p className="cr-sheet-credit">{concept}</p>}
    </section>
  );
}
