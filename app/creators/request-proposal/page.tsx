import type { Metadata } from 'next';
import IntakePage from '@/components/creators/IntakePage';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { buildMetadata, getRequestContext } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getRequestContext();
  const { form } = CREATORS_COPY[ctx.locale];
  return { ...buildMetadata({ ctx, path: '/creators/request-proposal', title: `${form.briefTitle} — Yoca Creators`, description: form.briefText }), robots: { index: false, follow: false } };
}

export default async function Page() {
  const { locale, base } = await getRequestContext();
  return <IntakePage kind="brand" locale={locale} base={base} />;
}
