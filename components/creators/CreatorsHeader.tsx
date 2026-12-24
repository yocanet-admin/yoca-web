'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { Locale } from '@/types';
import { LOCALES, localizePath } from '@/lib/domains';
import { chooseLocale } from '@/lib/localeChoice';

/** Logo, sections, the way in for creators and one menu. Brands find their button on the first screen; on the creator form the brand form is offered instead. */
export default function CreatorsHeader({ t, base, locale, links, main }: { t: CreatorsCopy['nav']; base: string; locale: Locale; /** Only sections that are on the page right now. */ links: Array<[string, string]>; /** The ones that stand in the bar on wide screens. */ main: Array<[string, string]> }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const path = (usePathname() ?? '').replace(/^\/(en|tr|az|ar)(?=\/|$)/, '') || '/creators';
  const home = `${base}/creators`;
  const apply = { name: t.join, short: t.apply, href: `${home}/apply?from=menu` };
  const brand = { name: t.brand, href: `${home}/request-proposal?from=menu` };
  const way = path.endsWith('/creators/apply') ? { ...brand, short: t.brand } : apply;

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
    <header className="fixed inset-x-0 top-0 z-[100] bg-[#F6F3EC] text-black">
      <div className="relative z-10 flex h-[72px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <Link href={home} aria-label="Yoca Creators" onClick={() => setOpen(false)} className="flex min-h-12 flex-none items-center">
          <img src="/creators/brand/creators-horizontal-light-ground.svg" alt="Yoca Creators" width={650} height={69} className="hidden h-[26px] w-auto sm:block" />
          <img src="/creators/brand/creators-compact-light-ground.svg" alt="" width={462} height={69} className="h-[22px] w-auto sm:hidden" />
        </Link>
        <nav aria-label="Yoca Creators" className="me-auto hidden ps-8 lg:block xl:ps-14">
          <ul className="flex gap-1">{main.map(([name, href]) => <li key={href}><Link href={href} onClick={() => setOpen(false)} className="block px-3 py-3 text-[17px] font-semibold underline-offset-4 hover:underline">{name}</Link></li>)}</ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link href={base} className="hidden px-3 py-3 text-[16px] font-semibold underline-offset-4 hover:underline xl:block">{t.back}</Link>
          <Link href={way.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-2 border-black px-2.5 text-[15px] font-bold leading-[1.15] transition-colors hover:bg-black hover:text-white max-[389px]:text-center max-[389px]:text-[14px] min-[390px]:whitespace-nowrap sm:px-4 sm:text-[16px]"><span className="sm:hidden">{way.short}</span><span className="hidden sm:inline">{way.name}</span></Link>
          <button ref={button} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="creators-index" aria-label={open ? t.close : t.menu} className="-me-3 grid h-12 w-12 place-items-center hover:bg-[#A2FF00]">
            <svg viewBox="0 0 26 26" className="h-7 w-7" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d={open ? 'M4 4l18 18M22 4L4 22' : 'M1 8.5h24M1 17.5h24'} /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div ref={panel} id="creators-index" className="cr-index fixed inset-0 flex flex-col justify-between gap-10 overflow-y-auto bg-[#F6F3EC] px-5 pb-7 pt-28 sm:px-8 lg:px-10">
          <ul>
            {[...links, [apply.name, apply.href], [brand.name, brand.href]].map(([name, href]) => (
              <li key={href}><Link href={href} onClick={() => setOpen(false)} className="cr-display block py-1.5 text-[clamp(30px,min(8.4vw,7.4svh),76px)] leading-[1.02] decoration-[#A2FF00] decoration-[0.12em] underline-offset-[0.12em] hover:underline">{name}</Link></li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/25 pt-4">
            <Link href={base} className="py-3 text-[17px] font-bold hover:underline">{t.back}</Link>
            <ul aria-label={t.language} className="flex">
              {LOCALES.map((code) => (
                <li key={code}><a href={localizePath(code, path)} hrefLang={code} lang={code} aria-current={code === locale ? 'true' : undefined} onClick={(event) => chooseLocale(event, code, localizePath(code, path))} className={`grid h-12 min-w-12 place-items-center text-[16px] font-bold uppercase ${code === locale ? 'bg-[#A2FF00]' : 'hover:underline'}`}>{code}</a></li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
