'use client';

import { useEffect, useRef } from 'react';
import Pic from '@/components/creators/Pic';
import Way, { Arrow } from '@/components/creators/Way';
import { PICK_SERVICE, useStill } from '@/components/creators/motion';
import { clamp, LANDED, mix, range, sideAt, windowAt, type Box } from '@/components/creators/scroll';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { PublicSite } from '@/lib/creators/site';
import type { Locale } from '@/types';

/** Wide screens; creators.css asks the same question. */
const LOOK = '(min-width: 768px) and (orientation: landscape)';

/**
 * The cover and what it turns into. Wide screens, one number from 0 to 1:
 *   0–0.3    the words leave line by line, the photograph begins to close around the faces
 *   0.3–0.8  the two side frames fill the opening beside it, from the inner edge outwards, on one axis
 *   0.8–1    the lime line runs along the foot of all three frames, the names settle
 * Phones: the cover leaves as it is. Its lime corner comes back on the street frame,
 * grows into a line and the picture follows it; the two small frames open away from each other.
 * The page is never held and nothing is stretched. Scrolling back plays the same way back.
 * Without motion the finished sheet simply stands there.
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
    const sides = Array.from(box.querySelectorAll<HTMLElement>('.cr-shot-start .cr-shot-frame, .cr-shot-end .cr-shot-frame'));
    let asked = 0;
    let rushed = false;
    // Written only when it changes: a new value makes the browser look at everything inside again.
    const told: Record<string, string> = {};
    const [cover, sheetNode] = [picture.parentElement!, cell.closest<HTMLElement>('.cr-sheet')!];
    // Words change place at a mark and finish by themselves: wherever the reader stops, no letter is cut in half.
    const words = Array.from(cover.querySelectorAll<HTMLElement>('.cr-eyebrow, h1 span, .cr-lead, .cr-ways'));
    const tell = (name: string, value: number) => {
      const text = value.toFixed(3);
      if (told[name] === text) return;
      told[name] = text;
      (name === '--p' ? cover : sheetNode).style.setProperty(name, text);
    };
    let size = { w: 0, h: 0, view: 1, top: 0, cell: { x: 0, y: 0, w: 1, h: 1 }, own: [] as Box[], corner: 0, row: 0 };
    const measure = () => {
      sides.forEach((one) => one.removeAttribute('style'));
      const a = box.getBoundingClientRect();
      const at = (node: HTMLElement) => { const b = node.getBoundingClientRect(); return { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height }; };
      // clientHeight: the address bar of a phone comes and goes without moving a beat.
      size = { w: picture.offsetWidth, h: picture.offsetHeight, view: document.documentElement.clientHeight, top: a.top + window.scrollY, cell: at(cell), own: sides.map(at), corner: 0, row: 0 };
      size.corner = corners.offsetTop + corners.offsetHeight;
      size.row = size.own[0]?.y ?? 0;
    };
    const draw = () => {
      asked = 0;
      const { w, h, view, top, cell: goal, own, corner, row } = size;
      const seen = window.scrollY - top;
      if (seen > 2 && !rushed) {
        // Who scrolls at once does not wait for the entrance.
        rushed = true;
        box.getAnimations({ subtree: true }).forEach((one) => one.updatePlaybackRate(3));
      }
      if (!look.matches) {
        const head = 64;
        const line = Math.max(corner - head - 210, goal.y - view * 0.9);
        tell('--line', range(seen, line, line + 140));
        tell('--open', range(seen, line + 45, line + 235));
        tell('--pair', range(seen, row - view * 0.92, row - view * 0.62));
        tell('--p', 0);
        words.forEach((one) => one.removeAttribute('data-gone'));
        sheetNode.toggleAttribute('data-main', seen > line + 215);
        sheetNode.toggleAttribute('data-pair', seen > row - view * 0.7);
        picture.removeAttribute('style');
        corners.removeAttribute('style');
        return;
      }
      const way = Math.max(view * 0.45, goal.y + goal.h / 2 - view * 0.485);
      const p = clamp(seen / way);
      // Nothing in the style sheet asks for more than this: words, shade and credit are gone.
      tell('--p', Math.min(p, 0.64));
      tell('--line', range(p, LANDED, 1));
      box.toggleAttribute('data-foot', p > LANDED);
      words.forEach((one, i) => one.toggleAttribute('data-gone', p > 0.07 + i * 0.035));
      sheetNode.toggleAttribute('data-main', p > 0.84);
      sheetNode.toggleAttribute('data-pair', p > 0.84);
      const s = windowAt(p, { w, h, view, seen: Math.max(0, seen), landed: way * LANDED }, goal);
      sides.forEach((one, i) => {
        const to = sideAt(s, goal, own[i]);
        one.style.transform = to.k === 1 && !to.hidden ? '' : `translate(${to.x.toFixed(2)}px, ${to.y.toFixed(2)}px) scale(${to.k.toFixed(5)})`;
        one.style.clipPath = to.hidden > 0.01 ? `inset(0 ${to.before ? 0 : to.hidden.toFixed(1)}px 0 ${to.before ? to.hidden.toFixed(1) : 0}px)` : '';
      });
      if (p <= 0) {
        picture.removeAttribute('style');
        corners.removeAttribute('style');
        return;
      }
      const u = clamp((w - s.w) / (w - goal.w || 1));
      // The part of the photograph that is still to be seen, in the proportions of its window.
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
    measure();
    draw();
    const watch = new ResizeObserver(again);
    watch.observe(box);
    window.addEventListener('scroll', ask, { passive: true });
    look.addEventListener('change', again);
    return () => {
      cancelAnimationFrame(asked);
      watch.disconnect();
      window.removeEventListener('scroll', ask);
      look.removeEventListener('change', again);
      delete box.dataset.live;
      box.removeAttribute('data-foot');
      words.forEach((one) => one.removeAttribute('data-gone'));
      ['data-main', 'data-pair'].forEach((name) => sheetNode.removeAttribute(name));
      [cover, sheetNode, picture, corners, ...sides].forEach((one) => one.removeAttribute('style'));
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
        <div ref={photo} className="cr-cover-photo"><Pic photo={photos.opening} tall={photos.openingTall} locale={locale} sizes="100vw" first /></div>
        <div ref={marks} className="cr-marks" aria-hidden="true"><i /><i /></div>
        <div className="cr-cover-copy">
          <p className="cr-eyebrow">{t.eyebrow}</p>
          <h1 className="cr-display">{t.title.map((line, i) => <span key={line} style={{ '--i': i } as React.CSSProperties}>{line}{i < t.title.length - 1 ? ' ' : ''}</span>)}</h1>
          <p className="cr-lead">{t.text}</p>
          <div className="cr-ways">
            <Way href={`${home}/request-proposal?from=hero`} className="cr-button cr-lime">{nav.brand}<Arrow /></Way>
            <Way href={`${home}/apply?from=hero`} className="cr-button cr-paper">{nav.apply}<Arrow /></Way>
          </div>
        </div>
        {photos.opening.kind === 'concept' && <p className="cr-credit">{concept}</p>}
      </div>
      <nav className="cr-sheet" aria-label={sheet.label}>
        {small('influencer', 'start')}
        <a href="#service-launch" onClick={pick('launch')} className="cr-shot cr-shot-main">
          <span ref={frame} className="cr-shot-frame">{/* Phones have just seen the cover above: the frame shows the launch itself there. */}<Pic photo={photos.opening} tall={photos.launch} locale={locale} sizes="45vw" plain /><i className="cr-edge" /></span>
          <span className="cr-shot-name">{sheet.launch}<Arrow /></span>
        </a>
        {small('pr', 'end')}
        <i className="cr-rule" aria-hidden="true"><i /><i /></i>
      </nav>
      {(['influencer', 'launch', 'pr'] as const).some((key) => photos[key].kind === 'concept') && <p className="cr-sheet-credit">{concept}</p>}
    </section>
  );
}
