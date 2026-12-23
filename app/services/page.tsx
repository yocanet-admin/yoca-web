import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PageIntro from '@/components/ui/PageIntro';
import SplitWords from '@/components/ui/SplitWords';
import ProcessTimeline from '@/components/ui/ProcessTimeline';
import CtaSection from '@/components/sections/CtaSection';
import ServiceUmbrellas from '@/components/sections/ServiceUmbrellas';
import Reveal from '@/components/ui/Reveal';
import { getDict } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import { fetchSections } from '@/lib/supabase';
import LiveScreen from '@/components/live/LiveScreen';
import ServiceStages from '@/components/live/ServiceStages';
import TileField from '@/components/tiles/TileField';
import { SERVICE_PAGES } from '@/lib/servicePages';
import { buildMetadata, breadcrumbSchema, getRequestContext, jsonLdString } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getRequestContext();
  const t = getDict(ctx.locale);
  return buildMetadata({
    ctx,
    path: '/services',
    title: t.servicesPage.metaTitle,
    description: t.servicesPage.metaDescription,
  });
}

export default async function ServicesPage() {
  const ctx = await getRequestContext();
  const t = await getContent(ctx.locale);
  const base = ctx.base;
  const sp = t.servicesPage;
  // Admin → Bölümler → “Site hareketi”: off brings back the still page.
  const live = (await fetchSections()).motion ?? true;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbSchema(ctx.host, [
              { name: t.nav.home, path: base },
              { name: t.nav.services, path: `${base}/services` },
            ]),
          ),
        }}
      />
      <SiteHeader t={t} path="/services" />
      {live && <TileField />}
      <main id="main">
        {/* ── Intro ─────────────────────────────────────────────── */}
        <PageIntro
          eyebrow={sp.eyebrow}
          title={t.services.heading}
          sub={t.services.sub}
          compact
          aside={live ? <LiveScreen scene="system" bare className="aspect-[88/54] w-full" /> : undefined}
          rail={(live ? [...SERVICE_PAGES].sort((a, b) => a.group - b.group) : SERVICE_PAGES).map((page) => (
            <a
              key={page.slug}
              href={live ? `#${page.slug}` : `${base}/services/${page.slug}`}
              className="-my-1.5 flex items-center gap-2 py-1.5 text-[13px] font-bold text-muted transition-colors hover:text-yoca-lime"
            >
              <span aria-hidden="true" className="slant block h-2 w-2.5 bg-yoca-green" />
              {t.services.items[page.item]?.name}
            </a>
          ))}
        />

        {/* ── Three umbrellas with problem/deliverables/stack tabs ─ */}
        {live ? (
          <ServiceStages t={sp} items={t.services.items} more={t.services.explore} base={base} locale={ctx.locale} />
        ) : (
          <section className="relative z-[7] bg-surface py-16">
            <div className="container-y">
              <ServiceUmbrellas t={sp} serviceNames={t.services.items.map((item) => item.name)} base={base} />
            </div>
          </section>
        )}

        {/* ── Process — soft-white break, one horizontal sequence ── */}
        <section className="section-light relative z-[7] py-20 lg:py-32">
          <div className="container-y">
            <Reveal>
              <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
                <h2 className="max-w-[16ch] text-[clamp(32px,4.2vw,56px)] font-extrabold leading-[1.04] tracking-[-0.03em]">
                  <SplitWords text={sp.processTitle} />
                </h2>
                <p className="light-muted max-w-[46ch] text-[16px] leading-relaxed lg:justify-self-end">{sp.processSub}</p>
              </div>
            </Reveal>
            <ProcessTimeline steps={sp.process} />
            <Reveal delay={0.2}>
              <div className="mt-16 flex flex-wrap gap-4">
                <Link href={`${base}/contact`} className="btn-primary">
                  {t.hero.primaryCta}
                </Link>
                <Link
                  href={`${base}/checkup`}
                  className="inline-flex min-h-12 items-center gap-2 border border-[rgba(5,5,5,0.3)] px-7 py-3 text-[15px] font-bold text-[#050505] transition-colors hover:border-[#050505]"
                >
                  {t.hero.secondaryCta}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <CtaSection t={t.cta} base={base} tiles={live} />
      </main>
      <SiteFooter t={t} />
    </>
  );
}
