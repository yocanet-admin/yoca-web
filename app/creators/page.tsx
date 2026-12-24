import type { Metadata } from 'next';
import Hero from '@/components/creators/Hero';
import { Academy, Closing, How, Selected, Services } from '@/components/creators/Sections';
import View from '@/components/creators/View';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { getArticles, getSite } from '@/lib/creators/server';
import { buildMetadata, getRequestContext } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getRequestContext();
  const { meta } = CREATORS_COPY[ctx.locale];
  // Not announced yet: kept out of search and of the sitemap until launch.
  return { ...buildMetadata({ ctx, path: '/creators', title: meta.title, description: meta.description }), robots: { index: false, follow: false } };
}

export default async function CreatorsPage() {
  const [{ locale, base }, site, articles] = await Promise.all([getRequestContext(), getSite(), getArticles()]);
  const t = CREATORS_COPY[locale];
  return (
    <>
      <Hero t={t.hero} film={site.opening} words={t.film} concept={t.concept} base={base} locale={locale} />
      {site.pair && <View t={t.view} film={t.film} concept={t.concept} locale={locale} pair={site.pair} />}
      <Selected t={t.selected} film={t.film} concept={t.concept} locale={locale} examples={site.examples} />
      <How t={t.how} film={t.film} concept={t.concept} />
      <Services t={t.services} base={base} />
      <Academy t={t.academy} base={base} articles={articles} locale={locale} />
      <Closing t={t.closing} hero={t.hero} back={t.nav.back} base={base} site={site} />
    </>
  );
}
