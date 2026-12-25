'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { fmtDate } from '@/lib/cockpit/client';
import { openClip, posterFrom, sendFile, signed, UploadError, frameOf } from '@/lib/creators/upload';
import { linesToText, LOCALES, replaceVideo, textToLines, type Loc, type Point, type SiteFilm } from '@/lib/creators/site';
import type { Locale } from '@/types';

export interface Consent { status: 'pending' | 'approved' | 'withdrawn'; holder: string; scope: string; valid_until: string | null; updated_by?: string; updated_at?: string }
interface Props {
  title: string; hint: string; film: SiteFilm | null; consent?: Consent; readOnly: boolean;
  /** Has name and format on the page. */
  example?: boolean;
  /** Belongs to the comparison: needs a shoot code. */
  pairable?: boolean;
  onChange: (film: SiteFilm) => void;
  onConsent: (film: string, next: Consent) => Promise<string | null>;
  onRemove?: () => void; up?: () => void; down?: () => void;
}
export const NAME: Record<Locale, string> = { tr: 'Türkçe', en: 'İngilizce', az: 'Azerbaycanca', ar: 'Arapça' };
export const CONSENT = { pending: ['İzin bekliyor', 'admin-tag-warn'], approved: ['İzin onaylı', 'admin-tag-good'], withdrawn: ['İzin geri çekildi', 'admin-tag-bad'] } as const;

