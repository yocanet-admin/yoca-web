import type { Locale } from '@/types';
import { BAG_CUES, BAG_FILM, COFFEE_CUES, COFFEE_FILM, HERO_CUES, HERO_FILM, PHONE_CUES, PHONE_FILM, ROOM_FILM } from '@/lib/creators/films';

/**
 * Yoca Creators — the media document (V4): which films the site shows and
 * everything an editor may change about them. Stored as versions in
 * creators_site (v33); BUILT_IN is what the site shows while nothing has been
 * published. Pure code: used by the pages, the admin editor and the API.
 *
 *  - Every film says whether it is an AI concept or a real shoot. The label on
 *    the page comes from this field, never from a text somebody typed.
 *  - A new video gets a new film id. A usage permission belongs to one id, so
 *    replacing the video never inherits the permission of the old one.
 *  - Room and phone are shown as a pair only when both carry the same shoot
 *    code; otherwise the whole comparison disappears.
 */
export type Loc = Record<Locale, string>;
export type Kind = 'concept' | 'real';
export type Point = [number, number];
export interface Line { from: number; to: number; text: string }
export interface SiteFilm {
  id: string;
  kind: Kind;
  visible: boolean;
  shoot: string;
  src: string;
  poster: string;
  /** Lighter first frame for phones. */
  small: string;
  width: number;
  height: number;
  sound: boolean;
  name: Loc;
  /** Format in one or two words: "Ürün demosu". */
  format: Loc;
  note: Loc;
  alt: Loc;
  /** What must stay in the picture where it is cropped, in percent. */
  focus: { mobile: Point; desktop: Point };
  captions: Record<Locale, Line[]>;
}
export interface Pair {
  /** Room time = phone time + offset (seconds). */
  offset: number;
  /** Matched moments [phone, room] of an uneven pair; dropped when a video changes. */
  marks: Point[];
  /** Where the phone's picture stands in the room picture: centre x, y and height in percent. Null: clean cut. */
  place: [number, number, number] | null;
}
export const SLOTS = ['opening', 'phone', 'room'] as const;
export type Slot = (typeof SLOTS)[number];
export interface SiteDoc { films: Record<Slot, SiteFilm | null>; pair: Pair; product: string; examples: SiteFilm[] }

