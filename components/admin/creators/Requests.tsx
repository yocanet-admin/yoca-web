'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ReadOnly } from '@/components/admin/creators/Overview';
import { adminApi, adminPost, fmtDate } from '@/lib/cockpit/client';
import { creatorsClosed } from '@/lib/creators/environment';
import { BRAND_STATUS, CREATOR_STATUS, INTERESTS, OPEN, SERVICES, TR, UNSURE, wishes } from '@/lib/creators/request';
import { CHANNELS, resendable } from '@/lib/creators/channels';

interface Row { id: string; kind: 'creator' | 'brand'; status: string; name: string; email: string; company: string; services: string[]; data: Record<string, string | string[] | boolean>; locale: string; source: string; owner_email: string | null; created_at: string; notify_status?: string; notify_channels?: Record<string, string> }
interface Detail { ok: boolean; error?: string; row: Row; notes: Array<{ id: number; body: string; author: string; created_at: string }>; events: Array<{ id: number; actor: string; field: string; old_value: string | null; new_value: string | null; created_at: string }> }

const TONE: Record<string, string> = { new: 'admin-tag-lime', review: 'admin-tag-info', contact: 'admin-tag-info', proposal: 'admin-tag-warn', waitlist: 'admin-tag-warn', approved: 'admin-tag-good', won: 'admin-tag-good', rejected: '', lost: '' };
const CHANNEL: Record<string, string> = { sent: 'Gönderildi', failed: 'Gönderilemedi', unknown: 'Sonuç belirsiz', skipped: 'Gönderilmedi (kapalı ya da ayarlı değil)', sending: 'Gönderiliyor' };
const again = (row: Row) => CHANNELS.filter((c) => resendable(c, row.notify_channels?.[c]));
const notifyText = (row: Row) => (row.notify_channels && Object.keys(row.notify_channels).length ? `E-posta: ${CHANNEL[row.notify_channels.email] ?? 'Bekliyor'} · Telegram: ${CHANNEL[row.notify_channels.telegram] ?? 'Bekliyor'}` : NOTIFY[row.notify_status ?? 'pending']);
const NOTIFY: Record<string, string> = { pending: 'Bekliyor', sent: 'Gönderildi', skipped: 'Gönderilmedi (kapalı ya da ayarlı değil)', error: 'Gönderilemedi' };
const LABEL: Record<string, string> = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', other: 'Diğer hesap', portfolio: 'Portfolyo', mediakit: 'Medya kiti', categories: 'Konular', languages: 'Çekim dilleri', bio: 'Biyografi', city: 'Şehir', phone: 'Telefon', adult: '18 yaş üstü', summary: 'Proje özeti', market: 'Hedef pazar', platforms: 'Platform', amount: 'Adet', budget: 'Bütçe aralığı', usage: 'Kullanım alanı', date: 'Yayın zamanı', site: 'Site / hesap' };
const ORDER = Object.keys(LABEL);
const NAMES: Record<string, Record<string, string>> = { categories: TR.category, languages: TR.language, platforms: TR.platform, usage: TR.usage, budget: TR.budget };
function show(key: string, value: string | string[] | boolean) {
  if (value === true) return 'Evet, kendi beyanı';
  const one = (v: string) => NAMES[key]?.[v] ?? v;
  return Array.isArray(value) ? value.map(one).join(', ') : one(String(value));
}
/** Only complete https addresses become links; a visitor's text is never turned into one. */
const Value = ({ text }: { text: string }) => (/^https?:\/\/[^\s]+$/i.test(text) ? <a href={text} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 [overflow-wrap:anywhere]">{text}</a> : <span className="whitespace-pre-wrap [overflow-wrap:anywhere]">{text}</span>);

/** One list with its details. Creators and brands have their own status words and never mix. */
export default function Requests({ kind }: { kind: 'creator' | 'brand' }) {
  const router = useRouter();
  const id = useSearchParams().get('id');
  const path = kind === 'brand' ? '/admin/creators/brands' : '/admin/creators/applications';
  const [rows, setRows] = useState<Row[] | null>(null);
  const [owners, setOwners] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [service, setService] = useState('');
  const [owner, setOwner] = useState('');
  const load = useCallback(async () => {
    if (creatorsClosed()) return;
    const result = await adminApi<{ ok: boolean; error?: string; rows: Row[]; owners: string[] }>(`/api/admin/creators/requests?kind=${kind}`);
    if (!result.ok) return setError(result.error ?? 'Yüklenemedi.');
    setError('');
    setRows(result.rows);
    setOwners(result.owners);
  }, [kind]);
  useEffect(() => { void load(); }, [load]);

  const statuses = kind === 'brand' ? BRAND_STATUS : CREATOR_STATUS;
  const found = useMemo(() => {
    const words = q.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean);
    return (rows ?? []).filter((row) => {
      const text = [row.name, row.email, row.company, ...Object.entries(row.data).map(([k, v]) => show(k, v))].join(' ').toLocaleLowerCase('tr');
      return words.every((w) => text.includes(w)) && (!status || (status === 'open' ? OPEN[kind].includes(row.status) : row.status === status)) && (!service || (service === UNSURE ? row.services.includes(UNSURE) || row.data.unsure === true : row.services.includes(service))) && (!owner || (owner === 'none' ? !row.owner_email : row.owner_email === owner));
    });
  }, [rows, q, status, service, owner, kind]);

  return (
    <div className="grid gap-5">
      <header className="admin-head"><div className="admin-head-text"><p className="admin-kicker">Yoca Creators</p><h1 className="admin-h1">{kind === 'brand' ? 'Marka talepleri' : 'Influencer başvuruları'}</h1></div></header>
      <ReadOnly />
      {error && <p role="alert" className="admin-notice admin-notice-bad">{error}</p>}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
        <label className="admin-label">Ara<input type="search" className="admin-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ad, e-posta, hesap, konu" /></label>
        <label className="admin-label">Durum<select className="admin-input" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Tümü</option><option value="open">Bekleyenler</option>{statuses.map((s) => <option key={s} value={s}>{TR[kind][s]}</option>)}</select></label>
        <label className="admin-label">{kind === 'brand' ? 'Hizmet' : 'İlgi alanı'}<select className="admin-input" value={service} onChange={(e) => setService(e.target.value)}><option value="">Tümü</option>{(kind === 'brand' ? [...SERVICES, UNSURE] : INTERESTS).map((s) => <option key={s} value={s}>{(kind === 'brand' ? TR.service : TR.interest)[s]}</option>)}</select></label>
        <label className="admin-label">Sorumlu<select className="admin-input" value={owner} onChange={(e) => setOwner(e.target.value)}><option value="">Tümü</option><option value="none">Atanmamış</option>{owners.map((o) => <option key={o} value={o}>{o}</option>)}</select></label>
      </div>
      {rows && <p className="text-[13px] text-subtle" role="status">{found.length} kayıt{rows.length === 1000 ? ' (en yeni 1000 kayıt içinde)' : ''}</p>}
      <div className={`grid items-start gap-5 ${id ? 'xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]' : ''}`}>
        <div className={id ? 'max-xl:order-2' : ''}>
          {rows === null && !error && !creatorsClosed() && <p className="text-muted">Yükleniyor…</p>}
          {rows?.length === 0 && <p className="admin-card text-[15px] text-muted">Henüz kayıt yok. {kind === 'brand' ? 'Marka talep formundan' : 'Başvuru formundan'} gelenler burada listelenir.</p>}
          {rows && rows.length > 0 && found.length === 0 && <p className="admin-card text-[15px] text-muted">Bu süzgece uyan kayıt yok.</p>}
          <ul className="grid gap-2">
            {found.map((row) => (
              <li key={row.id}>
                <button type="button" onClick={() => router.replace(`${path}?id=${row.id}`, { scroll: false })} aria-current={row.id === id ? 'true' : undefined} className={`admin-card grid w-full gap-1.5 text-start !p-4 hover:border-[var(--ink-3)] ${row.id === id ? '!border-yoca-lime' : ''}`}>
                  <span className="flex flex-wrap items-center justify-between gap-2"><strong className="text-[16px]">{row.company || row.name}</strong><span className={`admin-tag ${TONE[row.status]}`}>{TR[kind][row.status]}</span></span>
                  <span className="text-[14px] text-muted">{row.company ? `${row.name} · ` : ''}{wishes(row) || 'İlgi alanı belirtilmedi'}</span>
                  <span className="text-[13px] text-subtle">{fmtDate(row.created_at)} · {TR.language[row.locale]} · {row.owner_email ?? 'Sorumlu yok'}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        {id && !creatorsClosed() && <Card key={id} id={id} kind={kind} owners={owners} onChange={load} onClose={() => router.replace(path, { scroll: false })} />}
      </div>
    </div>
  );
}

function Card({ id, kind, owners, onChange, onClose }: { id: string; kind: 'creator' | 'brand'; owners: string[]; onChange: () => void; onClose: () => void }) {
  const [data, setData] = useState<Detail | null>(null);
  const [note, setNote] = useState('');
  const [message, setMessage] = useState<{ text: string; bad?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const top = useRef<HTMLHeadingElement>(null);
  const load = useCallback(() => adminApi<Detail>(`/api/admin/creators/requests?id=${id}`).then(setData), [id]);
  useEffect(() => { void load().then(() => top.current?.focus()); }, [load]);
  const save = async (change: object, text: string) => {
    setBusy(true);
    const result = await adminPost<{ ok: boolean; error?: string }>('/api/admin/creators/requests', { id, ...change });
    setBusy(false);
    setMessage(result.ok ? { text } : { text: result.error ?? 'Kaydedilemedi.', bad: true });
    if (!result.ok) return false;
    await load();
    onChange();
    return true;
  };
  if (!data) return <p className="text-muted">Yükleniyor…</p>;
  if (!data.ok) return <p role="alert" className="admin-notice admin-notice-bad">{data.error}</p>;
  const { row, notes, events } = data;
  const line = (e: Detail['events'][number]) => {
    if (e.field === 'created') return 'Kayıt formdan geldi';
    if (e.field === 'note') return 'İç not ekledi';
    const word = (v: string | null) => (e.field === 'status' ? TR[kind][v ?? ''] ?? v : v) ?? 'yok';
    return `${e.field === 'status' ? 'Durum' : 'Sorumlu'}: ${word(e.old_value)} → ${word(e.new_value)}`;
  };
  return (
    <section className="admin-card grid gap-5 xl:sticky xl:top-4" aria-label="Kayıt ayrıntısı">
      <div className="flex items-start justify-between gap-3">
        <div><h2 ref={top} tabIndex={-1} className="text-[22px] font-extrabold leading-tight outline-none">{row.company || row.name}</h2><p className="mt-1 text-[14px] text-muted">{row.company ? `${row.name} · ` : ''}<a href={`mailto:${row.email}`} className="underline">{row.email}</a></p></div>
        <button type="button" className="admin-btn admin-btn-sm" onClick={onClose}>Kapat</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="admin-label">Durum<select className="admin-input" disabled={busy} value={row.status} onChange={(e) => void save({ status: e.target.value }, 'Durum kaydedildi.')}>{(kind === 'brand' ? BRAND_STATUS : CREATOR_STATUS).map((s) => <option key={s} value={s}>{TR[kind][s]}</option>)}</select></label>
        <label className="admin-label">Sorumlu<select className="admin-input" disabled={busy} value={row.owner_email ?? ''} onChange={(e) => void save({ owner: e.target.value }, 'Sorumlu kaydedildi.')}><option value="">Atanmamış</option>{Array.from(new Set([...owners, ...(row.owner_email ? [row.owner_email] : [])])).map((o) => <option key={o} value={o}>{o}</option>)}</select></label>
      </div>
      <p role="status" className={`text-[14px] font-semibold empty:hidden ${message?.bad ? 'text-red-300' : 'text-yoca-lime'}`}>{message?.text}</p>
      <dl className="grid gap-x-5 gap-y-3 text-[15px] sm:grid-cols-[150px_minmax(0,1fr)]">
        {[[kind === 'brand' ? 'Hizmet' : 'İlgi alanları', wishes(row) || 'Belirtilmedi'], ...ORDER.filter((k) => k in row.data).map((k) => [LABEL[k], show(k, row.data[k])]), ['Form dili', TR.language[row.locale]], ['Geldiği yer', TR.source[row.source] ?? row.source], ['Gönderim', fmtDate(row.created_at)], ['Ekip bildirimi', notifyText(row)]].map(([k, v]) => (
          <div key={k} className="contents"><dt className="text-[13px] text-subtle sm:pt-0.5">{k}</dt><dd><Value text={v} /></dd></div>
        ))}
      </dl>
      {row.notify_channels?.telegram === 'unknown' && <p className="admin-notice admin-notice-warn text-[14px]">Telegram yanıt vermedi; mesaj gitmiş olabilir. Aynı mesaj iki kez gitmesin diye yeniden gönderilmez. Grubu kontrol edin.</p>}
      {again(row).length > 0 && (
        <p className="admin-notice admin-notice-warn flex flex-wrap items-center gap-3 text-[14px]">
          <span>{again(row).map((c) => (c === 'email' ? 'E-posta' : 'Telegram')).join(' ve ')} bildirimi ekibe ulaşmadı. Kayıt yerinde.</span>
          <button type="button" disabled={busy} className="admin-btn" onClick={() => void save({ action: 'renotify' }, 'Bildirim yeniden denendi.')}>Bildirimi yeniden gönder</button>
        </p>
      )}
      <form className="grid gap-2 border-t border-line pt-4" onSubmit={async (e) => { e.preventDefault(); if (note.trim() && (await save({ note }, 'Not eklendi.'))) setNote(''); }}>
        <label className="admin-label">İç not (yalnız yöneticiler görür)<textarea className="admin-input" rows={3} maxLength={4000} value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <button type="submit" disabled={busy || !note.trim()} className="admin-btn admin-btn-primary w-fit">Notu ekle</button>
        <ul className="grid gap-2">{notes.map((n) => <li key={n.id} className="rounded-lg border border-line p-3 text-[15px]"><p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{n.body}</p><p className="mt-1 text-[12px] text-subtle">{n.author} · {fmtDate(n.created_at)}</p></li>)}</ul>
      </form>
      <div className="border-t border-line pt-4"><h3 className="text-[15px] font-bold">Değişiklik geçmişi</h3><ol className="mt-2 grid gap-1.5 text-[14px]">{events.map((e) => <li key={e.id}><span>{line(e)}</span> <span className="text-[12px] text-subtle">{e.actor === 'form' ? '' : `${e.actor} · `}{fmtDate(e.created_at)}</span></li>)}</ol></div>
    </section>
  );
}
