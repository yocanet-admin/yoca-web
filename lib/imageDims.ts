import { unstable_cache } from 'next/cache';

/**
 * Yoca — intrinsic size of remote images referenced from article markdown.
 *
 * Markdown images carry no dimensions, so the browser cannot reserve space and
 * the page jumps while they load (layout shift). We read the size from the
 * file header (first 64 KB, Range request) once per URL and cache it for a day.
 * Only images on our own Supabase storage host are probed; anything else is
 * left as-is.
 */

export type ImageDims = { width: number; height: number };

const SUPABASE_HOST = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').host;
  } catch {
    return '';
  }
})();

export function isProbeableImage(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && !!SUPABASE_HOST && u.host === SUPABASE_HOST;
  } catch {
    return false;
  }
}

/** Parse PNG / JPEG / WebP / GIF headers; null when the format is unknown. */
export function parseImageDims(buf: Uint8Array): ImageDims | null {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  // PNG: 8-byte signature, IHDR width/height at 16..24 (big-endian)
  if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { width: dv.getUint32(16), height: dv.getUint32(20) };
  }
  // GIF: "GIF8", little-endian u16 width/height at 6..10
  if (buf.length >= 10 && buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) {
    return { width: dv.getUint16(6, true), height: dv.getUint16(8, true) };
  }
  // WebP: RIFF....WEBP then VP8 / VP8L / VP8X chunk
  if (buf.length >= 30 && buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 && buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50) {
    const chunk = String.fromCharCode(buf[12], buf[13], buf[14], buf[15]);
    if (chunk === 'VP8X') {
      return { width: 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)), height: 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16)) };
    }
    if (chunk === 'VP8L') {
      const b0 = buf[21], b1 = buf[22], b2 = buf[23], b3 = buf[24];
      return { width: 1 + (((b1 & 0x3f) << 8) | b0), height: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)) };
    }
    if (chunk === 'VP8 ') {
      return { width: dv.getUint16(26, true) & 0x3fff, height: dv.getUint16(28, true) & 0x3fff };
    }
    return null;
  }
  // JPEG: walk the markers until a SOFn frame header
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i += 1; continue; }
      const marker = buf[i + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      const len = dv.getUint16(i + 2);
      const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isSof) return { height: dv.getUint16(i + 5), width: dv.getUint16(i + 7) };
      i += 2 + len;
    }
  }
  return null;
}

async function probe(url: string): Promise<ImageDims | null> {
  if (!isProbeableImage(url)) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(url, { headers: { Range: 'bytes=0-65535' }, signal: controller.signal, cache: 'no-store' });
    clearTimeout(timer);
    if (!res.ok) return null;
    const buf = new Uint8Array(await res.arrayBuffer());
    const dims = parseImageDims(buf);
    return dims && dims.width > 0 && dims.height > 0 && dims.width < 20000 && dims.height < 20000 ? dims : null;
  } catch {
    return null;
  }
}

const cachedProbe = unstable_cache(probe, ['image-dims-v1'], { revalidate: 86400 });

/** Dimensions for every markdown image in `md` that we could read; misses are omitted. */
export async function markdownImageDims(md: string): Promise<Record<string, ImageDims>> {
  const urls: string[] = [];
  const re = /!\[[^\]]*\]\(([^)\s]+)\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(md)) !== null) {
    if (isProbeableImage(m[1]) && !urls.includes(m[1])) urls.push(m[1]);
  }
  const out: Record<string, ImageDims> = {};
  await Promise.all(
    urls.map(async (url) => {
      const dims = await cachedProbe(url);
      if (dims) out[url] = dims;
    }),
  );
  return out;
}
