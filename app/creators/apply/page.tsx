import type { Metadata } from 'next';
import IntakePage from '@/components/creators/IntakePage';
import { CREATORS_COPY, tabTitle } from '@/lib/creators/copy';
import { buildMetadata, getRequestContext } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getRequestContext();
  const { form, nav } = CREATORS_COPY[ctx.locale];
  return { ...buildMetadata({ ctx, path: '/creators/apply', title: tabTitle(nav.apply), description: form.creator.text }), robots: { index: false, follow: false } };
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [{ locale, base }, query] = await Promise.all([getRequestContext(), searchParams]);
  return <IntakePage kind="creator" locale={locale} base={base} query={query} />;
}
