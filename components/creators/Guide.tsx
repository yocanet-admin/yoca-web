import Link from 'next/link';
import type { Text } from '@/lib/creators/academy';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { Markdown, readingMinutes } from '@/lib/markdown';

/** One Academy guide; the panel shows its drafts through the same component. */
export default function Guide({ text, t, back }: { text: Pick<Text, 'title' | 'summary' | 'body'>; t: CreatorsCopy['academy']; back: string }) {
  return (
    <article className="mx-auto max-w-[1100px] px-5 pb-16 pt-32 sm:px-8 lg:pt-40">
      <Link href={back} className="inline-flex min-h-12 items-center text-[17px] font-bold underline underline-offset-4">{t.back}</Link>
      <h1 className="cr-display mt-4 text-[clamp(40px,5.6vw,92px)] leading-[0.98]">{text.title}</h1>
      <p className="mt-6 max-w-[44ch] text-[22px] font-medium leading-snug">{text.summary}</p>
      <p className="mt-3 text-[16px] text-black/70">{readingMinutes(text.body)} {t.minutes}</p>
      <Markdown md={text.body} className="cr-prose mt-12 max-w-[68ch]" />
    </article>
  );
}
