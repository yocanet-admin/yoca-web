/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import Arrival from '@/components/creators/Arrival';
import CreatorsHeader from '@/components/creators/CreatorsHeader';
import ConsentLink from '@/components/ui/ConsentLink';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { getContent } from '@/lib/content';
import { listed } from '@/lib/creators/academy';
import { getArticles, getSite } from '@/lib/creators/server';
import { getRequestContext } from '@/lib/seo';
import './creators.css';

/** Yoca Creators — a site of its own inside the Yoca app: own header, footer, type and ground. */
export default async function CreatorsLayout({ children }: { children: ReactNode }) {
  const [ctx, site, articles] = await Promise.all([getRequestContext(), getSite(), getArticles()]);
  const t = CREATORS_COPY[ctx.locale];
  const cookieWords = (await getContent(ctx.locale)).cookies.settings;
  const home = `${ctx.base}/creators`;
  preload(`/creators/fonts/${ctx.locale === 'ar' ? 'kufi-title-arabic' : 'archivo-narrow-latin'}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  // What does not exist has no link: projects need real, permitted work, the Academy a guide in this language.
  const links: Array<[string, string]> = [
    [t.nav.brands, `${home}/request-proposal?from=menu`],
    [t.nav.creators, `${home}/apply?from=menu`],
    [t.nav.services, `${home}#services`],
    ...(site.works.length ? [[t.nav.projects, `${home}#projects`] as [string, string]] : []),
    ...(listed(articles, ctx.locale).length ? [[t.nav.academy, `${home}/academy`] as [string, string]] : []),
  ];
  const foot = links.map(([name, href]) => [name, href.replace('from=menu', 'from=footer')]);
  return (
    <div className="cr" data-creators="">
      <Arrival />
      <CreatorsHeader t={t.nav} base={ctx.base} locale={ctx.locale} links={links} />
      <main id="main">{children}</main>
      <footer className="border-t border-white/15 bg-[#0A0A0A] px-5 pb-8 pt-16 text-white sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <img src="/creators/brand/creators-stacked-dark-ground.svg" alt="Yoca Creators" width={384} height={142} className="h-28 w-auto" />
            <p className="mt-7 max-w-[30ch] text-[20px] font-bold leading-snug">{t.footer.text}</p>
            <img src="/creators/brand/creators-signature-dark-ground.svg" alt="Powered by Yoca Growth Engine" width={470} height={40} className="mt-6 h-5 w-auto" />
          </div>
          <nav aria-label={t.footer.explore}>
            <h2 className="text-[16px] font-bold text-white/70">{t.footer.explore}</h2>
            <ul className="mt-3">{foot.map(([name, href]) => <li key={href}><Link href={href} className="block py-2 text-[18px] font-bold hover:text-[#A2FF00]">{name}</Link></li>)}</ul>
          </nav>
          <nav aria-label={t.footer.yoca}>
            <h2 className="text-[16px] font-bold text-white/70">{t.footer.yoca}</h2>
            <ul className="mt-3">{([[t.nav.back, ctx.base], [t.nav.contact, `${ctx.base}/contact`], [t.footer.privacy, `${ctx.base}/privacy`]] as Array<[string, string]>).map(([name, href]) => <li key={href}><Link href={href} className="block py-2 text-[18px] font-bold hover:text-[#A2FF00]">{name}</Link></li>)}<li><ConsentLink className="block py-2 text-start text-[18px] font-bold hover:text-[#A2FF00]">{cookieWords}</ConsentLink></li></ul>
          </nav>
        </div>
        <p className="mt-14 border-t border-white/20 pt-5 text-[15px] text-white/70">© {new Date().getFullYear()} Yoca</p>
      </footer>
    </div>
  );
}