export default function FilmCard({ title, hint, film, consent, readOnly, example, pairable, onChange, onConsent, onRemove, up, down }: Props) {
  const [url, setUrl] = useState('');
  const [poster, setPoster] = useState('');
  const [state, setState] = useState<{ text: string; bad?: boolean } | null>(null);
  const [share, setShare] = useState<number | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { void signed(film?.src ?? '').then(setUrl); }, [film?.src]);
  useEffect(() => { void signed(film?.poster ?? '').then(setPoster); }, [film?.poster]);
  const latest = useRef(film);
  latest.current = film;
  const set = (change: Partial<SiteFilm>) => latest.current && onChange({ ...latest.current, ...change });

  // The old film stays in the draft until the new one is stored, checked and has its poster.
  const work = async (text: string, job: () => Promise<string>) => {
    setState({ text });
    try {
      setState({ text: await job() });
    } catch (error) {
      setState({ text: error instanceof UploadError ? error.message : 'İşlem tamamlanamadı. Film değişmedi.', bad: true });
    }
    setShare(null);
  };
  const newVideo = (file?: File) => file && work('Video yükleniyor…', async () => {
    const clip = await openClip(file);
    try {
      const src = await sendFile(file, setShare);
      const images = await posterFrom(clip.element);
      onChange({ ...replaceVideo(latest.current, { id: `film-${crypto.randomUUID()}`, src, width: clip.width, height: clip.height }), ...images });
      setOpen(true);
      return 'Video yüklendi. Türünü, metinlerini ve altyazısını kontrol edip görünür yapın.';
    } finally {
      clip.close();
    }
  });
  const newPoster = (file?: File) => file && work('Kapak yükleniyor…', async () => {
    const image = await sendFile(file);
    set({ poster: image, small: '' });
    return 'Kapak değişti.';
  });
  const thisFrame = () => work('Kapak hazırlanıyor…', async () => {
    if (!video.current?.videoWidth) throw new UploadError('Önce videoyu oynatın, istediğiniz karede durdurun.');
    try {
      await frameOf(video.current, 16);
    } catch {
      throw new UploadError('Bu kare tarayıcıda alınamadı. Kapak görselini dosyadan yükleyin.');
    }
    set(await posterFrom(video.current));
    return 'Seçilen kare kapak oldu.';
  });
  const pick = (label: string, accept: string, use: (file?: File) => unknown) => (
    <label className="admin-btn w-fit cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-yoca-lime">{label}<input type="file" accept={accept} className="sr-only" disabled={readOnly || share !== null} onChange={(e) => { use(e.target.files?.[0]); e.target.value = ''; }} /></label>
  );
  const status = <p role="status" className={`text-[14px] font-semibold empty:hidden ${state?.bad ? 'text-red-300' : 'text-yoca-lime'}`}>{state?.text}{share !== null && ` %${Math.round(share * 100)}`}</p>;

  if (!film) return <div className="admin-card grid gap-2"><h3 className="text-[16px] font-bold">{title}</h3><p className="text-[14px] text-muted">{hint}</p>{pick('Video seç', 'video/mp4,video/webm', newVideo)}{status}</div>;

  const real = film.kind === 'real';
  return (
    <details className="admin-details" open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>
        <span className="flex min-w-0 items-center gap-4 py-1.5">
          {poster && <img src={poster} alt="" className="h-16 w-12 flex-none rounded object-cover" />}
          <span className="grid gap-1"><span className="text-[16px]">{title}</span><span className="flex flex-wrap gap-1.5"><span className={`admin-tag ${real ? 'admin-tag-info' : ''}`}>{real ? 'Gerçek çekim' : 'Yapay zekâ konsepti'}</span>{real && <span className={`admin-tag ${CONSENT[consent?.status ?? 'pending'][1]}`}>{CONSENT[consent?.status ?? 'pending'][0]}</span>}<span className={`admin-tag ${film.visible ? 'admin-tag-good' : ''}`}>{film.visible ? 'Görünür' : 'Gizli'}</span></span></span>
        </span>
      </summary>
      <div className="admin-details-body !gap-6">
        {status}
        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <div className="grid content-start gap-2">
            {url && <video ref={video} key={url} src={url} poster={poster || undefined} controls muted playsInline preload="metadata" crossOrigin={url.startsWith('http') ? 'anonymous' : undefined} className="max-h-[420px] w-full rounded bg-[#1c1f25]" />}
            {pick('Videoyu değiştir', 'video/mp4,video/webm', newVideo)}
            <button type="button" className="admin-btn w-fit" disabled={readOnly} onClick={() => void thisFrame()}>Bu kareyi kapak yap</button>
            {pick('Kapak dosyası seç', 'image/webp,image/jpeg,image/png', newPoster)}
            <p className="text-[13px] text-subtle">{hint} MP4 (H.264), en çok 50 MB.</p>
          </div>
          <div className="grid content-start gap-5">
            <fieldset className="grid gap-2"><legend className="admin-label mb-1">Bu film nedir?</legend>
              {(['concept', 'real'] as const).map((kind) => <label key={kind} className="flex min-h-9 items-center gap-3 text-[15px]"><input type="radio" className="admin-check" name={`kind-${film.id}`} checked={film.kind === kind} disabled={readOnly} onChange={() => set({ kind })} />{kind === 'concept' ? 'Yapay zekâ konsepti. Sitede “Konsept film · Yapay zekâ” yazar.' : 'Gerçek çekim. Yayımlamak için onaylı kullanım izni gerekir.'}</label>)}
            </fieldset>
            {real && <ConsentForm key={film.id + (consent?.updated_at ?? '')} film={film.id} consent={consent} readOnly={readOnly} onSave={onConsent} />}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              <label className="flex min-h-9 items-center gap-3"><input type="checkbox" className="admin-check" checked={film.visible} disabled={readOnly} onChange={(e) => set({ visible: e.target.checked })} />Sitede göster</label>
              <label className="flex min-h-9 items-center gap-3"><input type="checkbox" className="admin-check" checked={film.sound} disabled={readOnly} onChange={(e) => set({ sound: e.target.checked })} />Videonun sesi var</label>
            </div>
            {pairable && <label className="admin-label max-w-[360px]">Çekim adı<input className="admin-input" maxLength={80} value={film.shoot} placeholder="ör. cleova-ocak" onChange={(e) => set({ shoot: e.target.value })} /><span className="text-[13px] font-normal text-subtle">Aynı anda çekilen iki açıya aynı adı yazın.</span></label>}
            {poster && <Focus poster={poster} focus={film.focus} onChange={(focus) => set({ focus })} />}
          </div>
        </div>
        <Texts film={film} example={example} onChange={set} />
        {(onRemove || up || down) && <div className="flex flex-wrap gap-2 border-t border-line pt-4">
          {up && <button type="button" className="admin-btn admin-btn-sm" onClick={up}>Öne al</button>}
          {down && <button type="button" className="admin-btn admin-btn-sm" onClick={down}>Arkaya al</button>}
          {onRemove && <button type="button" className="admin-btn admin-btn-sm admin-btn-danger" disabled={readOnly} onClick={onRemove}>Taslaktan çıkar</button>}
        </div>}
      </div>
    </details>
  );
}

