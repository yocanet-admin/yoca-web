'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { CONSENT, ConsentForm, Focus, NAME, type Consent } from '@/components/admin/creators/FilmCard';
import { BUILT_IN_PHOTOS, PHOTO_TEXT, sourcesOf, type Photo, type PhotoSlot } from '@/lib/creators/photos';
import { LOCALES } from '@/lib/creators/site';
import { sendPhoto, signed, UploadError } from '@/lib/creators/upload';
import type { Locale } from '@/types';

interface Props { slot: PhotoSlot; photo: Photo; consent?: Consent; readOnly: boolean; onChange: (photo: Photo) => void; onConsent: (id: string, next: Consent) => Promise<string | null> }

/** One photograph of the site: file, origin, permission, the point that must stay in the crop and the words for people who do not see it. */
export default function PhotoCard({ slot, photo, consent, readOnly, onChange, onConsent }: Props) {
  const [name, hint] = PHOTO_TEXT[slot];
  const [url, setUrl] = useState('');
  const [share, setShare] = useState<number | null>(null);
  const [state, setState] = useState<{ text: string; bad?: boolean } | null>(null);
  const [l, setL] = useState<Locale>('tr');
  const [open, setOpen] = useState(false);
  const latest = useRef(photo);
  latest.current = photo;
  useEffect(() => { void signed(photo.small || sourcesOf(photo).src).then(setUrl); }, [photo]);
  const set = (change: Partial<Photo>) => onChange({ ...latest.current, ...change });
  const pick = async (file?: File) => {
    if (!file) return;
    setState({ text: 'Fotoğraf yükleniyor…' });
    try {
      const stored = await sendPhoto(file, setShare);
      // A new picture is a new record: neither its origin, its words nor a permission come from the old one.
      onChange({ ...stored, id: `photo-${crypto.randomUUID()}`, kind: 'real', alt: { tr: '', en: '', az: '', ar: '' }, focus: { mobile: [50, 40], desktop: [50, 40] }, origin: '' });
      setOpen(true);
      setState({ text: 'Fotoğraf yüklendi. Kaynağını, kullanım iznini, odağını ve açıklamasını tamamlayın.' });
    } catch (error) {
      setState({ text: error instanceof UploadError ? error.message : 'Yüklenemedi. Fotoğraf değişmedi.', bad: true });
    }
    setShare(null);
  };
  const real = photo.kind === 'real';
  const own = photo.id === BUILT_IN_PHOTOS[slot].id;
  return (
    <details className="admin-details" open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>
        <span className="flex min-w-0 items-center gap-4 py-1.5">
          {url && <img src={url} alt="" className="h-16 w-20 flex-none rounded object-cover" style={{ objectPosition: `${photo.focus.desktop[0]}% ${photo.focus.desktop[1]}%` }} />}
          <span className="grid gap-1"><span className="text-[16px]">{name}</span><span className="flex flex-wrap gap-1.5"><span className={`admin-tag ${real ? 'admin-tag-info' : ''}`}>{real ? 'Gerçek çekim' : 'Yapay zekâ görseli'}</span>{real && <span className={`admin-tag ${CONSENT[consent?.status ?? 'pending'][1]}`}>{CONSENT[consent?.status ?? 'pending'][0]}</span>}{own && <span className="admin-tag">Siteyle gelen</span>}</span></span>
        </span>
      </summary>
      <div className="admin-details-body !gap-6">
        <p role="status" className={`text-[14px] font-semibold empty:hidden ${state?.bad ? 'text-red-300' : 'text-yoca-lime'}`}>{state?.text}{share !== null && ` %${Math.round(share * 100)}`}</p>
        <div className="flex flex-wrap items-center gap-3">
          <label className="admin-btn w-fit cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-yoca-lime">Fotoğrafı değiştir<input type="file" accept="image/webp,image/jpeg,image/png" className="sr-only" disabled={readOnly || share !== null} onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = ''; }} /></label>
          {!own && <button type="button" className="admin-btn" disabled={readOnly} onClick={() => { onChange(BUILT_IN_PHOTOS[slot]); setState({ text: 'Siteyle gelen fotoğraf taslağa alındı.' }); }}>Siteyle gelen fotoğrafa dön</button>}
          <p className="text-[13px] text-subtle">{hint} WebP, JPG ya da PNG, uzun kenar en az 900 piksel.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="grid content-start gap-5">
            <fieldset className="grid gap-2"><legend className="admin-label mb-1">Bu fotoğraf nedir?</legend>
              {(['concept', 'real'] as const).map((kind) => <label key={kind} className="flex min-h-9 items-center gap-3 text-[15px]"><input type="radio" className="admin-check" name={`photo-${slot}`} checked={photo.kind === kind} disabled={readOnly} onChange={() => set({ kind })} />{kind === 'concept' ? 'Yapay zekâ ile üretildi. Sitede “Konsept görsel · Yapay zekâ” yazar.' : 'Gerçek çekim. Yayımlamak için onaylı kullanım izni gerekir.'}</label>)}
            </fieldset>
            <label className="admin-label">Kaynak<textarea className="admin-input" rows={2} maxLength={300} value={photo.origin} placeholder="ör. Yoca çekimi, Ocak 2027, fotoğraf: ad soyad" onChange={(e) => set({ origin: e.target.value })} /><span className="text-[13px] font-normal text-subtle">Yalnız panelde görünür. Boşsa yayımlanmaz.</span></label>
            {real && <ConsentForm key={photo.id + (consent?.updated_at ?? '')} film={photo.id} consent={consent} readOnly={readOnly} onSave={onConsent} />}
          </div>
          <div className="grid content-start gap-5">
            {url && <Focus poster={url} focus={photo.focus} onChange={(focus) => set({ focus })} />}
            <div className="grid gap-3">
              <div className="admin-tabs" role="group" aria-label="Dil">{LOCALES.map((one) => <button key={one} type="button" className="admin-tab" aria-pressed={l === one} onClick={() => setL(one)}>{NAME[one]}{photo.alt[one] ? '' : ' ·'}</button>)}</div>
              <label className="admin-label">Alternatif açıklama (görmeyenler için fotoğrafta ne olduğu)<textarea className="admin-input" rows={3} maxLength={400} dir={l === 'ar' ? 'rtl' : 'ltr'} value={photo.alt[l]} onChange={(e) => set({ alt: { ...photo.alt, [l]: e.target.value } })} /></label>
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}
