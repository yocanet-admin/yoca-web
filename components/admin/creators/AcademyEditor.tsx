'use client';

import { useCallback, useEffect, useState } from 'react';
import { ReadOnly } from '@/components/admin/creators/Overview';
import Guide from '@/components/creators/Guide';
import { adminApi, adminPost, fmtDate } from '@/lib/cockpit/client';
import { BUILT_IN_ARTICLES, readText, type Text } from '@/lib/creators/academy';
import { creatorsClosed } from '@/lib/creators/environment';
import { CREATORS_COPY } from '@/lib/creators/copy';
import type { Locale } from '@/types';
import '@/app/creators/creators.css';

interface Row { slug: string; visible: boolean; draft: unknown; published: unknown; updated_by?: string; updated_at?: string }
type Texts = Record<Locale, Text>;
const LOCALES: Array<[Locale, string]> = [['tr', 'Türkçe'], ['en', 'İngilizce'], ['az', 'Azerbaycanca'], ['ar', 'Arapça']];
const same = (a: unknown, b: unknown) => JSON.stringify(readText(a)) === JSON.stringify(readText(b));

/** Articles of the Academy: draft and published copy, one switch per language, one for the whole article. */
export default function AcademyEditor() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const readOnly = creatorsClosed() !== null;
  const [slug, setSlug] = useState<string | null>(null);
  const [text, setText] = useState<Texts>(readText({}));
  const [fresh, setFresh] = useState(false);
  const [l, setL] = useState<Locale>('tr');
  const [look, setLook] = useState(false);
  const [message, setMessage] = useState<{ text: string; bad?: boolean } | null>(null);
  const load = useCallback(async () => {
    if (creatorsClosed()) return setRows(BUILT_IN_ARTICLES.map((a) => ({ slug: a.slug, visible: true, draft: a.text, published: a.text })));
    const result = await adminApi<{ ok: boolean; error?: string; rows: Row[] }>('/api/admin/creators/academy');
    if (!result.ok) return setMessage({ text: result.error ?? 'Yüklenemedi.', bad: true });
    setRows(result.rows);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const post = async (body: object, done: string) => {
    const result = await adminPost<{ ok: boolean; error?: string }>('/api/admin/creators/academy', body);
    setMessage(result.ok ? { text: done } : { text: result.error ?? 'Kaydedilemedi.', bad: true });
    if (result.ok) await load();
    return result.ok;
  };
  const open = (row: Row | null) => {
    setSlug(row?.slug ?? '');
    setText(readText(row?.draft));
    setFresh(!row);
    setLook(false);
    setMessage(null);
  };
  const row = rows?.find((r) => r.slug === slug);
  const dirty = slug !== null && (fresh || !same(text, row?.draft));
  const save = async () => {
    const ok = await post({ action: 'save', slug, draft: text, isNew: fresh }, 'Taslak kaydedildi. Site değişmedi.');
    if (ok) setFresh(false);
    return ok;
  };
  const publish = async () => {
    if (dirty && !(await save())) return;
    await post({ action: 'publish', slug }, 'Yayımlandı.');
  };
  const set = (change: Partial<Text>) => setText({ ...text, [l]: { ...text[l], ...change } });
  const dir = l === 'ar' ? 'rtl' : 'ltr';

  return (
    <div className="grid gap-6">
      <header className="admin-head"><div className="admin-head-text"><p className="admin-kicker">Yoca Creators</p><h1 className="admin-h1">Akademi</h1><p className="admin-lede">Yazılar yalnız açık oldukları dilde listelenir.</p></div><div className="admin-head-actions"><button type="button" className="admin-btn" disabled={readOnly} onClick={() => open(null)}>Yeni yazı</button></div></header>
      <ReadOnly />
      <p role="status" className={`admin-notice text-[14px] empty:hidden ${message?.bad ? 'admin-notice-bad' : 'admin-notice-good'}`}>{message?.text}</p>
      <ul className="grid gap-2">
        {rows?.map((r, i) => {
          const draft = readText(r.draft);
          return (
            <li key={r.slug} className={`admin-card flex flex-wrap items-center justify-between gap-3 !p-4 ${r.slug === slug ? '!border-yoca-lime' : ''}`}>
              <div className="grid gap-1.5"><button type="button" onClick={() => open(r)} className="text-start text-[16px] font-bold underline-offset-4 hover:underline">{draft.tr.title || r.slug}</button>
                <span className="flex flex-wrap gap-1.5">{r.published ? <span className={`admin-tag ${r.visible ? 'admin-tag-good' : ''}`}>{r.visible ? 'Yayında' : 'Gizli'}</span> : <span className="admin-tag admin-tag-warn">Taslak</span>}{Boolean(r.published) && !same(r.draft, r.published) && <span className="admin-tag admin-tag-warn">Yayımlanmamış değişiklik</span>}<span className="admin-tag">{LOCALES.filter(([code]) => draft[code].on).map(([code]) => code.toUpperCase()).join(' ') || 'Dil yok'}</span>{r.updated_at && <span className="text-[12px] text-subtle">{fmtDate(r.updated_at)} · {r.updated_by}</span>}</span></div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="admin-btn admin-btn-sm" aria-label={`${draft.tr.title}: yukarı al`} disabled={readOnly || i === 0} onClick={() => void post({ action: 'move', slug: r.slug, by: -1 }, 'Sıra değişti.')}>↑</button>
                <button type="button" className="admin-btn admin-btn-sm" aria-label={`${draft.tr.title}: aşağı al`} disabled={readOnly || i === rows.length - 1} onClick={() => void post({ action: 'move', slug: r.slug, by: 1 }, 'Sıra değişti.')}>↓</button>
                {Boolean(r.published) && <button type="button" className="admin-btn admin-btn-sm" disabled={readOnly} onClick={() => void post({ action: 'visible', slug: r.slug, visible: !r.visible }, r.visible ? 'Yazı gizlendi.' : 'Yazı yeniden görünür.')}>{r.visible ? 'Gizle' : 'Göster'}</button>}
                <button type="button" className="admin-btn admin-btn-sm" onClick={() => open(r)}>Düzenle</button>
              </div>
            </li>
          );
        })}
      </ul>
      {slug !== null && (
        <section className="admin-card grid gap-4" aria-label="Yazı düzenleme">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="admin-tabs" role="group" aria-label="Dil">{LOCALES.map(([code, name]) => <button key={code} type="button" className="admin-tab" aria-pressed={l === code} onClick={() => setL(code)}>{name}</button>)}</div>
            <div className="flex flex-wrap gap-2"><button type="button" className="admin-btn" aria-pressed={look} onClick={() => setLook(!look)}>{look ? 'Düzenlemeye dön' : 'Önizle'}</button><button type="button" className="admin-btn" disabled={readOnly || !dirty || !slug} onClick={() => void save()}>Taslağı kaydet</button><button type="button" className="admin-btn admin-btn-primary" disabled={readOnly || !slug} onClick={() => void publish()}>Yayımla</button><button type="button" className="admin-btn" onClick={() => setSlug(null)}>Kapat</button></div>
          </div>
          {look ? <div className="cr overflow-hidden rounded-lg [&_article]:!pt-10" lang={l} dir={dir} onClickCapture={(e) => (e.target as Element).closest('a') && e.preventDefault()}><Guide text={text[l]} t={CREATORS_COPY[l].academy} back="#" /></div> : (
            <>
              {fresh && <label className="admin-label">Adres (küçük harf, rakam, tire)<input className="admin-input" value={slug} maxLength={80} onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))} placeholder="ornek-yazi" /></label>}
              <label className="flex min-h-9 items-center gap-3 text-[15px]"><input type="checkbox" className="admin-check" checked={text[l].on} onChange={(e) => set({ on: e.target.checked })} />Bu dilde yayımlansın</label>
              <label className="admin-label">Başlık<input className="admin-input" dir={dir} maxLength={160} value={text[l].title} onChange={(e) => set({ title: e.target.value })} /></label>
              <label className="admin-label">Özet<textarea className="admin-input" dir={dir} rows={2} maxLength={300} value={text[l].summary} onChange={(e) => set({ summary: e.target.value })} /></label>
              <label className="admin-label">Metin<textarea className="admin-input !text-[15px] !leading-relaxed" dir={dir} rows={22} maxLength={20000} value={text[l].body} onChange={(e) => set({ body: e.target.value })} /><span className="text-[13px] font-normal text-subtle">## alt başlık, - liste, 1. numaralı liste, **kalın**, [metin](https://adres)</span></label>
            </>
          )}
        </section>
      )}
    </div>
  );
}
