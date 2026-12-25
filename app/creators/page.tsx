import type { Metadata } from 'next';
import Opening from '@/components/creators/Opening';
import Services from '@/components/creators/Services';
import { Closing, CreatorCall, Works } from '@/components/creators/Sections';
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
  const [{ locale, base }, { photos, works }, articles] = await Promise.all([getRequestContext(), getSite(), getArticles()]);
  const t = CREATORS_COPY[locale];
  return (
    <>
      <Opening t={t.hero} nav={t.nav} sheet={t.sheet} concept={t.concept} photos={photos} base={base} locale={locale} />
      <Services t={t.services} concept={t.concept} photos={photos} base={base} locale={locale} />
      <Works t={t.works} works={works} locale={locale} />
      <CreatorCall t={t.creator} apply={t.nav.apply} concept={t.concept} photo={photos.creator} base={base} guides={listed(articles, locale).length > 0} locale={locale} />
      <Closing t={t.closing} nav={t.nav} base={base} />
    </>
  );
}
