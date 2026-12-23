import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PageIntro from '@/components/ui/PageIntro';
import FlowDiagram from '@/components/ui/FlowDiagram';
import PageVisual from '@/components/ui/PageVisual';
import CtaSection from '@/components/sections/CtaSection';
import Reveal from '@/components/ui/Reveal';
import { getDict } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import { fetchSections } from '@/lib/supabase';
import TileField from '@/components/tiles/TileField';
import LiveScreen from '@/components/live/LiveScreen';
import GameScreen from '@/components/live/GameScreen';
import FlowStage from '@/components/live/FlowStage';
import DealCards from '@/components/live/DealCards';
import ToolLogos from '@/components/ui/ToolLogos';
import { buildMetadata, breadcrumbSchema, getRequestContext, jsonLdString } from '@/lib/seo';
import { SERVICE_PAGES } from '@/lib/servicePages';

/**
 * Yoca — service detail pages (all four locales).
 * Slugs are locale-independent; content comes from the i18n dictionary:
 * the service item (desc, deliverables, "what it changes") plus its umbrella
 * group (problem, tech stack, system name).
 */

const SERVICES = SERVICE_PAGES;

interface PageProps {
  params: Promise<{ slug: string }>;
}

function resolve(slug: string) {
  return SERVICES.find((entry) => entry.slug === slug) ?? null;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const ctx = await getRequestContext();
  const t = getDict(ctx.locale);
  const entry = resolve(params.slug);
  if (!entry) {
    return buildMetadata({
      ctx,
      path: '/services',
      title: t.servicesPage.metaTitle,
      description: t.servicesPage.metaDescription,
    });
  }
  const service = t.services.items[entry.item];
  return buildMetadata({
    ctx,
    path: `/services/${params.slug}`,
    title: `${service.name} — ${t.nav.services} | Yoca`,
    description: service.desc,
    ogImagePath: `/visuals/og/${params.slug}.jpg`,
  });
}

