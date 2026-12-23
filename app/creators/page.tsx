import type { Metadata } from 'next';
import Hero from '@/components/creators/Hero';
import { Academy, Closing, How, Selected, Services } from '@/components/creators/Sections';
import View from '@/components/creators/View';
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
      <Hero t={t.hero} concept={t.concept} signature="/creators/brand/creators-signature-dark-ground.svg" />
      <View t={t.view} concept={t.concept} base={base} />
      <Selected t={t.selected} concept={t.concept} />
      <How t={t.how} />
      <Services t={t.services} />
      <Academy t={t.academy} base={base} />
      <Closing t={t.closing} hero={t.hero} base={base} />
    </>
  );
}
