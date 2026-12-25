'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { Locale } from '@/types';
import { LOCALES, localizePath } from '@/lib/domains';
import { chooseLocale } from '@/lib/localeChoice';

/** Logo, the few places there are, the way back to Yoca and one menu with the languages. Over the cover it has no ground of its own. */
export default function CreatorsHeader({ t, base, locale, links }: { t: CreatorsCopy['nav']; base: string; locale: Locale; /** Only what exists right now. */ links: Array<[string, string]> }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const path = (usePathname() ?? '').replace(/^\/(en|tr|az|ar)(?=\/|$)/, '') || '/creators';
  const home = `${base}/creators`;
  const onHome = path === '/creators';
  const [clear, setClear] = useState(true);
  useEffect(() => {
    if (!onHome) return undefined;
    const read = () => setClear(window.scrollY < window.innerHeight * 0.3);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, [onHome]);

  useEffect(() => {
    if (!open) return undefined;
    const back = button.current;
    panel.current?.querySelector<HTMLElement>('a')?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        back?.focus();
      }
      if (event.key !== 'Tab' || !panel.current) return;
      const stops = [back, ...Array.from(panel.current.querySelectorAll<HTMLElement>('a'))].filter(Boolean) as HTMLElement[];
      const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', key);
    };
  }, [open]);

  return (
    <header className="cr-head" data-clear={(onHome && clear && !open) || undefined}>
      <div className="cr-head-bar">
        <Link href={home} aria-label="Yoca Creators" onClick={() => setOpen(false)} className="flex min-h-12 flex-none items-center">
          <img src="/creators/brand/creators-horizontal-dark-ground.svg" alt="Yoca Creators" width={650} height={69} className="h-[19px] w-auto sm:h-[26px]" />
        </Link>
        <nav aria-label="Yoca Creators" className="me-auto hidden ps-8 lg:block xl:ps-14">
          <ul className="flex gap-1">{links.map(([name, href]) => <li key={href}><Link href={href} onClick={() => setOpen(false)}>{name}</Link></li>)}</ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link href={base} className="cr-head-back">{t.back}</Link>
          <button ref={button} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="creators-index" aria-label={open ? t.close : t.menu} className="-me-3 grid h-12 w-12 place-items-center hover:bg-[#A2FF00] hover:text-black">
            <svg viewBox="0 0 26 26" className="h-7 w-7" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d={open ? 'M4 4l18 18M22 4L4 22' : 'M1 8.5h24M1 17.5h24'} /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div ref={panel} id="creators-index" className="cr-index fixed inset-0 flex flex-col justify-between gap-8 overflow-y-auto bg-[#0A0A0A] px-5 pb-7 pt-24 text-white sm:px-8 lg:px-10">
          <ul>
            {[...links, [t.brand, `${home}/request-proposal?from=menu`], [t.apply, `${home}/apply?from=menu`]].map(([name, href]) => (
              <li key={name}><Link href={href} onClick={() => setOpen(false)} className="cr-display block py-1.5 text-[clamp(34px,min(10vw,8.6svh),84px)] decoration-[#A2FF00] decoration-[0.09em] underline-offset-[0.12em] hover:underline">{name}</Link></li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/30 pt-4">
            <Link href={base} className="py-3 text-[17px] font-bold hover:underline">{t.back}</Link>
            <ul aria-label={t.language} className="flex">
              {LOCALES.map((code) => (
                <li key={code}><a href={localizePath(code, path)} hrefLang={code} lang={code} aria-current={code === locale ? 'true' : undefined} onClick={(event) => chooseLocale(event, code, localizePath(code, path))} className={`grid h-12 min-w-12 place-items-center text-[16px] font-bold uppercase ${code === locale ? 'bg-[#A2FF00] text-black' : 'hover:underline'}`}>{code}</a></li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
