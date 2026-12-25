import type { Metadata } from 'next';
import { Works } from '@/components/creators/Sections';
import Home from '@/components/creators/stage/Home';
import './stage.css';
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
      <Home t={t} photos={photos} base={base} locale={locale} guides={listed(articles, locale).length > 0} />
      <Works t={t.works} works={works} locale={locale} />
    </>
  );
}
