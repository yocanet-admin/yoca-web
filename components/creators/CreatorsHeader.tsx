'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { Locale } from '@/types';
import { LOCALES, localizePath } from '@/lib/domains';
import { chooseLocale } from '@/lib/localeChoice';

const LIME = 'flex min-h-12 items-center bg-[#A2FF00] px-3.5 text-[16px] font-bold transition-colors hover:bg-black hover:text-white sm:px-5';

/** Logo, the two ways in (creator, brand) and one menu. Narrow screens open both ways from one button; on a form only the other way is offered. */
export default function CreatorsHeader({ t, base, locale, links }: { t: CreatorsCopy['nav']; base: string; locale: Locale; /** Only sections that are on the page right now. */ links: Array<[string, string]> }) {
  const [open, setOpen] = useState(false);
  const [ways, setWays] = useState(false);
  const starter = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const path = (usePathname() ?? '').replace(/^\/(en|tr|az|ar)(?=\/|$)/, '') || '/creators';
  const home = `${base}/creators`;
  const apply = { name: t.apply, href: `${home}/apply?from=menu` };
  const brand = { name: t.brand, href: `${home}/request-proposal?from=menu` };
  const other = path.endsWith('/creators/apply') ? brand : path.endsWith('/creators/request-proposal') ? apply : null;
  useEffect(() => {
    if (!ways) return undefined;
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setWays(false);
      starter.current?.querySelector('button')?.focus();
    };
    const away = (event: Event) => !starter.current?.contains(event.target as Node) && setWays(false);
    window.addEventListener('keydown', key);
    document.addEventListener('pointerdown', away);
    document.addEventListener('focusin', away);
    return () => {
      window.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('focusin', away);
    };
  }, [ways]);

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
        <Link href={home} aria-label="Yoca Creators" onClick={() => setOpen(false)} className="flex-none">
          <img src="/creators/brand/creators-horizontal-light-ground.svg" alt="Yoca Creators" width={650} height={69} className="hidden h-[26px] w-auto sm:block" />
          <img src="/creators/brand/creators-compact-light-ground.svg" alt="" width={462} height={69} className="h-[22px] w-auto sm:hidden" />
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link href={base} className="hidden px-3 py-3 text-[16px] font-semibold underline-offset-4 hover:underline lg:block">{t.back}</Link>
          {other ? <Link href={other.href} onClick={() => setOpen(false)} className={`${LIME} whitespace-nowrap max-sm:px-2.5 max-sm:text-[15px] max-[389px]:whitespace-normal max-[389px]:text-center max-[389px]:text-[14px] max-[389px]:leading-[1.15]`}>{other.name}</Link> : (
            <>
              <Link href={apply.href} onClick={() => setOpen(false)} className="hidden min-h-12 items-center border-2 border-black px-4 text-[16px] font-bold transition-colors hover:bg-black hover:text-white md:flex">{apply.name}</Link>
              <Link href={brand.href} onClick={() => setOpen(false)} className={`${LIME} max-md:hidden`}>{brand.name}</Link>
              <div ref={starter} className="relative md:hidden">
                <button type="button" aria-expanded={ways} aria-controls="creators-ways" onClick={() => { setWays(!ways); setOpen(false); }} className={LIME}>{t.start}</button>
                {ways && (
                  <ul id="creators-ways" className="absolute end-0 top-[calc(100%+8px)] w-max min-w-[230px] border-2 border-black bg-[#F6F3EC]">
                    {[apply, brand].map((way) => <li key={way.href} className="border-b border-black/25 last:border-0"><Link href={way.href} onClick={() => setWays(false)} className="flex min-h-14 items-center px-4 text-[18px] font-bold hover:bg-[#A2FF00]">{way.name}</Link></li>)}
                  </ul>
                )}
              </div>
            </>
          )}
          <button ref={button} type="button" onClick={() => { setOpen(!open); setWays(false); }} aria-expanded={open} aria-controls="creators-index" aria-label={open ? t.close : t.menu} className="-me-3 grid h-12 w-12 place-items-center hover:bg-[#A2FF00]">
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
