import type { Metadata } from 'next';
import Hero from '@/components/creators/Hero';
import { Academy, Finale, Impact, Matching, Services, Stories, Wall, Worlds } from '@/components/creators/Sections';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { buildMetadata, getRequestContext } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getRequestContext();
  const { meta } = CREATORS_COPY[ctx.locale];
  // Not announced yet: kept out of search and of the sitemap until launch.
  return { ...buildMetadata({ ctx, path: '/creators', title: meta.title, description: meta.description }), robots: { index: false, follow: false } };
}

export default async function CreatorsPage() {
  const { locale, base } = await getRequestContext();
  const t = CREATORS_COPY[locale];
  return (
    <>
      <Hero t={t.hero} />
      <Worlds t={t.worlds} base={base} />
      <Wall t={t.wall} />
      <Services t={t.services} />
      <Stories t={t.stories} />
      <Impact t={t.impact} />
      <Matching t={t.matching} />
      <Academy t={t.academy} base={base} />
      <Finale t={t.finale} base={base} />
    </>
  );
}