export default async function ServiceDetailPage(props: PageProps) {
  const params = await props.params;
  const ctx = await getRequestContext();
  const t = await getContent(ctx.locale);
  const base = ctx.base;
  // Admin → Bölümler → “Site hareketi”: off brings back the still picture.
  const live = (await fetchSections()).motion ?? true;
  const entry = resolve(params.slug);
  if (!entry) notFound();

  const service = t.services.items[entry.item];
  const group = t.servicesPage.groups[entry.group];
  const next = SERVICES[(SERVICES.indexOf(entry) + 1) % SERVICES.length];
  const nextService = t.services.items[next.item];
  const related = SERVICES.filter(
    (item) => item.group === entry.group && item.slug !== entry.slug,
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbSchema(ctx.host, [
              { name: t.nav.home, path: base },
              { name: t.nav.services, path: `${base}/services` },
              { name: service.name, path: `${base}/services/${entry.slug}` },
            ]),
          ),
        }}
      />
      <SiteHeader t={t} path={`/services/${entry.slug}`} />
      {live && <TileField />}
      <main id="main">
        <PageIntro
          crumbs={[
            { label: t.nav.home, href: base },
            { label: t.nav.services, href: `${base}/services` },
            { label: service.name },
          ]}
          eyebrow={`${String(entry.group + 1).padStart(2, '0')} · ${group.system}`}
          title={service.name}
          sub={service.desc}
          titleMax="max-w-[20ch]"
          compact
        />

        {live ? (
          <section className="relative z-[7] bg-surface-deep pb-12 lg:pb-20">
            <div className="container-y">
              <GameScreen scene={entry.scene} locale={ctx.locale} photo={`/visuals/services/${entry.slug}.webp`} priority dark className="aspect-[4/3] w-full border border-line lg:aspect-[21/9]" />
            </div>
          </section>
        ) : (
          <PageVisual src={`/visuals/services/${entry.slug}.webp`} priority />
        )}

        {/* Problem → What changes: two grounds, one turn */}
        {live ? (
          <section className="relative z-[7] grid text-black lg:grid-cols-2">
            <div className="bg-[#F4F4F1] px-6 py-16 lg:py-28 lg:pe-[5vw] lg:ps-[max(24px,calc((100vw-1152px)/2+24px))]">
              <h2 className="text-[15px] font-extrabold">{t.servicesPage.tabs.problem}</h2>
              <Reveal>
                <p className="mt-5 max-w-[30ch] text-[clamp(24px,2.5vw,38px)] font-extrabold leading-[1.22] tracking-[-0.025em]">{service.problem ?? group.problem}</p>
              </Reveal>
            </div>
            <div className="bg-yoca-lime px-6 py-16 lg:py-28 lg:pe-[max(24px,calc((100vw-1152px)/2+24px))] lg:ps-[5vw]">
              <h2 className="text-[15px] font-extrabold">{t.servicesPage.tabs.changes}</h2>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-[24ch] text-[clamp(28px,3.2vw,50px)] font-extrabold leading-[1.1] tracking-[-0.035em]">{service.changes}</p>
              </Reveal>
            </div>
          </section>
        ) : (
          <section className="section-light relative z-[7] py-16 lg:py-28">
            <div className="container-y grid gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal>
                <div>
                  <p className="flex items-center gap-2.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[rgba(5,5,5,0.55)]">
                    <span aria-hidden="true" className="slant block h-2.5 w-3 bg-[#050505]" />
                    {t.servicesPage.tabs.problem}
                  </p>
                  <p className="mt-6 max-w-[40ch] text-[clamp(22px,2.4vw,32px)] font-bold leading-[1.35] tracking-[-0.02em]">
                    {service.problem ?? group.problem}
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="lg:border-s lg:border-[rgba(5,5,5,0.16)] lg:ps-16">
                  <p className="flex items-center gap-2.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#267800]">
                    <span aria-hidden="true" className="slant block h-2.5 w-3 bg-yoca-green" />
                    {t.servicesPage.tabs.changes}
                  </p>
                  <p className="mt-6 max-w-[40ch] text-[clamp(22px,2.4vw,32px)] font-bold leading-[1.35] tracking-[-0.02em]">
                    {service.changes}
                  </p>
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* How this becomes real — one localized flow, animates once */}
        {live && t.servicesPage.flows?.[entry.item] && (
          <FlowStage title={t.servicesPage.flowTitle} steps={t.servicesPage.flows[entry.item]} icons={entry.icons} />
        )}
        {!live && t.servicesPage.flows?.[entry.item] && (
          <section className="relative z-[7] border-t border-line bg-surface py-16 lg:py-24">
            <div className="container-y">
              <h2 className="max-w-[16ch] text-[clamp(26px,3vw,40px)] font-extrabold leading-[1.08] tracking-[-0.02em]">
                {t.servicesPage.flowTitle}
              </h2>
              <div className="mt-10 lg:mt-14">
                <FlowDiagram steps={t.servicesPage.flows[entry.item]} />
              </div>
            </div>
          </section>
        )}

        {/* Deliverables + stack */}
        {live ? (
          <section className="relative z-[7] overflow-x-clip bg-[#F4F4F1] py-20 text-black lg:py-32">
            <div className="container-y">
              <h2 className="text-[clamp(36px,4.6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.04em]">{t.servicesPage.tabs.deliverables}</h2>
              <DealCards items={service.points} rtl={ctx.locale === 'ar'} />
              <div className="mt-20 grid gap-14 border-t-2 border-black pt-10 lg:mt-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
                <div>
                  <h2 className="text-[clamp(24px,2.4vw,36px)] font-extrabold tracking-[-0.03em]">{t.servicesPage.tabs.stack}</h2>
                  <div className="mt-7">
                    <ToolLogos stack={service.stack ?? group.stack} />
                  </div>
                  <p className="mt-7 text-[15px] font-medium text-black/70">{t.servicesPage.stackNote}</p>
                </div>
                {related.length > 0 && (
                  <div>
                    <h2 className="text-[clamp(24px,2.4vw,36px)] font-extrabold tracking-[-0.03em]">{group.title}</h2>
                    <ul className="mt-5">
                      {related.map((item) => (
                        <li key={item.slug} className="border-b border-black/20">
                          <Link href={`${base}/services/${item.slug}`} className="group flex min-h-14 items-center justify-between gap-4 py-3 text-[18px] font-extrabold tracking-[-0.02em] transition-colors hover:text-[#267800]">
                            {t.services.items[item.item].name} <span aria-hidden="true" className="icon-arrow">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : (
          <section className="relative z-[7] bg-surface-deep py-16 lg:py-28">
            <div className="container-y grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
              <Reveal>
                <div>
                  <h2 className="text-[clamp(26px,3vw,40px)] font-extrabold leading-[1.08] tracking-[-0.02em]">
                    {t.servicesPage.tabs.deliverables}
                  </h2>
                  <ol className="mt-8 border-t border-line">
                    {service.points.map((point, index) => (
                      <li key={point} className="group relative grid grid-cols-[48px_minmax(0,1fr)] items-baseline gap-4 border-b border-line py-5 ps-5">
                        <span aria-hidden="true" className="absolute inset-y-0 start-0 w-px bg-line transition-all duration-300 group-hover:w-[3px] group-hover:bg-yoca-lime" />
                        <span className="text-[13px] font-extrabold tracking-[0.1em] text-yoca-lime">{String(index + 1).padStart(2, '0')}</span>
                        <span className="text-[clamp(17px,1.6vw,22px)] font-bold tracking-[-0.01em] text-soft">{point}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div>
                  <h2 className="text-[clamp(26px,3vw,40px)] font-extrabold leading-[1.08] tracking-[-0.02em]">
                    {t.servicesPage.tabs.stack}
                  </h2>
                  <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold text-muted">
                    {(service.stack ?? group.stack).map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </p>
                  <p className="mt-4 text-[13px] text-subtle">{t.servicesPage.stackNote}</p>

                  {related.length > 0 && (
                    <div className="mt-10 border-t border-line pt-6">
                      <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-subtle">
                        {group.title}
                      </h3>
                      <ul className="mt-3 grid gap-2">
                        {related.map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={`${base}/services/${item.slug}`}
                              className="group inline-flex items-center gap-2 text-[15px] font-bold text-muted transition-colors hover:text-yoca-lime"
                            >
                              <span aria-hidden="true" className="icon-arrow">→</span> {t.services.items[item.item].name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* The next service, already playing */}
        {live && next && nextService && (
          <section className="relative z-[7] bg-yoca-green text-black">
            <Link href={`${base}/services/${next.slug}`} className="group container-y grid items-center gap-8 py-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:py-20">
              <span>
                <span className="block text-[clamp(34px,4.6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
                  {nextService.name} <span aria-hidden="true" className="icon-arrow">→</span>
                </span>
                <span className="mt-4 block max-w-[48ch] text-[17px] font-medium leading-relaxed text-black/75">{nextService.desc}</span>
              </span>
              <LiveScreen scene={next.scene} className="aspect-[3/2] w-full" />
            </Link>
          </section>
        )}

        <CtaSection t={t.cta} base={base} tiles={live} />
      </main>
      <SiteFooter t={t} />
    </>
  );
}
