'use client';

import { useEffect, useState } from 'react';
import Opening from '@/components/creators/Opening';
import { Closing, CreatorCall, Works } from '@/components/creators/Sections';
import Services from '@/components/creators/Services';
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
    <div className="cr" data-creators="" lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} onClickCapture={(event) => (event.target as Element).closest('a:not([href^="#"])') && event.preventDefault()}>
      <p className="cr-head flex h-[44px] items-center px-5 text-[15px] font-bold">Taslak önizlemesi</p>
      <Opening t={t.hero} nav={t.nav} sheet={t.sheet} concept={t.concept} photos={site.photos} base="" locale={locale} />
      <Services t={t.services} concept={t.concept} photos={site.photos} base="" locale={locale} />
      <Works t={t.works} works={site.works} locale={locale} />
      <CreatorCall t={t.creator} apply={t.nav.apply} concept={t.concept} photo={site.photos.creator} base="" guides locale={locale} />
      <Closing t={t.closing} nav={t.nav} base="" />
    </div>
  );
}
