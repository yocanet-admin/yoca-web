'use client';

import { getAdminClient } from '@/lib/adminClient';
import { adminPost } from '@/lib/cockpit/client';
import { CLOSED_TEXT, creatorsClosed } from '@/lib/creators/environment';
import { BUCKET, LIMITS, MEDIA_ROUTE, mediaFile, type SiteDoc, type SiteFilm, TYPES } from '@/lib/creators/site';

/**
 * Browser side of an upload in the panel. A file always gets a new name and is
 * never overwritten, so the film that is live now stays untouched whatever
 * happens here; the draft changes only after the stored file has been checked.
 */
export class UploadError extends Error {}
const byType = Object.fromEntries(Object.entries(TYPES).map(([ext, type]) => [type, ext]));
const mb = (n: number) => Math.round(n / 1024 / 1024);

export async function sendFile(file: Blob, progress: (share: number) => void = () => undefined): Promise<string> {
  const closed = creatorsClosed();
  if (closed) throw new UploadError(CLOSED_TEXT[closed]);
  const ext = byType[file.type];
  if (!ext) throw new UploadError('Bu dosya türü kabul edilmiyor. Video için MP4 ya da WebM, görsel için WebP, JPG ya da PNG yükleyin.');
  const limit = file.type.startsWith('video/') ? LIMITS.video : LIMITS.image;
  if (file.size > limit) throw new UploadError(`Dosya ${mb(file.size)} MB. En çok ${mb(limit)} MB yüklenebilir.`);
  const db = getAdminClient();
  const token = (await db?.auth.getSession())?.data.session?.access_token;
  if (!token) throw new UploadError('Oturum süresi dolmuş. Yeniden giriş yapın.');
  const name = `${crypto.randomUUID()}.${ext}`;
  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/${BUCKET}/${name}`);
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.setRequestHeader('apikey', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '');
    xhr.setRequestHeader('Content-Type', file.type);
    xhr.setRequestHeader('cache-control', 'max-age=31536000');
    xhr.upload.onprogress = (e) => e.lengthComputable && progress(e.loaded / e.total);
    xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new UploadError(`Yükleme reddedildi (${xhr.status}). Yayındaki film değişmedi.`)));
    xhr.onerror = () => reject(new UploadError('Yükleme yarıda kaldı. Yayındaki film değişmedi, tekrar deneyin.'));
    xhr.send(file);
  });
  const check = await adminPost<{ ok: boolean; error?: string }>('/api/admin/creators/check', { file: name });
  if (!check.ok) throw new UploadError(check.error ?? 'Dosya doğrulanamadı.');
  return MEDIA_ROUTE + name;
}

async function has(file: Blob, words: string[]) {
  const parts = [file.slice(0, 2 ** 21), file.slice(Math.max(0, file.size - 2 ** 21))];
  for (const part of parts) {
    const text = new TextDecoder('latin1').decode(await part.arrayBuffer());
    if (words.some((w) => text.includes(w))) return true;
  }
  return false;
}

export interface Clip { width: number; height: number; element: HTMLVideoElement; close: () => void }
/** Opens a chosen video in this browser: size, and whether it can be played at all. */
export async function openClip(file: File): Promise<Clip> {
  if (/quicktime/.test(file.type) || /\.mov$/i.test(file.name)) throw new UploadError('MOV dosyası her tarayıcıda oynamaz. Videoyu MP4 (H.264) olarak dışa aktarın.');
  if (await has(file, ['hvc1', 'hev1'])) throw new UploadError('Video HEVC (H.265) ile kaydedilmiş, birçok cihazda oynamaz. MP4 (H.264) olarak dışa aktarın.');
  const element = document.createElement('video');
  const url = URL.createObjectURL(file);
  const close = () => { element.removeAttribute('src'); URL.revokeObjectURL(url); };
  element.muted = true;
  element.playsInline = true;
  element.preload = 'auto';
  element.src = url;
  const ok = await new Promise<boolean>((resolve) => {
    element.onloadeddata = () => resolve(true);
    element.onerror = () => resolve(false);
    setTimeout(() => resolve(false), 20000);
  });
  if (!ok || !element.videoWidth) {
    close();
    throw new UploadError('Video açılamadı. Dosya bozuk olabilir; MP4 (H.264) olarak yeniden dışa aktarın.');
  }
  return { width: element.videoWidth, height: element.videoHeight, element, close };
}

export async function frameOf(video: HTMLVideoElement, width: number): Promise<Blob> {
  const w = Math.min(width, video.videoWidth);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = Math.round((w * video.videoHeight) / video.videoWidth);
  canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.82));
  if (!blob) throw new UploadError('Kapak karesi alınamadı.');
  // Safari writes PNG when it cannot write WebP: use JPEG instead of a heavy file.
  return blob.type === 'image/webp' ? blob : ((await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.84))) ?? blob);
}
export async function posterFrom(video: HTMLVideoElement) {
  const [poster, small] = await Promise.all([frameOf(video, video.videoWidth > video.videoHeight ? 1920 : 1080).then((b) => sendFile(b)), frameOf(video, 800).then((b) => sendFile(b))]);
  return { poster, small };
}

/** A photograph from the editor's disk: scaled for the web in this browser, in two sizes. The original never leaves the computer. */
export async function sendPhoto(file: File, progress: (share: number) => void = () => undefined) {
  if (!/^image\/(webp|jpeg|png)$/.test(file.type)) throw new UploadError('Fotoğraf için WebP, JPG ya da PNG yükleyin.');
  if (file.size > 40 * 1024 * 1024) throw new UploadError(`Dosya ${mb(file.size)} MB. En çok 40 MB seçilebilir.`);
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new UploadError('Fotoğraf açılamadı. Dosya bozuk olabilir.');
  }
  if (Math.max(bitmap.width, bitmap.height) < 900) {
    bitmap.close();
    throw new UploadError('Fotoğraf çok küçük. Uzun kenarı en az 900 piksel olmalı.');
  }
  const cut = async (longest: number) => {
    const share = Math.min(1, longest / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * share);
    canvas.height = Math.round(bitmap.height * share);
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const write = (type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.82));
    let blob = await write('image/webp');
    // Safari writes PNG when it cannot write WebP.
    if (blob?.type !== 'image/webp') blob = await write('image/jpeg');
    if (!blob) throw new UploadError('Fotoğraf hazırlanamadı.');
    return { blob, width: canvas.width, height: canvas.height };
  };
  const [large, light] = [await cut(2200), await cut(900)];
  bitmap.close();
  const [src, small] = [await sendFile(large.blob, progress), await sendFile(light.blob)];
  return { src, small, width: large.width, height: large.height };
}

const known = new Map<string, { url: string; until: number }>();
/** Private files of a draft, as addresses this signed-in editor may open for an hour. */
export async function signed(src: string): Promise<string> {
  const name = mediaFile(src);
  if (!name || creatorsClosed()) return src;
  const hit = known.get(name);
  if (hit && hit.until > Date.now()) return hit.url;
  const { data } = (await getAdminClient()?.storage.from(BUCKET).createSignedUrl(name, 3600)) ?? {};
  if (!data?.signedUrl) return src;
  known.set(name, { url: data.signedUrl, until: Date.now() + 50 * 60 * 1000 });
  return data.signedUrl;
}
export async function signedDoc(doc: SiteDoc): Promise<SiteDoc> {
  const film = async (f: SiteFilm | null) => f && { ...f, src: await signed(f.src), poster: f.poster && (await signed(f.poster)), small: f.small && (await signed(f.small)) };
  const photos = Object.fromEntries(await Promise.all(Object.entries(doc.photos).map(async ([slot, p]) => [slot, { ...p, src: await signed(p.src), small: p.small && (await signed(p.small)) }]))) as SiteDoc['photos'];
  const [opening, phone, room, product, examples] = await Promise.all([film(doc.films.opening), film(doc.films.phone), film(doc.films.room), doc.product ? signed(doc.product) : '', Promise.all(doc.examples.map(film))]);
  return { ...doc, photos, films: { opening, phone, room }, product, examples: examples.filter((f): f is SiteFilm => f !== null) };
}
