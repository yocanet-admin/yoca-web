import { getSupabaseServiceRole } from '@/lib/supabase';
import { creatorsClosed } from '@/lib/creators/environment';
import { BUCKET, isMediaFile, LIMITS } from '@/lib/creators/site';

const ascii = (b: Uint8Array, from: number, to: number) => String.fromCharCode(...Array.from(b.slice(from, to)));
/** What the file really is, read from its first bytes; the name proves nothing. */
export function sniff(b: Uint8Array): string | null {
  if (ascii(b, 4, 8) === 'ftyp') return ascii(b, 8, 10) === 'qt' ? 'mov' : 'mp4';
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'webm';
  if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP') return 'webp';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b[0] === 0x89 && ascii(b, 1, 4) === 'PNG') return 'png';
  return null;
}

/** Null when the stored file is there, is what its ending says and has an allowed size. */
export async function checkFile(name: string): Promise<string | null> {
  if (!isMediaFile(name)) return 'Dosya adı geçersiz.';
  if (creatorsClosed()) return 'Depolama bu ortamda kapalı.';
  const db = getSupabaseServiceRole();
  if (!db) return 'Depolama bağlantısı yok.';
  const { data } = await db.storage.from(BUCKET).createSignedUrl(name, 60);
  if (!data?.signedUrl) return 'Dosya depoda bulunamadı.';
  try {
    const response = await fetch(data.signedUrl, { headers: { Range: 'bytes=0-63' }, cache: 'no-store', signal: AbortSignal.timeout(8000) });
    const reader = response.body?.getReader();
    const first = await reader?.read();
    await reader?.cancel();
    if (!response.ok || !first?.value) return 'Dosya okunamadı.';
    const ext = name.split('.').pop();
    if (sniff(first.value) !== ext) return `Dosyanın içeriği ${ext?.toUpperCase()} değil.`;
    const size = Number(response.headers.get('content-range')?.split('/')[1] ?? response.headers.get('content-length'));
    return size > (ext === 'mp4' || ext === 'webm' ? LIMITS.video : LIMITS.image) ? 'Dosya izin verilenden büyük.' : null;
  } catch {
    return 'Dosya okunamadı.';
  }
}
