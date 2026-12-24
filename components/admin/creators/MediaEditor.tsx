'use client';

import { useCallback, useEffect, useState } from 'react';
import { ReadOnly } from '@/components/admin/creators/Overview';
import FilmCard, { type Consent } from '@/components/admin/creators/FilmCard';
import { adminApi, adminPost, fmtDate } from '@/lib/cockpit/client';
import { creatorsClosed } from '@/lib/creators/environment';
import { sendFile, signed, UploadError } from '@/lib/creators/upload';
import { allFilms, BUILT_IN, MAX_EXAMPLES, problems, readDoc, samePair, setSlot, type SiteDoc, type SiteFilm, type Slot } from '@/lib/creators/site';

interface Version { id: number; status: 'draft' | 'published' | 'archived'; doc: unknown; note: string; created_by: string; updated_at: string; published_by: string | null; published_at: string | null }
type Reply = { ok: boolean; error?: string; code?: string; updated_at?: string };
const SLOT_TEXT: Record<Slot, [string, string]> = {
  opening: ['Öne çıkan film (isteğe bağlı)', 'İlk ekranda örneklerden önce gelir. İlk gerçek çekiminizi buraya koyun. Dikey, 9:16.'],
  phone: ['Yayına hazır (telefonun kaydı)', '“Aynı an, iki bakış” bölümünün dikey videosu.'],
  room: ['Kamera arkası', 'Aynı çekimin yatay görüntüsü, 16:9. Yoksa boş bırakın: bölüm ve menü bağlantısı kendiliğinden gizlenir.'],
};

/**
 * Editor of the media document. Changes stay in this window until "Taslağı
 * kaydet"; the site changes only with "Yayımla". Every older version can be
 * taken back as a draft.
 */