export const LOCALES: Locale[] = ['tr', 'en', 'az', 'ar'];
export const MEDIA_ROUTE = '/media/creators/';
export const BUCKET = 'creators-media';
export const MAX_EXAMPLES = 8;
export const LIMITS = { video: 50 * 1024 * 1024, image: 5 * 1024 * 1024 };
export const TYPES: Record<string, string> = { mp4: 'video/mp4', webm: 'video/webm', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png' };
const FILE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(mp4|webm|webp|jpg|png)$/;
const BUNDLED = /^\/creators\/film\/[a-z0-9-]+\.(mp4|webm|webp|jpg|png)$/;
export const isMediaFile = (name: string) => FILE.test(name);
export const mediaFile = (src: string) => (src.startsWith(MEDIA_ROUTE) && isMediaFile(src.slice(MEDIA_ROUTE.length)) ? src.slice(MEDIA_ROUTE.length) : null);
const okSrc = (src: string, video: boolean) => (BUNDLED.test(src) || Boolean(mediaFile(src))) && /\.(mp4|webm)$/.test(src) === video;

export const blank = (): Loc => ({ tr: '', en: '', az: '', ar: '' });
/** The visitor's language, else Turkish, else anything there is. */
export const say = (text: Loc, locale: Locale) => text[locale] || text.tr || text.en || text.az || text.ar;

// ── Built-in films ──────────────────────────────────────────────────
const split = (cues: typeof HERO_CUES): Record<Locale, Line[]> =>
  Object.fromEntries(LOCALES.map((l) => [l, cues.map((c) => ({ from: c.from, to: c.to, text: c.text[l] }))])) as Record<Locale, Line[]>;
const base = (id: string, film: typeof HERO_FILM, more: Partial<SiteFilm>): SiteFilm => ({
  id, kind: 'concept', visible: true, shoot: '', src: film.src, poster: film.poster, small: film.small ?? '', width: film.width, height: film.height, sound: true,
  name: blank(), format: blank(), note: blank(), alt: blank(), focus: { mobile: [50, 30], desktop: [50, 30] }, captions: { tr: [], en: [], az: [], ar: [] }, ...more,
});

export const BUILT_IN: SiteDoc = {
  films: {
    opening: base('concept-opening', HERO_FILM, {
      focus: { mobile: [40, 20], desktop: [40, 20] }, captions: split(HERO_CUES),
      name: { tr: 'Cleova güneş kremi', en: 'Cleova sunscreen', az: 'Cleova günəş kremi', ar: 'واقي الشمس من Cleova' },
      alt: { tr: 'Bir içerik üreticisi evinde kameraya bakıp konuşuyor. Yanağının yanında turuncu Cleova güneş kremi tüpünü tutuyor.', en: 'A creator at home looks into the camera and talks, holding the orange Cleova sunscreen tube next to her cheek.', az: 'Kreator evində kameraya baxıb danışır. Yanağının yanında narıncı Cleova günəş kremini tutur.', ar: 'صانعة محتوى في منزلها تنظر إلى الكاميرا وتتحدث، وتمسك أنبوب واقي الشمس البرتقالي من Cleova بجانب خدّها.' },
    }),
    phone: base('concept-phone', PHONE_FILM, {
      shoot: 'cleova-konsept', focus: { mobile: [50, 74], desktop: [50, 74] }, captions: split(PHONE_CUES),
      name: { tr: 'Yayına hazır', en: 'Ready to publish', az: 'Yayıma hazır', ar: 'جاهز للنشر' },
      alt: { tr: 'Aynı an telefonun kaydettiği dikey videoda: elinin üstündeki kremi parmağıyla yayıyor.', en: 'The same moment in the vertical video the phone records: she spreads the cream on the back of her hand.', az: 'Eyni an telefonun çəkdiyi şaquli videoda: əlinin üstündəki kremi barmağı ilə yayır.', ar: 'اللحظة نفسها في الفيديو العمودي الذي يسجّله الهاتف: توزّع الكريم على ظهر يدها.' },
    }),
    room: base('concept-room', ROOM_FILM, {
      shoot: 'cleova-konsept', sound: false, focus: { mobile: [47, 50], desktop: [50, 55] },
      name: { tr: 'Kamera arkası', en: 'Behind the camera', az: 'Kamera arxası', ar: 'خلف الكاميرا' },
      alt: { tr: 'Üretici banyosunda oturuyor, tezgâhtaki telefonuna elindeki kremi gösteriyor.', en: 'The creator sits in her bathroom and shows the cream in her hand to the phone on the counter.', az: 'Kreator hamamında oturub, masadakı telefonuna əlindəki kremi göstərir.', ar: 'تجلس صانعة المحتوى في حمّامها وتُري هاتفها الكريم على يدها.' },
    }),
  },
  pair: { offset: 0, marks: [[0, 0], [0.5, 1.5], [1.25, 2.75], [3.25, 4.25], [4.25, 4.9], [6, 6]], place: [30.5, 52.5, 23.5] },
  product: '/creators/film/product.webp',
  examples: [
    base('concept-bag', BAG_FILM, {
      captions: split(BAG_CUES), focus: { mobile: [50, 30], desktop: [50, 30] },
      name: { tr: 'Bu çantaya neler sığıyor?', en: 'What fits in this bag?', az: 'Bu çantaya nələr sığır?', ar: 'ماذا تتّسع هذه الحقيبة؟' },
      format: { tr: 'Ürün demosu', en: 'Product demo', az: 'Məhsul nümayişi', ar: 'عرض منتج' },
      alt: { tr: 'Mavi tişörtlü bir üretici sokakta küçük yeşil çantasını kameraya gösterip gözlüğünü içine koyuyor.', en: 'A creator in a blue shirt shows his small green bag to the camera on the street and puts his sunglasses in.', az: 'Mavi köynəkli kreator küçədə kiçik yaşıl çantasını kameraya göstərib eynəyini içinə qoyur.', ar: 'صانع محتوى بقميص أزرق يُري الكاميرا حقيبته الخضراء الصغيرة في الشارع ويضع نظارته فيها.' },
    }),
    base('concept-coffee', COFFEE_FILM, {
      captions: split(COFFEE_CUES), focus: { mobile: [50, 30], desktop: [50, 30] },
      name: { tr: 'Evde buzlu kahve', en: 'Iced coffee at home', az: 'Evdə buzlu qəhvə', ar: 'قهوة مثلّجة في المنزل' },
      format: { tr: 'Tarif', en: 'Recipe', az: 'Resept', ar: 'وصفة' },
      note: { tr: 'Kahve markası bizim tasarımımız.', en: 'The coffee brand is our own design.', az: 'Qəhvə brendi bizim dizaynımızdır.', ar: 'علامة القهوة من تصميمنا.' },
      alt: { tr: 'Gözlüklü bir üretici mutfağında kahve paketini yüzünün yanında tutup kameraya konuşuyor.', en: 'A creator with glasses holds a coffee pack next to her face in her kitchen and talks to the camera.', az: 'Eynəkli kreator mətbəxində qəhvə paketini üzünün yanında tutub kameraya danışır.', ar: 'صانعة محتوى بنظارة تمسك عبوة القهوة بجانب وجهها في مطبخها وتتحدث إلى الكاميرا.' },
    }),
  ],
};

// ── Reading a stored document ───────────────────────────────────────
const isObj = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const num = (v: unknown, min: number, max: number, or: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : or);
const loc = (v: unknown, max: number): Loc => Object.fromEntries(LOCALES.map((l) => [l, str(isObj(v) ? v[l] : '', max)])) as Loc;
const point = (v: unknown): Point => (Array.isArray(v) ? [num(v[0], 0, 100, 50), num(v[1], 0, 100, 50)] : [50, 50]);

function film(v: unknown): SiteFilm | null {
  if (!isObj(v)) return null;
  const id = str(v.id, 80);
  const src = str(v.src, 200);
  if (!/^[a-z0-9-]{1,80}$/.test(id) || !okSrc(src, true)) return null;
  const image = (key: string) => (okSrc(str(v[key], 200), false) ? str(v[key], 200) : '');
  const captions = Object.fromEntries(LOCALES.map((l) => {
    const list = isObj(v.captions) && Array.isArray(v.captions[l]) ? (v.captions[l] as unknown[]) : [];
    return [l, list.slice(0, 200).filter(isObj).map((c) => ({ from: num(c.from, 0, 600, 0), to: num(c.to, 0, 600, 0), text: str(c.text, 200) })).filter((c) => c.text && c.to > c.from).sort((a, b) => a.from - b.from)];
  })) as Record<Locale, Line[]>;
  const focus = isObj(v.focus) ? v.focus : {};
  return {
    // Anything not marked as a concept is treated as real, so it needs a permission.
    id, src, kind: v.kind === 'concept' ? 'concept' : 'real', visible: v.visible === true, shoot: str(v.shoot, 80), poster: image('poster'), small: image('small'),
    width: Math.round(num(v.width, 1, 8000, 1080)), height: Math.round(num(v.height, 1, 8000, 1920)), sound: v.sound !== false,
    name: loc(v.name, 120), format: loc(v.format, 60), note: loc(v.note, 200), alt: loc(v.alt, 400), focus: { mobile: point(focus.mobile), desktop: point(focus.desktop) }, captions,
  };
}

/** Only the known fields, in range. Null when it is not a document at all. */
export function readDoc(v: unknown): SiteDoc | null {
  if (!isObj(v) || !isObj(v.films)) return null;
  const films = v.films;
  const pair = isObj(v.pair) ? v.pair : {};
  const place = Array.isArray(pair.place) && pair.place.length === 3 ? ([num(pair.place[0], 0, 100, 50), num(pair.place[1], 0, 100, 50), num(pair.place[2], 2, 100, 25)] as [number, number, number]) : null;
  const product = str(v.product, 200);
  return {
    films: { opening: film(films.opening), phone: film(films.phone), room: film(films.room) },
    pair: { offset: num(pair.offset, -60, 60, 0), marks: Array.isArray(pair.marks) ? pair.marks.slice(0, 40).filter(Array.isArray).map((m) => [num(m[0], 0, 600, 0), num(m[1], 0, 600, 0)] as Point) : [], place },
    product: okSrc(product, false) ? product : '',
    examples: Array.isArray(v.examples) ? v.examples.slice(0, MAX_EXAMPLES).map(film).filter((f): f is SiteFilm => f !== null) : [],
  };
}

export const allFilms = (doc: SiteDoc): SiteFilm[] => [...SLOTS.map((slot) => doc.films[slot]), ...doc.examples].filter((f): f is SiteFilm => f !== null);

// ── What visitors get ───────────────────────────────────────────────
export interface PublicSite { opening: SiteFilm; pair: (Pair & { room: SiteFilm; phone: SiteFilm }) | null; examples: SiteFilm[]; product: string }

export const samePair = (room: SiteFilm | null, phone: SiteFilm | null) => Boolean(room && phone && room.visible && phone.visible && room.shoot && room.shoot === phone.shoot && room.kind === phone.kind);

/** Hidden films and films without a valid permission never leave the server. */
export function publicSite(doc: SiteDoc, blocked: string[] = []): PublicSite {
  const show = (f: SiteFilm | null) => (f && f.visible && !blocked.includes(f.id) ? f : null);
  const room = show(doc.films.room);
  const phone = show(doc.films.phone);
  return {
    opening: show(doc.films.opening) ?? (BUILT_IN.films.opening as SiteFilm),
    pair: samePair(room, phone) ? { ...doc.pair, room: room as SiteFilm, phone: phone as SiteFilm } : null,
    examples: doc.examples.filter((f) => show(f)),
    product: doc.product,
  };
}

/** Does the public site show this file right now? */
export function showsFile(site: PublicSite, name: string) {
  const path = MEDIA_ROUTE + name;
  return site.product === path || [site.opening, site.pair?.room, site.pair?.phone, ...site.examples].some((f) => f && [f.src, f.poster, f.small].includes(path));
}

/** The time in the other angle that shows the same moment. */
export function sameMoment(time: number, from: 'phone' | 'room', { offset, marks }: Pick<Pair, 'offset' | 'marks'>) {
  const sign = from === 'phone' ? 1 : -1;
  if (marks.length < 2) return Math.max(0, time + sign * offset);
  const [a, b] = from === 'phone' ? [0, 1] : [1, 0];
  const at = from === 'phone' ? time : time - offset;
  const next = Math.max(1, marks.findIndex((mark) => mark[a] >= at));
  const [m, n] = [marks[next - 1], marks[next]];
  const share = n[a] === m[a] ? 0 : (Math.min(at, n[a]) - m[a]) / (n[a] - m[a]);
  return Math.max(0, m[b] + share * (n[b] - m[b]) + (from === 'phone' ? offset : 0));
}

// ── Before publishing ───────────────────────────────────────────────
export interface Problem { film: string; text: string; stop: boolean }
const NAMES: Record<Slot, string> = { opening: 'Açılış filmi', phone: 'Yayına hazır (telefon)', room: 'Kamera arkası' };

export function problems(doc: SiteDoc): Problem[] {
  const out: Problem[] = [];
  const look = (f: SiteFilm, label: string) => {
    if (!f.visible) return;
    if (!f.poster) out.push({ film: f.id, text: `${label}: kapak görseli yok.`, stop: true });
    if (!f.alt.tr) out.push({ film: f.id, text: `${label}: Türkçe alternatif açıklama yok.`, stop: true });
    const empty = LOCALES.filter((l) => l !== 'tr' && !f.alt[l]);
    if (empty.length) out.push({ film: f.id, text: `${label}: alternatif açıklama ${empty.join(', ').toUpperCase()} dilinde yok, Türkçesi görünecek.`, stop: false });
    const mute = LOCALES.filter((l) => !f.captions[l].length);
    if (f.sound && mute.length) out.push({ film: f.id, text: `${label}: altyazı ${mute.join(', ').toUpperCase()} dilinde yok.`, stop: false });
    for (const l of LOCALES) if (f.captions[l].some((c, i, all) => i > 0 && c.from < all[i - 1].to - 0.001)) out.push({ film: f.id, text: `${label}: ${l.toUpperCase()} altyazı satırları üst üste biniyor.`, stop: true });
  };
  for (const slot of SLOTS) {
    const f = doc.films[slot];
    if (f) look(f, NAMES[slot]);
  }
  doc.examples.forEach((f, i) => {
    look(f, f.name.tr || `Örnek ${i + 1}`);
    if (f.visible && (!f.name.tr || !f.format.tr)) out.push({ film: f.id, text: `Örnek ${i + 1}: Türkçe ad ve format gerekli.`, stop: true });
  });
  if (!doc.films.opening?.visible) out.push({ film: 'opening', text: 'Açılış filmi görünür olmalı.', stop: true });
  if (!samePair(doc.films.room, doc.films.phone)) out.push({ film: 'room', text: 'İki açı aynı çekime ait değil ya da biri gizli: karşılaştırma bölümü ve menü bağlantısı sitede görünmeyecek.', stop: false });
  const ids = allFilms(doc).map((f) => f.id);
  if (new Set(ids).size !== ids.length) out.push({ film: '', text: 'İki kayıt aynı kimliği taşıyor.', stop: true });
  return out;
}

// ── Editor changes that carry a rule ────────────────────────────────
export interface NewVideo { id: string; src: string; width: number; height: number }
/** A new video starts as "real, hidden": its text is kept, what belonged to the old picture is not. */
export function replaceVideo(old: SiteFilm | null, video: NewVideo): SiteFilm {
  return { ...(old ?? base(video.id, HERO_FILM, {})), id: video.id, src: video.src, width: video.width, height: video.height, kind: 'real', visible: false, shoot: '', sound: true, poster: '', small: '', focus: { mobile: [50, 50], desktop: [50, 50] }, captions: { tr: [], en: [], az: [], ar: [] } };
}
/** Marks and phone position describe one exact pair of videos. */
export function setSlot(doc: SiteDoc, slot: Slot, next: SiteFilm | null): SiteDoc {
  const changed = slot !== 'opening' && next?.src !== doc.films[slot]?.src;
  return { ...doc, films: { ...doc.films, [slot]: next }, pair: changed ? { offset: 0, marks: [], place: null } : doc.pair };
}

// ── Captions as text ────────────────────────────────────────────────
const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${(s % 60).toFixed(2).padStart(5, '0')}`;
export const linesToText = (lines: Line[]) => lines.map((l) => `${clock(l.from)} > ${clock(l.to)}  ${l.text}`).join('\n');
const seconds = (t: string) => t.replace(',', '.').split(':').reduce((sum, part) => sum * 60 + Number(part), 0);
const TIME = '((?:\\d{1,2}:){0,2}\\d{1,2}(?:[.,]\\d{1,3})?)';
const RANGE = new RegExp(`^${TIME}\\s*(?:-->|>|-|–)\\s*${TIME}(?:\\s+(.*))?$`);
/** One line per caption, or a pasted .srt / .vtt file. */
export function textToLines(text: string): { lines: Line[]; error: string | null } {
  const rows = text.replace(/\r/g, '').split('\n').map((r) => r.trim());
  const lines: Line[] = [];
  let open: Line | null = null;
  for (const [i, row] of rows.entries()) {
    if (!row || /^WEBVTT/.test(row)) { open = null; continue; }
    if (/^\d+$/.test(row) && RANGE.test(rows[i + 1] ?? '')) continue;
    const m = RANGE.exec(row);
    if (m) {
      open = { from: seconds(m[1]), to: seconds(m[2]), text: (m[3] ?? '').trim() };
      if (open.to <= open.from) return { lines: [], error: `${i + 1}. satır: bitiş, başlangıçtan sonra olmalı.` };
      lines.push(open);
    } else if (open) open.text = `${open.text} ${row}`.trim();
    else return { lines: [], error: `${i + 1}. satır anlaşılamadı. Örnek: 00:01.50 > 00:03.20  Metin` };
  }
  const empty = lines.findIndex((l) => !l.text);
  return empty >= 0 ? { lines: [], error: `${empty + 1}. altyazının metni boş.` } : { lines, error: null };
}
