import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Guide from '@/components/creators/Guide';
import { listed } from '@/lib/creators/academy';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { getArticles } from '@/lib/creators/server';
import { buildMetadata, getRequestContext } from '@/lib/seo';

interface Props { params: Promise<{ slug: string }> }
async function find({ params }: Props) {
  const [{ slug }, ctx, articles] = await Promise.all([params, getRequestContext(), getArticles()]);
  const list = listed(articles, ctx.locale);
  return { ctx, list, article: list.find((one) => one.slug === slug) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { ctx, article } = await find(props);
  if (!article) return { robots: { index: false, follow: false } };
  const { title, summary } = article.text[ctx.locale];
  return { ...buildMetadata({ ctx, path: `/creators/academy/${article.slug}`, title: `${title} — Yoca Creators`, description: summary }), robots: { index: false, follow: false } };
}

export default async function Page(props: Props) {
  const { ctx, list, article } = await find(props);
  if (!article) notFound();
  const { academy, hero } = CREATORS_COPY[ctx.locale];
  const others = list.filter((one) => one.slug !== article.slug);
  return (
    <div className="bg-[#F6F3EC] text-black">
      <Guide text={article.text[ctx.locale]} t={academy} back={`${ctx.base}/creators/academy`} />
      <div className="mx-auto grid max-w-[1100px] gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-2">
        <div className="border-t-2 border-black pt-6">
          <h2 className="text-[26px] font-bold tracking-[-0.03em]">{academy.apply}</h2>
          <p className="mt-2 text-[18px]">{academy.applyText}</p>
          <Link href={`${ctx.base}/creators/apply?from=academy`} className="cr-button mt-6 bg-[#A2FF00] hover:bg-black hover:text-white">{hero.creator}</Link>
        </div>
        {others.length > 0 && (
          <ul className="border-t-2 border-black">
            {others.map((one) => <li key={one.slug} className="border-b border-black/25"><Link href={`${ctx.base}/creators/academy/${one.slug}`} className="block py-5 text-[20px] font-bold leading-snug underline-offset-4 hover:underline">{one.text[ctx.locale].title}</Link></li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
