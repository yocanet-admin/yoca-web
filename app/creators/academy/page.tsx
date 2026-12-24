import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Academy } from '@/components/creators/Sections';
import { listed } from '@/lib/creators/academy';
import { CREATORS_COPY, tabTitle } from '@/lib/creators/copy';
import { getArticles } from '@/lib/creators/server';
import { buildMetadata, getRequestContext } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getRequestContext();
  const { academy } = CREATORS_COPY[ctx.locale];
  return { ...buildMetadata({ ctx, path: '/creators/academy', title: tabTitle(academy.title), description: academy.text }), robots: { index: false, follow: false } };
}

export default async function Page() {
  const [{ locale, base }, articles] = await Promise.all([getRequestContext(), getArticles()]);
  if (!listed(articles, locale).length) notFound();
  return <Academy page t={CREATORS_COPY[locale].academy} base={base} articles={articles} locale={locale} />;
}
