import Link from 'next/link';
import type { Metadata } from 'next';
import SectionWrapper from '@/components/SectionWrapper';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Hero from '@/components/sections/Hero';
import SystemPillars from '@/components/sections/SystemPillars';
import BrandBand from '@/components/sections/BrandBand';
import WorkShowcase from '@/components/sections/WorkShowcase';
import ToolsStrip from '@/components/sections/ToolsStrip';
import TeamSection from '@/components/sections/TeamSection';
import ServicesGrid from '@/components/sections/ServicesGrid';
import CtaSection from '@/components/sections/CtaSection';
import SplitWords from '@/components/ui/SplitWords';
import TileField from '@/components/tiles/TileField';
import ServicesReel from '@/components/tiles/ServicesReel';
import SystemCards from '@/components/tiles/SystemCards';
import WordPanels from '@/components/tiles/WordPanels';
import LiveStatus from '@/components/ui/LiveStatus';
import { getDict } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import { getFormCopy } from '@/lib/siteSettings';
import { fetchSections } from '@/lib/supabase';
import { SERVICE_SLUGS } from '@/lib/serviceSlugs';
import { buildMetadata, getRequestContext, jsonLdString, breadcrumbSchema } from '@/lib/seo';

/** Order and shape of the services on the homepage: [index in services.items, tile shape]. */
const REEL: Array<[number, string]> = [[0, 'type'], [1, 'web'], [2, 'growth'], [3, 'media'], [6, 'creator'], [4, 'flow'], [5, 'phone']];

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getRequestContext();
  const t = getDict(ctx.locale);
  return buildMetadata({
    ctx,
    path: '/',
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
  });
}

export default async function HomePage() {
  const ctx = await getRequestContext();
  const t = await getContent(ctx.locale);
  const copy = await getFormCopy(ctx.locale);
  const base = ctx.base;
  // Admin → Bölümler → “Ana sayfa hareketi”: off brings back the classic homepage.
  const tiles = (await fetchSections()).motion ?? true;
  const service = (index: number) => t.services.items[index]?.name ?? '';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(breadcrumbSchema(ctx.host, [{ name: t.nav.home, path: base }])),
        }}
      />
      <SiteHeader t={t} path="/" />
      {tiles && <TileField />}
      <main id="main">
        <SectionWrapper sectionKey="hero">
          <Hero t={t.hero} base={base} rail={t.systems.items.map((system) => system.name)} tileLabels={tiles ? [0, 1, 2, 4, 5].map(service) : undefined} />
        </SectionWrapper>

        {/* Brand band — the index line as a full-bleed lime strip */}
        <SectionWrapper sectionKey="clients">
          {tiles ? <WordPanels line={t.hero.line} /> : <BrandBand line={t.hero.line} />}
        </SectionWrapper>

        {/* System architecture — canonical order: Brand → Growth → Scale */}
        <SectionWrapper sectionKey="bento">
          {tiles ? (
            <SystemCards
              heading={<SplitWords text={t.systems.heading} />}
              sub={t.systems.sub}
              more={t.services.explore}
              cards={t.systems.items.slice(0, 3).map((system, i) => ({
                name: system.name,
                tagline: system.tagline,
                body: system.body,
                points: system.points,
                href: `${base}/services#${['brand', 'growth', 'scale'][i]}`,
              }))}
            />
          ) : (
            <SystemPillars t={t.systems} base={base} />
          )}
        </SectionWrapper>

        {/* Selected work — typographic index, honest status labels */}
        <SectionWrapper sectionKey="work">
          <WorkShowcase t={t.work} locale={ctx.locale} base={base} tiles={tiles} />
        </SectionWrapper>

        <SectionWrapper sectionKey="services">
          {tiles ? (
            <ServicesReel
              heading={<SplitWords text={t.services.heading} />}
              sub={t.services.sub}
              more={t.services.explore}
              items={REEL.flatMap(([index, shape]) => {
                const item = t.services.items[index];
                return item ? [{ name: item.name, desc: item.desc, result: item.changes, href: `${base}/services/${SERVICE_SLUGS[index]}`, shape }] : [];
              })}
              actions={
                <Link href={`${base}/contact`} className="inline-flex min-h-[50px] items-center rounded-[3px] bg-black px-7 text-[15px] font-bold text-white transition-colors hover:bg-[#2a2d33]">
                  {t.cta.button}
                </Link>
              }
            />
          ) : (
            <ServicesGrid t={t.services} flows={t.servicesPage.flows} ctaLabel={t.cta.button} base={base} />
          )}
        </SectionWrapper>

        {/* Digital Check-Up — full-bleed lime band (secondary lead magnet) */}
        <SectionWrapper sectionKey="checkup_banner">
          <section className={`relative z-[7] overflow-hidden py-16 text-black lg:py-24 ${tiles ? 'bg-yoca-green' : 'bg-yoca-lime'}`}>
            <span
              aria-hidden="true"
              className={`slant absolute -bottom-10 end-[6%] hidden h-[220px] w-[240px] lg:block ${tiles ? 'bg-yoca-lime' : 'bg-black/10'}`}
            />
            <div className="container-y relative grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
              <div>
                <p className="flex items-center gap-2.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-black/70">
                  <span aria-hidden="true" className="slant block h-2.5 w-3 bg-black" />
                  {t.checkup.eyebrow}
                </p>
                <h2 className="mt-5 max-w-[16ch] text-[clamp(32px,4.4vw,60px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                  {t.checkup.introTitle}
                </h2>
                <p className="mt-5 max-w-[50ch] text-[16px] leading-relaxed text-black/75 lg:text-[17px]">
                  {copy.checkupDescription}
                </p>
              </div>
              <div className="grid justify-items-start gap-8 lg:justify-items-end">
                {/* What the Check-Up looks at — no score is promised (the visitor does not see one). */}
                <ul className="grid w-full max-w-sm gap-1.5" aria-label={t.checkup.sectionWord}>
                  {t.checkup.sections.map((section, index) => (
                    <li key={section.key} className="flex items-center gap-3 border-b border-black/15 py-2 text-[15px] font-bold">
                      <span className="text-[12px] font-extrabold tracking-[0.08em] text-black/60">{String(index + 1).padStart(2, '0')}</span>
                      {section.label}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`${base}/checkup`}
                  className="inline-flex min-h-12 items-center gap-2 bg-black px-8 py-4 text-[15px] font-bold text-white transition-colors hover:bg-[#1a1a1a]"
                >
                  {t.hero.secondaryCta}
                  <span aria-hidden="true" className="icon-arrow">→</span>
                </Link>
              </div>
            </div>
          </section>
        </SectionWrapper>

        <SectionWrapper sectionKey="partners">
          <ToolsStrip t={t.partners} />
        </SectionWrapper>

        <SectionWrapper sectionKey="team">
          <TeamSection t={t.team} />
        </SectionWrapper>

        <SectionWrapper sectionKey="cta">
          <CtaSection t={t.cta} base={base} tiles={tiles} />
        </SectionWrapper>
      </main>

      <SectionWrapper sectionKey="clocks">
        <LiveStatus
          locale={ctx.locale}
          heading={t.clocks.heading}
          sub={t.clocks.sub}
          activeLabel={t.clocks.active}
          cityLabels={{
            istanbul: t.clocks.istanbul,
            baku: t.clocks.baku,
            london: t.clocks.london,
            dubai: t.clocks.dubai,
          }}
        />
      </SectionWrapper>

      <SiteFooter t={t} />
    </>
  );
}
