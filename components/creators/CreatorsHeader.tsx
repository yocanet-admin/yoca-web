'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { Locale } from '@/types';
import { LOCALES, localizePath } from '@/lib/domains';
import { chooseLocale } from '@/lib/localeChoice';
import { setStill, useStill } from '@/components/creators/motion';

/** Creators has its own way around: a floating black bar, and a full-screen index behind the menu button. */
export default function CreatorsHeader({ t, base, locale }: { t: CreatorsCopy['nav']; base: string; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const still = useStill();
  const links: Array<[string, string]> = [[t.creators, '#creators'], [t.brands, '#brands'], [t.services, '#services'], [t.stories, '#ugc'], [t.academy, '#academy']];
  useEffect(() => {
    if (!open) return undefined;
    const key = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', key);
    };
  }, [open]);
  const languages = (
    <ul aria-label={t.language} className="flex gap-1">
      {LOCALES.map((code) => (
        <li key={code}>
          <a href={localizePath(code, '/creators')} hrefLang={code} lang={code} aria-current={code === locale ? 'true' : undefined} onClick={(event) => chooseLocale(event, code, localizePath(code, '/creators'))} className={`grid h-11 min-w-10 place-items-center px-1.5 text-[14px] font-bold uppercase ${code === locale ? 'text-[#A2FF00]' : 'text-white/70 hover:text-white'}`}>
            {code}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <header className="fixed inset-x-3 top-3 z-[100] text-white sm:inset-x-5 sm:top-5">
      <div className="relative z-10 flex h-16 items-center justify-between gap-4 bg-[#0A0A0A] ps-4 pe-2 sm:ps-6">
        <a href="#top" aria-label="Yoca Creators" className="flex-none">
          <img src="/creators/brand/creators-horizontal-dark-ground.svg" alt="Yoca Creators" width={650} height={69} className="hidden h-7 w-auto sm:block" />
          <img src="/creators/brand/creators-compact-dark-ground.svg" alt="" width={462} height={69} className="h-6 w-auto sm:hidden" />
        </a>
        <nav aria-label="Creators" className="hidden xl:block">
          <ul className="flex">
            {links.map(([name, href]) => (
              <li key={href}><a href={href} className="cr-link block px-4 py-3 text-[15px] font-bold">{name}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <button type="button" onClick={() => setStill(!still)} aria-pressed={still} aria-label={still ? t.play : t.pause} title={still ? t.play : t.pause} className="grid h-11 w-11 place-items-center text-white/80 hover:text-[#A2FF00]">
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">{still ? <path d="M5 3l12 7-12 7z" /> : <path d="M4 3h4v14H4zM12 3h4v14h-4z" />}</svg>
          </button>
          <div className="hidden lg:block">{languages}</div>
          <a href={base} className="hidden px-3 py-3 text-[15px] font-bold text-white/80 hover:text-white lg:block">{t.back}</a>
          <a href={`${base}/contact`} className="hidden h-12 items-center bg-[#A2FF00] px-5 text-[15px] font-extrabold text-black transition-colors hover:bg-white sm:flex">{t.contact}</a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="creators-index" aria-label={open ? t.close : t.menu} className="grid h-12 w-12 place-items-center bg-white text-black xl:hidden">
            <svg viewBox="0 0 22 22" className="h-5 w-5" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d={open ? 'M3 3l16 16M19 3L3 19' : 'M1 6h20M1 16h20'} /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="creators-index" className="cr-index fixed inset-0 flex flex-col justify-between overflow-y-auto bg-[#A2FF00] px-5 pb-6 pt-28 text-black sm:px-10">
          <ul>
            {links.map(([name, href]) => (
              <li key={href}><a href={href} onClick={() => setOpen(false)} className="cr-display block py-1 text-[clamp(38px,11vw,88px)] leading-[1] hover:text-white">{name}</a></li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-black p-3 text-white">
            {languages}
            <a href={base} className="px-3 py-3 text-[16px] font-bold">{t.back}</a>
            <a href={`${base}/contact`} className="bg-[#A2FF00] px-5 py-3 text-[16px] font-extrabold text-black">{t.contact}</a>
          </div>
        </div>
      )}
    </header>
  );
}
