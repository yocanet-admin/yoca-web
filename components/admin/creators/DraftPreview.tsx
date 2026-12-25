'use client';

import { useEffect, useState } from 'react';
import Hero from '@/components/creators/Hero';
import Ideas from '@/components/creators/Ideas';
import { CreatorCall, How, Services } from '@/components/creators/Sections';
import View from '@/components/creators/View';
import { adminApi } from '@/lib/cockpit/client';
import { CREATORS_COPY } from '@/lib/creators/copy';
import { BUILT_IN, publicSite, readDoc, type PublicSite } from '@/lib/creators/site';
import { creatorsClosed } from '@/lib/creators/environment';
import { signedDoc } from '@/lib/creators/upload';
import type { Locale } from '@/types';
import '@/app/creators/creators.css';

/** The saved draft in the real page components. Only for a signed-in editor: the files are private and this page has no data of its own. */
export default function DraftPreview() {
  const [site, setSite] = useState<PublicSite | null>(null);
  const [locale, setLocale] = useState<Locale>('tr');
  const [error, setError] = useState('');
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('locale');
    const l = (['tr', 'en', 'az', 'ar'] as Locale[]).find((one) => one === wanted) ?? 'tr';
    setLocale(l);
    if (creatorsClosed()) return setSite(publicSite(BUILT_IN));
    void adminApi<{ ok: boolean; error?: string; versions: Array<{ status: string; doc: unknown }> }>('/api/admin/creators/site').then(async (result) => {
      if (!result.ok) return setError(result.error ?? 'Önizleme açılamadı.');
      const doc = readDoc((result.versions.find((v) => v.status === 'draft') ?? result.versions.find((v) => v.status === 'published'))?.doc) ?? BUILT_IN;
      setSite(publicSite(await signedDoc(doc)));
    });
  }, []);
  if (error) return <p role="alert" className="p-6">{error}</p>;
  if (!site) return null;
  const t = CREATORS_COPY[locale];
  return (
    <div className="cr" data-creators="" lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} onClickCapture={(event) => (event.target as Element).closest('a') && event.preventDefault()}>
      <p className="fixed inset-x-0 top-0 z-[100] flex h-[72px] items-center bg-[#F6F3EC] px-5 text-[16px] font-bold text-black">Taslak önizlemesi</p>
      <Hero t={t.hero} films={site.films} words={t.film} concept={t.concept} base="" locale={locale} />
      <Ideas t={t.ideas} use={t.hero.use} films={site.films} concept={t.concept} locale={locale} />
      <Services t={t.services} base="" />
      <How t={t.how} film={t.film} concept={t.concept} />
      {site.pair && <View t={t.view} film={t.film} concept={t.concept} locale={locale} pair={site.pair} />}
      <CreatorCall t={t.creator} apply={t.nav.join} base="" guides />
    </div>
  );
}