export function ConsentForm({ film, consent, readOnly, onSave }: { film: string; consent?: Consent; readOnly: boolean; onSave: Props['onConsent'] }) {
  const [form, setForm] = useState<Consent>(consent ?? { status: 'pending', holder: '', scope: '', valid_until: null });
  const [state, setState] = useState<{ text: string; bad?: boolean } | null>(null);
  const save = async () => {
    const error = await onSave(film, form);
    setState(error ? { text: error, bad: true } : { text: 'İzin kaydedildi.' });
  };
  return (
    <div className="grid gap-3 rounded-lg border border-line p-4">
      <h4 className="text-[15px] font-bold">Kullanım izni</h4>
      <p className="text-[13px] text-subtle">Yalnız panelde görünür, siteye çıkmaz. Yeni dosya yüklenince izin yeniden alınır.</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="admin-label">Durum<select className="admin-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Consent['status'] })}><option value="pending">Bekliyor</option><option value="approved">Onaylandı</option><option value="withdrawn">Geri çekildi</option></select></label>
        <label className="admin-label">İzni veren<input className="admin-input" maxLength={190} value={form.holder} onChange={(e) => setForm({ ...form, holder: e.target.value })} /></label>
        <label className="admin-label">Geçerlilik sonu<input type="date" className="admin-input" value={form.valid_until ?? ''} onChange={(e) => setForm({ ...form, valid_until: e.target.value || null })} /></label>
      </div>
      <label className="admin-label">Kapsam ve belgenin yeri<textarea className="admin-input" rows={2} maxLength={1000} value={form.scope} onChange={(e) => setForm({ ...form, scope: e.target.value })} /></label>
      <div className="flex flex-wrap items-center gap-3"><button type="button" className="admin-btn w-fit" disabled={readOnly} onClick={() => void save()}>İzni kaydet</button><p role="status" className={`text-[14px] ${state?.bad ? 'text-red-300' : 'text-muted'}`}>{state?.text ?? (consent?.updated_at && `${fmtDate(consent.updated_at)} · ${consent.updated_by}`)}</p></div>
    </div>
  );
}

