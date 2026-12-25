import type { Metadata } from 'next';
import Hero from '@/components/creators/Hero';
import Ideas from '@/components/creators/Ideas';
import { CreatorCall, How, Services } from '@/components/creators/Sections';
import View from '@/components/creators/View';
import { listed } from '@/lib/creators/academy';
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
      <Hero t={t.hero} films={site.films} words={t.film} concept={t.concept} base={base} locale={locale} />
      <Ideas t={t.ideas} use={t.hero.use} films={site.films} concept={t.concept} locale={locale} />
      <Services t={t.services} base={base} />
      <How t={t.how} film={t.film} concept={t.concept} />
      {site.pair && <View t={t.view} film={t.film} concept={t.concept} locale={locale} pair={site.pair} />}
      <CreatorCall t={t.creator} apply={t.nav.join} base={base} guides={listed(articles, locale).length > 0} />
    </>
  );
}