export default function MediaEditor() {
  const [doc, setDoc] = useState<SiteDoc | null>(null);
  const [saved, setSaved] = useState('');
  const [expected, setExpected] = useState<string | null>(null);
  const [versions, setVersions] = useState<Version[]>([]);
  const [consents, setConsents] = useState<Record<string, Consent>>({});
  const readOnly = creatorsClosed() !== null;
  const [message, setMessage] = useState<{ text: string; bad?: boolean } | null>(null);
  const [busy, setBusy] = useState('');
  const [preview, setPreview] = useState<{ key: number; wide: boolean; locale: string } | null>(null);

  const load = useCallback(async () => {
    if (creatorsClosed()) {
      setDoc(BUILT_IN);
      return setSaved(JSON.stringify(BUILT_IN));
    }
    const result = await adminApi<Reply & { versions: Version[]; consents: Array<Consent & { film_id: string }> }>('/api/admin/creators/site');
    if (!result.ok) return setMessage({ text: result.error ?? 'Yüklenemedi.', bad: true });
    setVersions(result.versions);
    setConsents(Object.fromEntries(result.consents.map((c) => [c.film_id, c])));
    const draft = result.versions.find((v) => v.status === 'draft');
    const now = readDoc((draft ?? result.versions.find((v) => v.status === 'published'))?.doc) ?? BUILT_IN;
    setDoc(now);
    setSaved(JSON.stringify(now));
    setExpected(draft?.updated_at ?? null);
  }, []);
  useEffect(() => { void load(); }, [load]);
  const dirty = Boolean(doc) && JSON.stringify(doc) !== saved;
  useEffect(() => {
    if (!dirty) return undefined;
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', ask);
    return () => window.removeEventListener('beforeunload', ask);
  }, [dirty]);

  if (!doc) return message ? <p role="alert" className="admin-notice admin-notice-bad">{message.text}</p> : <p className="text-muted">Yükleniyor…</p>;

  const live = versions.find((v) => v.status === 'published');
  const list = problems(doc);
  const allowed = (film: SiteFilm) => film.kind === 'concept' || (consents[film.id]?.status === 'approved' && (!consents[film.id].valid_until || (consents[film.id].valid_until as string) >= new Date().toISOString().slice(0, 10)));
  const blocked = allFilms(doc).filter((f) => f.visible && !allowed(f));
  const stops = [...list.filter((p) => p.stop).map((p) => p.text), ...blocked.map((f) => `${f.name.tr || 'Gerçek çekim'}: kullanım izni onaylanmadı.`)];
  const paired = samePair(doc.films.room, doc.films.phone);
  const post = (body: object) => adminPost<Reply>('/api/admin/creators/site', body);

  const save = async (next = doc): Promise<string | null> => {
    if (JSON.stringify(next) === saved && expected) return expected;
    setBusy('save');
    const result = await post({ action: 'save', doc: next, expected });
    setBusy('');
    if (!result.ok) {
      setMessage({ text: result.error ?? 'Kaydedilemedi.', bad: true });
      return null;
    }
    // The server keeps only valid fields; what it would read back is what the editor shows.
    const kept = readDoc(next) ?? next;
    setDoc(kept);
    setSaved(JSON.stringify(kept));
    setExpected(result.updated_at ?? null);
    setMessage({ text: 'Taslak kaydedildi. Site değişmedi.' });
    // An open preview always shows the draft that has just been stored.
    setPreview((p) => p && { ...p, key: Date.now() });
    return result.updated_at ?? null;
  };
  const publish = async () => {
    const at = await save();
    if (!at) return;
    setBusy('publish');
    const result = await post({ action: 'publish', expected: at });
    setBusy('');
    if (!result.ok) return setMessage({ text: result.error ?? 'Yayımlanamadı. Site değişmedi.', bad: true });
    await load();
    setMessage({ text: 'Yayımlandı. Site yeni sürümü gösteriyor.' });
  };
  const discard = async () => {
    const result = await post({ action: 'discard' });
    if (!result.ok) return setMessage({ text: result.error ?? 'Silinemedi.', bad: true });
    setPreview(null);
    await load();
    setMessage({ text: 'Taslak silindi. Yayındaki sürüm açık.' });
  };
  const takeBack = async (old: SiteDoc, name: string) => {
    if (await save(old)) setMessage({ text: `${name} taslağa alındı. Siteye çıkması için yayımlayın.` });
  };
  const consent = async (film: string, next: Omit<Consent, 'updated_at' | 'updated_by'>) => {
    const result = await post({ action: 'consent', film, ...next, until: next.valid_until });
    if (!result.ok) return result.error ?? 'Kaydedilemedi.';
    const again = await adminApi<{ ok: boolean; consents: Array<Consent & { film_id: string }> }>('/api/admin/creators/site');
    if (again.ok) setConsents(Object.fromEntries(again.consents.map((c) => [c.film_id, c])));
    return null;
  };
  const example = (at: number, film: SiteFilm | null) => setDoc({ ...doc, examples: film ? (at < doc.examples.length ? doc.examples.map((f, i) => (i === at ? film : f)) : [...doc.examples, film]) : doc.examples.filter((_, i) => i !== at) });
  const move = (at: number, by: number) => {
    const next = [...doc.examples];
    [next[at], next[at + by]] = [next[at + by], next[at]];
    setDoc({ ...doc, examples: next });
  };
  const show = async () => {
    if (!readOnly && !(await save())) return;
    setPreview((p) => ({ key: Date.now(), wide: p?.wide ?? false, locale: p?.locale ?? 'tr' }));
  };

  return (
    <div className="grid gap-6">
      <header className="admin-head">
        <div className="admin-head-text"><p className="admin-kicker">Yoca Creators</p><h1 className="admin-h1">Medya</h1><p className="admin-lede">{live ? `Yayında: sürüm ${live.id}, ${fmtDate(live.published_at ?? live.updated_at)}, ${live.published_by}` : 'Yayında: siteyle gelen konsept filmler'}. {expected ? 'Açık bir taslak var.' : 'Taslak yok.'}</p></div>
        <div className="admin-head-actions">
          <button type="button" className="admin-btn" disabled={Boolean(busy)} onClick={() => void show()}>Önizle</button>
          <button type="button" className="admin-btn" disabled={Boolean(busy) || readOnly || !dirty} onClick={() => void save()}>{busy === 'save' ? 'Kaydediliyor…' : 'Taslağı kaydet'}</button>
          <button type="button" className="admin-btn admin-btn-primary" disabled={Boolean(busy) || readOnly || stops.length > 0 || (!dirty && !expected)} onClick={() => void publish()}>{busy === 'publish' ? 'Yayımlanıyor…' : 'Yayımla'}</button>
        </div>
      </header>
      <ReadOnly />
      <p role="status" className={`admin-notice text-[14px] empty:hidden ${message?.bad ? 'admin-notice-bad' : 'admin-notice-good'}`}>{message?.text}</p>
      {dirty && <p className="text-[14px] text-muted">Kaydedilmemiş değişiklik var.</p>}
      {stops.length > 0 && <div className="admin-notice admin-notice-bad !block text-[14px]"><p className="font-bold">Yayımlamadan önce tamamlanması gerekenler</p><ul className="mt-1 list-disc ps-5">{stops.map((s) => <li key={s}>{s}</li>)}</ul></div>}
      {list.some((p) => !p.stop) && <details className="admin-details"><summary>Eksik olabilecekler ({list.filter((p) => !p.stop).length})</summary><ul className="admin-details-body list-disc !ps-8 text-[14px]">{list.filter((p) => !p.stop).map((p) => <li key={p.text}>{p.text}</li>)}</ul></details>}

      {preview && (
        <section className="admin-card grid gap-3" aria-label="Önizleme">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="admin-tabs" role="group" aria-label="Ekran">{[false, true].map((wide) => <button key={String(wide)} type="button" className="admin-tab" aria-pressed={preview.wide === wide} onClick={() => setPreview({ ...preview, wide })}>{wide ? 'Masaüstü' : 'Mobil'}</button>)}</div>
            <div className="admin-tabs" role="group" aria-label="Dil">{['tr', 'en', 'az', 'ar'].map((l) => <button key={l} type="button" className="admin-tab uppercase" aria-pressed={preview.locale === l} onClick={() => setPreview({ ...preview, locale: l })}>{l}</button>)}</div>
            <button type="button" className="admin-btn admin-btn-sm" onClick={() => setPreview(null)}>Kapat</button>
          </div>
          <Frame key={`${preview.key}${preview.wide}${preview.locale}`} wide={preview.wide} locale={preview.locale} />
        </section>
      )}

      <section className="grid gap-3">
        <h2 className="text-[19px] font-bold">Öne çıkan film ve kamera arkası</h2>
        {(['opening', 'phone', 'room'] as Slot[]).map((slot) => <FilmCard key={slot} title={SLOT_TEXT[slot][0]} hint={SLOT_TEXT[slot][1]} film={doc.films[slot]} consent={consents[doc.films[slot]?.id ?? '']} onConsent={consent} readOnly={readOnly} example={slot === 'opening'} pairable={slot !== 'opening'} onChange={(film) => setDoc((now) => now && setSlot(now, slot, film))} onRemove={() => setDoc((now) => now && setSlot(now, slot, null))} />)}
        <PairCard doc={doc} paired={paired} onChange={setDoc} />
      </section>

      <section className="grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-[19px] font-bold">Örnekler</h2><p className="text-[14px] text-subtle">İlk ekranda bu sırayla seçilir; ilki açılışta oynar.</p></div>
        {doc.examples.map((film, at) => (
          <FilmCard key={film.id} title={film.name.tr || `Örnek ${at + 1}`} hint="Dikey, 9:16." film={film} consent={consents[film.id]} onConsent={consent} readOnly={readOnly} example onChange={(next) => example(at, next)} onRemove={() => example(at, null)} up={at > 0 ? () => move(at, -1) : undefined} down={at < doc.examples.length - 1 ? () => move(at, 1) : undefined} />
        ))}
        {doc.examples.length < MAX_EXAMPLES && <FilmCard key={`new${doc.examples.length}`} title="Yeni örnek" hint="Dikey video yükleyin, kapağı kendiliğinden oluşur." film={null} onConsent={consent} readOnly={readOnly} example onChange={(film) => example(doc.examples.length, film)} />}
      </section>

      <ProductCard src={doc.product} readOnly={readOnly} onChange={(product) => setDoc({ ...doc, product })} />

      <section className="admin-card grid gap-3">
        <h2 className="text-[17px] font-bold">Sürümler</h2>
        <p className="text-[14px] text-muted">Eski bir sürümü taslağa alın, önizleyin, sonra yayımlayın. Yüklenen dosyalar silinmez.</p>
        <ul className="divide-y divide-line text-[14px]">
          {versions.map((v) => (
            <li key={v.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
              <span>Sürüm {v.id} <span className={`admin-tag ${v.status === 'published' ? 'admin-tag-good' : v.status === 'draft' ? 'admin-tag-warn' : ''}`}>{v.status === 'published' ? 'Yayında' : v.status === 'draft' ? 'Taslak' : 'Eski'}</span> <span className="text-subtle">{fmtDate(v.published_at ?? v.updated_at)} · {v.published_by ?? v.created_by}</span></span>
              {v.status === 'draft' ? <button type="button" className="admin-btn admin-btn-sm" disabled={readOnly} onClick={() => void discard()}>Taslağı sil</button> : <button type="button" className="admin-btn admin-btn-sm" disabled={readOnly || Boolean(busy)} onClick={() => { const old = readDoc(v.doc); if (old) void takeBack(old, `Sürüm ${v.id}`); }}>Taslağa al</button>}
            </li>
          ))}
          <li className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span>Başlangıç sürümü <span className="text-subtle">siteyle gelen konsept filmler</span></span><button type="button" className="admin-btn admin-btn-sm" disabled={readOnly || Boolean(busy)} onClick={() => void takeBack(BUILT_IN, 'Başlangıç sürümü')}>Taslağa al</button></li>
        </ul>
      </section>
    </div>
  );
}

function PairCard({ doc, paired, onChange }: { doc: SiteDoc; paired: boolean; onChange: (doc: SiteDoc) => void }) {
  const { pair } = doc;
  const set = (change: Partial<SiteDoc['pair']>) => onChange({ ...doc, pair: { ...pair, ...change } });
  const place = pair.place ?? [50, 50, 25];
  return (
    <div className="admin-card grid gap-3">
      <h3 className="text-[16px] font-bold">Aynı an, iki bakış: eşleşme <span className={`admin-tag ${paired ? 'admin-tag-good' : 'admin-tag-warn'}`}>{paired ? 'Sitede görünür' : 'Sitede gizli'}</span></h3>
      <p className="max-w-[80ch] text-[14px] text-muted">Bölüm yalnız iki video da görünürse, aynı türdeyse ve “Çekim adı” aynıysa çıkar. Bir video değişince eşleşme ayarları sıfırlanır.</p>
      <label className="admin-label max-w-[340px]">Zaman kayması (saniye)
        <input type="number" step={0.1} min={-60} max={60} className="admin-input" value={pair.offset} onChange={(e) => set({ offset: Number(e.target.value) || 0 })} />
        <span className="text-[13px] font-normal text-subtle">Telefon kaydındaki bir an kamera arkasında 2 saniye sonra geliyorsa 2 yazın; önce geliyorsa -2.</span>
      </label>
      <label className="flex min-h-10 items-center gap-3 text-[14px]"><input type="checkbox" className="admin-check" checked={pair.place !== null} onChange={(e) => set({ place: e.target.checked ? [50, 50, 25] : null })} />Kamera arkasında telefon görünüyor, geçiş telefonun yerine doğru olsun</label>
      {pair.place && <div className="grid gap-3 sm:grid-cols-3">{['Telefonun yatay yeri (%)', 'Telefonun dikey yeri (%)', 'Telefonun boyu (%)'].map((name, i) => <label key={name} className="admin-label">{name}<input type="number" min={i === 2 ? 2 : 0} max={100} step={0.5} className="admin-input" value={place[i]} onChange={(e) => set({ place: place.map((v, j) => (j === i ? Number(e.target.value) || 0 : v)) as [number, number, number] })} /></label>)}</div>}
    </div>
  );
}

function ProductCard({ src, onChange, readOnly }: { src: string; onChange: (src: string) => void; readOnly: boolean }) {
  const [url, setUrl] = useState('');
  const [state, setState] = useState('');
  useEffect(() => { void signed(src).then(setUrl); }, [src]);
  const pick = async (file?: File) => {
    if (!file) return;
    setState('Yükleniyor…');
    try {
      onChange(await sendFile(file));
      setState('Yüklendi. Taslağı kaydedin.');
    } catch (error) {
      setState(error instanceof UploadError ? error.message : 'Yüklenemedi.');
    }
  };
  return (
    <section className="admin-card flex flex-wrap items-center gap-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {url && <img src={url} alt="" className="h-24 w-20 rounded object-cover" />}
      <div className="grid gap-2"><h2 className="text-[17px] font-bold">Ürün fotoğrafı</h2><p className="text-[14px] text-muted">“Nasıl çalışıyoruz?” ve marka talep formunda kullanılır.</p>
        <label className="admin-btn w-fit cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-yoca-lime">Fotoğraf seç<input type="file" accept="image/webp,image/jpeg,image/png" className="sr-only" disabled={readOnly} onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = ''; }} /></label>
        <p role="status" className="text-[14px]">{state}</p></div>
    </section>
  );
}

/** The real page components in a frame of the real size, scaled to the space there is. */
function Frame({ wide, locale }: { wide: boolean; locale: string }) {
  const [w, h] = wide ? [1440, 900] : [390, 844];
  const [room, setRoom] = useState(0);
  const box = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const read = () => setRoom(node.clientWidth);
    read();
    const watch = new ResizeObserver(read);
    watch.observe(node);
  }, []);
  const scale = Math.min(1, room / w);
  return <div ref={box} className="overflow-hidden" style={{ height: h * scale }}>{room > 0 && <iframe title="Taslak önizlemesi" src={`/admin/creators/preview?locale=${locale}`} width={w} height={h} className="border-0" style={{ transform: `scale(${scale})`, transformOrigin: '0 0', marginInlineStart: wide ? 0 : Math.max(0, (room - w * scale) / 2) }} />}</div>;
}
