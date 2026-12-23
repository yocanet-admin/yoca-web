'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { Locale } from '@/types';
import { LOCALES, localizePath } from '@/lib/domains';
import { chooseLocale } from '@/lib/localeChoice';

/** Logo, application and one menu. Clear over the cover photograph, black once the page moves. */
export default function CreatorsHeader({ t, base, locale }: { t: CreatorsCopy['nav']; base: string; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const path = (usePathname() ?? '').replace(/^\/(en|tr|az|ar)(?=\/|$)/, '') || '/creators';
  const home = `${base}/creators`;
  const links: Array<[string, string]> = [[t.selected, `${home}#selected`], [t.how, `${home}#how`], [t.services, `${home}#services`], [t.academy, `${home}#academy`], [t.contact, `${base}/contact`]];

  useEffect(() => {
    const read = () => setSolid(window.scrollY > 40);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, []);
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
    <header className={`fixed inset-x-0 top-0 z-[100] text-white transition-colors duration-300 ${solid || open || path !== '/creators' ? 'bg-[#141210]' : ''}`}>
      <div className="relative z-10 flex h-[72px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <Link href={home} aria-label="Yoca Creators" onClick={() => setOpen(false)} className="flex-none">
          <img src="/creators/brand/creators-horizontal-dark-ground.svg" alt="Yoca Creators" width={650} height={69} className="hidden h-[26px] w-auto sm:block" />
          <img src="/creators/brand/creators-compact-dark-ground.svg" alt="" width={462} height={69} className="h-6 w-auto sm:hidden" />
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link href={base} className="hidden px-3 py-3 text-[16px] font-semibold hover:text-[#A2FF00] lg:block">{t.back}</Link>
          <Link href={`${home}/apply`} className="hidden px-3 py-3 text-[16px] font-bold text-[#A2FF00] hover:text-white min-[430px]:block">{t.apply}</Link>
          <button ref={button} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="creators-index" aria-label={open ? t.close : t.menu} className="-me-3 grid h-12 w-12 place-items-center hover:text-[#A2FF00]">
            <svg viewBox="0 0 26 26" className="h-7 w-7" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d={open ? 'M4 4l18 18M22 4L4 22' : 'M1 8.5h24M1 17.5h24'} /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div ref={panel} id="creators-index" className="cr-index fixed inset-0 flex flex-col justify-between gap-10 overflow-y-auto bg-[#141210] px-5 pb-7 pt-28 sm:px-8 lg:px-10">
          <ul>
            {[...links.slice(0, 4), [t.apply, `${home}/apply`] as [string, string], links[4]].map(([name, href]) => (
              <li key={href}><Link href={href} onClick={() => setOpen(false)} className="cr-display block py-1.5 text-[clamp(34px,min(9vw,8.6svh),84px)] leading-[1.02] hover:text-[#A2FF00]">{name}</Link></li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-4">
            <Link href={base} className="py-3 text-[17px] font-bold hover:text-[#A2FF00]">{t.back}</Link>
            <ul aria-label={t.language} className="flex">
              {LOCALES.map((code) => (
                <li key={code}><a href={localizePath(code, path)} hrefLang={code} lang={code} aria-current={code === locale ? 'true' : undefined} onClick={(event) => chooseLocale(event, code, localizePath(code, path))} className={`grid h-12 min-w-12 place-items-center text-[16px] font-bold uppercase ${code === locale ? 'text-[#A2FF00]' : 'hover:text-[#A2FF00]'}`}>{code}</a></li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
