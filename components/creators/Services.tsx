'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Pic from '@/components/creators/Pic';
import Way, { Arrow } from '@/components/creators/Way';
import { PICK_SERVICE } from '@/components/creators/motion';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { PublicSite } from '@/lib/creators/site';
import type { Locale } from '@/types';

const LARGE = '(min-width: 1024px)';

/**
 * Six services as one list of large names. One is always open: on wide screens
 * its picture and words stand beside the list, on smaller ones right below the
 * name. Press, touch and keyboard do the same thing, because each name is a button.
 */
export default function Services({ t, concept, photos, base, locale }: { t: CreatorsCopy['services']; concept: string; photos: PublicSite['photos']; base: string; locale: Locale }) {
  const [now, setNow] = useState(0);
  const [was, setWas] = useState(-1);
  const list = useRef<HTMLUListElement>(null);
  const names = useRef<Array<HTMLButtonElement | null>>([]);
  const form = `${base}/creators/request-proposal?from=services&service=`;

  const place = useCallback(() => {
    const [box, name] = [list.current, names.current[now]];
    if (!box || !name) return;
    box.style.setProperty('--at', `${name.offsetTop}px`);
    box.style.setProperty('--tall', `${name.offsetHeight}px`);
  }, [now]);
  useEffect(() => {
    place();
    if (!list.current) return undefined;
    const watch = new ResizeObserver(place);
    watch.observe(list.current);
    return () => watch.disconnect();
  }, [place]);

  // Once the list is on the screen the other photographs come too, so that a choice never shows an empty frame.
  useEffect(() => {
    const box = list.current;
    if (!box || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return undefined;
    const watch = new IntersectionObserver(([one]) => {
      if (!one.isIntersecting) return;
      watch.disconnect();
      box.querySelectorAll('img').forEach((image) => { image.loading = 'eager'; });
    });
    watch.observe(box);
    return () => watch.disconnect();
  }, []);

  const open = useCallback((to: number) => {
    if (to === now) return;
    const name = names.current[to];
    const before = name?.getBoundingClientRect().top ?? 0;
    setWas(now);
    setNow(to);
    // Kept with this visit in the browser history: coming back from the application finds the same service open.
    window.history.replaceState({ ...window.history.state, crService: t.main[to].key }, '', window.location.pathname + window.location.search);
    // On phones the words above close: the chosen name stays under the finger.
    if (!window.matchMedia(LARGE).matches) requestAnimationFrame(() => window.scrollBy({ top: (name?.getBoundingClientRect().top ?? 0) - before, behavior: 'instant' }));
  }, [now, t.main]);

  // Frames of the contact sheet and addresses such as #service-pr choose a service too.
  useEffect(() => {
    const at = (key: string) => t.main.findIndex((one) => one.key === key);
    const ask = (event: Event) => { const to = at((event as CustomEvent<string>).detail); if (to >= 0) { setWas(-1); setNow(to); } };
    const read = () => { const to = at(window.location.hash.replace('#service-', '') || window.history.state?.crService); if (to >= 0) { setWas(-1); setNow(to); } };
    read();
    window.addEventListener(PICK_SERVICE, ask);
    window.addEventListener('hashchange', read);
    return () => {
      window.removeEventListener(PICK_SERVICE, ask);
      window.removeEventListener('hashchange', read);
    };
  }, [t.main]);

  return (
    <section id="services" className="cr-services">
      <h2 className="cr-display">{t.title}</h2>
      <ul ref={list}>
        {t.main.map((one, i) => {
          const photo = photos[one.key];
          return (
            <li key={one.key} data-now={i === now || undefined} data-was={i === was || undefined}>
              <h3 className="cr-display"><button ref={(node) => { names.current[i] = node; }} id={`service-${one.key}`} type="button" aria-expanded={i === now} aria-controls={`about-${one.key}`} onClick={() => open(i)}>{one.name}</button></h3>
              <div id={`about-${one.key}`} role="region" aria-labelledby={`service-${one.key}`} className="cr-service">
                <figure data-way={one.key}><Pic photo={photo} locale={locale} sizes="(min-width: 1024px) 46vw, 100vw" />{photo.kind === 'concept' && <figcaption>{concept}</figcaption>}</figure>
                <div className="cr-service-words">
                  <p>{one.text}</p>
                  {one.note && <p className="cr-service-note">{one.note}</p>}
                  <p className="cr-scope"><strong>{t.includes}</strong> {one.scope.map((part) => <span key={part}>{part}</span>)}</p>
                  <Way href={form + one.key} photo={one.key} className="cr-button cr-black">{t.cta}<Arrow /></Way>
                </div>
              </div>
            </li>
          );
        })}
        <li aria-hidden="true" className="cr-pointer" />
      </ul>
      <p className="cr-unsure"><span>{t.unsure}</span> <Way href={`${form}unsure`} photo={t.main[now].key} className="cr-link">{t.unsureCta}</Way></p>
    </section>
  );
}