/** Click the picture where the important thing is. */
export function Focus({ poster, focus, onChange }: { poster: string; focus: SiteFilm['focus']; onChange: (focus: SiteFilm['focus']) => void }) {
  const [side, setSide] = useState<'mobile' | 'desktop'>('mobile');
  const [x, y] = focus[side];
  const put = (point: Point) => onChange({ ...focus, [side]: point.map((v) => Math.round(Math.min(100, Math.max(0, v)))) as Point });
  return (
    <div className="grid gap-2">
      <p className="admin-label !mb-0">Odak noktası <span className="font-normal text-subtle">(kırpıldığında kadrajda kalacak yer)</span></p>
      <div className="flex flex-wrap items-start gap-4">
        <button type="button" aria-label="Odak noktasını tıklayarak seçin" className="relative w-fit cursor-crosshair overflow-hidden rounded" onClick={(e) => { const box = e.currentTarget.getBoundingClientRect(); if (e.detail) put([((e.clientX - box.left) / box.width) * 100, ((e.clientY - box.top) / box.height) * 100]); }}>
          <img src={poster} alt="" className="block max-h-56 max-w-[220px]" />
          <span aria-hidden="true" className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-yoca-lime shadow-[0_0_0_2px_#000]" style={{ left: `${x}%`, top: `${y}%` }} />
        </button>
        <div className="grid gap-3">
          <div className="admin-tabs" role="group" aria-label="Ekran">{(['mobile', 'desktop'] as const).map((s) => <button key={s} type="button" className="admin-tab" aria-pressed={side === s} onClick={() => setSide(s)}>{s === 'mobile' ? 'Mobil' : 'Masaüstü'}</button>)}</div>
          {(['Yatay', 'Dikey'] as const).map((name, i) => <label key={name} className="admin-label">{name} %{focus[side][i]}<input type="range" min={0} max={100} value={focus[side][i]} onChange={(e) => put(i ? [x, Number(e.target.value)] : [Number(e.target.value), y])} className="accent-yoca-lime" /></label>)}
        </div>
      </div>
    </div>
  );
}

function Texts({ film, example, onChange }: { film: SiteFilm; example?: boolean; onChange: (change: Partial<SiteFilm>) => void }) {
  const [l, setL] = useState<Locale>('tr');
  const [raw, setRaw] = useState<{ key: string; text: string } | null>(null);
  const [error, setError] = useState('');
  const key = film.id + l;
  const text = raw?.key === key ? raw.text : linesToText(film.captions[l]);
  const field = (name: 'name' | 'format' | 'note' | 'idea' | 'use' | 'alt', label: string, long = false) => {
    const props = { className: 'admin-input', dir: l === 'ar' ? 'rtl' : 'ltr', value: film[name][l], maxLength: { name: 120, format: 60, note: 200, idea: 300, use: 120, alt: 400 }[name], onChange: (e: { target: { value: string } }) => onChange({ [name]: { ...film[name], [l]: e.target.value } as Loc }) };
    return <label className="admin-label">{label}{long ? <textarea rows={2} {...props} /> : <input {...props} />}</label>;
  };
  const captions = (value: string) => {
    setRaw({ key, text: value });
    const result = textToLines(value);
    setError(result.error ?? '');
    if (!result.error) onChange({ captions: { ...film.captions, [l]: result.lines } });
  };
  return (
    <div className="grid gap-4 border-t border-line pt-5">
      <div className="admin-tabs" role="group" aria-label="Dil">{LOCALES.map((one) => <button key={one} type="button" className="admin-tab" aria-pressed={l === one} onClick={() => { setL(one); setError(''); }}>{NAME[one]}{!film.alt[one] || (film.sound && !film.captions[one].length) ? ' ·' : ''}</button>)}</div>
      {example && <div className="grid gap-4 sm:grid-cols-2">{field('format', 'Format (ör. Ürün demosu)')}{field('name', 'Kısa başlık (ör. Mini çanta)')}{field('idea', 'Fikir: ürünü nasıl gösteriyoruz?')}{field('use', 'Önerilen kullanım (ör. Reels ve TikTok)')}{field('note', 'Ek not: proje ve Yoca’nın rolü (ör. Cleova · UGC video serisi)')}</div>}
      {field('alt', 'Alternatif açıklama (görmeyenler için filmde ne olduğu)', true)}
      <label className="admin-label">Altyazı<textarea className="admin-input font-mono !text-[14px]" rows={6} dir={l === 'ar' ? 'rtl' : 'ltr'} spellCheck={false} value={text} placeholder={'00:00.00 > 00:02.50  İlk cümle\n00:02.70 > 00:04.00  İkinci cümle'} aria-invalid={Boolean(error)} onChange={(e) => captions(e.target.value)} />
        <span className={`text-[13px] font-normal ${error ? 'text-red-300' : 'text-subtle'}`}>{error ? `${error} Düzelene kadar son geçerli altyazı saklanır.` : 'Her satıra başlangıç > bitiş ve metin. .srt dosyasının içeriğini de yapıştırabilirsiniz.'}</span></label>
    </div>
  );
}
