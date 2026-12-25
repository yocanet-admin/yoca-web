'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { adminApi, fmtDate, timeAgo } from '@/lib/cockpit/client';
import { CLOSED_TEXT, creatorsClosed } from '@/lib/creators/environment';
import { TR } from '@/lib/creators/request';

interface Open { id: string; kind: 'creator' | 'brand'; status: string; name: string; company: string; owner_email: string | null; created_at: string; notify_status: string }
interface Data { ok: boolean; error?: string; open: Open[]; draft: { updated_at: string } | null; published: { published_at: string } | null; articlesWaiting: number; consentsWaiting: number }

export const listOf = (kind: string) => `/admin/creators/${kind === 'brand' ? 'brands' : 'applications'}`;
/** Shown while this environment may not use a database. The screens then hold only what ships with the code. */
export function ReadOnly() {
  const closed = creatorsClosed();
  return closed ? <p role="status" className="admin-notice admin-notice-warn text-[14px]">{CLOSED_TEXT[closed]} Ekranlar yalnız görünüm içindir.</p> : null;
}

/** What waits for somebody. Every number is a count of stored rows; an empty panel says so. */
export default function Overview() {
  const [data, setData] = useState<Data | null>(null);
  useEffect(() => { if (!creatorsClosed()) void adminApi<Data>('/api/admin/creators/overview').then(setData); }, []);
  if (creatorsClosed()) return <div className="grid gap-6"><h1 className="admin-h1">Genel bakış</h1><ReadOnly /></div>;
  if (!data) return <p className="text-muted">Yükleniyor…</p>;
  if (!data.ok) return <p role="alert" className="admin-notice admin-notice-bad">{data.error}</p>;
  const count = (kind: string, only?: (o: Open) => boolean) => data.open.filter((o) => o.kind === kind && (!only || only(o))).length;
  const tiles = [
    { href: listOf('creator'), label: 'Bekleyen influencer başvurusu', value: count('creator'), more: `${count('creator', (o) => o.status === 'new')} yeni` },
    { href: listOf('brand'), label: 'Açık marka talebi', value: count('brand'), more: `${count('brand', (o) => o.status === 'new')} yeni` },
    { href: '/admin/creators/media', label: 'Yayımlanmamış medya taslağı', value: data.draft ? 1 : 0, more: data.published ? `Yayındaki sürüm: ${fmtDate(data.published.published_at)}` : 'Sitede siteyle gelen fotoğraflar var' },
    { href: '/admin/creators/academy', label: 'Yayımlanmamış Akademi değişikliği', value: data.articlesWaiting, more: data.consentsWaiting ? `${data.consentsWaiting} kullanım izni bekliyor` : 'Bekleyen kullanım izni yok' },
  ];
  const failed = data.open.filter((o) => o.notify_status === 'error').length;
  return (
    <div className="grid gap-6">
      <header className="admin-head"><div className="admin-head-text"><p className="admin-kicker">Yoca Creators</p><h1 className="admin-h1">Genel bakış</h1></div></header>
      {failed > 0 && <p className="admin-notice admin-notice-warn text-[14px]">{failed} kaydın bildirimi gönderilemedi. Kayıtların kendisi listelerde.</p>}
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((tile) => (
          <li key={tile.label}><Link href={tile.href} className="admin-card grid h-full gap-1 hover:border-[var(--ink-3)]"><span className="text-[14px] text-muted">{tile.label}</span><strong className="text-[38px] leading-none">{tile.value}</strong><span className="text-[13px] text-subtle">{tile.more}</span></Link></li>
        ))}
      </ul>
      <section className="admin-card">
        <h2 className="text-[17px] font-bold">En uzun bekleyenler</h2>
        {data.open.length === 0 ? <p className="mt-3 text-[15px] text-muted">Bekleyen kayıt yok. Sitedeki iki formdan gelen kayıtlar burada görünür.</p> : (
          <ul className="mt-2 divide-y divide-line">
            {data.open.slice(0, 8).map((o) => (
              <li key={o.id}><Link href={`${listOf(o.kind)}?id=${o.id}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-[15px] hover:underline">
                <span><strong>{o.company || o.name}</strong> <span className="text-subtle">{o.kind === 'brand' ? 'Marka talebi' : 'Influencer başvurusu'}</span></span>
                <span className="text-[13px] text-muted">{TR[o.kind][o.status]} · {timeAgo(o.created_at)} · {o.owner_email ?? 'Sorumlu yok'}</span>
              </Link></li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
