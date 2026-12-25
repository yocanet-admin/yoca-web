import type { Locale } from '@/types';
import { BUILT_IN_PHOTOS, isShippedPhoto, PHOTO_SLOTS, PHOTO_TEXT, type Photo, type Photos, type PhotoSlot } from '@/lib/creators/photos';
import { BAG_CUES, BAG_FILM, COFFEE_CUES, COFFEE_FILM, DOOR_CUES, DOOR_FILM, POUCH_CUES, POUCH_FILM, TABLE_CUES, TABLE_FILM } from '@/lib/creators/films';

/**
 * Yoca Creators — the media document. photos: the pictures of the agency pages
 * (V8, lib/creators/photos.ts). films and examples: the records of the earlier,
 * film-led page. They stay in the document and in the panel; visitors see only
 * real films with a permission, as projects. The first screen never takes its
 * picture from a film.
 *
 * V4: which films there are and everything an editor may change about them. Stored as versions in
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
  /** Format in one or two words: "Ürün demosu". name: what it shows, "Mini çanta". Both stand on one line under the film. */
  format: Loc;
  note: Loc;
  /** What the idea shows and where the film could be used; a suggestion, never a result. */
  idea: Loc;
  use: Loc;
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
export interface SiteDoc { films: Record<Slot, SiteFilm | null>; pair: Pair; product: string; examples: SiteFilm[]; photos: Photos }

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
const split = (cues: typeof BAG_CUES): Record<Locale, Line[]> =>
  Object.fromEntries(LOCALES.map((l) => [l, cues.map((c) => ({ from: c.from, to: c.to, text: c.text[l] }))])) as Record<Locale, Line[]>;
const base = (id: string, film: typeof BAG_FILM, more: Partial<SiteFilm>): SiteFilm => ({
  id, kind: 'concept', visible: true, shoot: '', src: film.src, poster: film.poster, small: film.small ?? '', width: film.width, height: film.height, sound: true,
  name: blank(), format: blank(), note: blank(), idea: blank(), use: blank(), alt: blank(), focus: { mobile: [50, 30], desktop: [50, 30] }, captions: { tr: [], en: [], az: [], ar: [] }, ...more,
});

const CLEOVA: Loc = { tr: 'Üründe Cleova güneş kreminin ambalajı esas alındı.', en: 'The product follows the packaging of Cleova sunscreen.', az: 'Məhsulda Cleova günəş kreminin qablaşdırması əsas götürülüb.', ar: 'اعتمدنا في المنتج على عبوة واقي الشمس من Cleova.' };
export const BUILT_IN: SiteDoc = {
  films: {
    // Empty until there is a film to put before the examples (the first real shoot).
    opening: null,
    // Two angles need one real shoot; until there is one the comparison is not on the site.
    phone: null,
    room: null,
  },
  pair: { offset: 0, marks: [], place: null },
  product: '/creators/film/product.webp',
  photos: BUILT_IN_PHOTOS,
  examples: [
    base('concept-cleova-door', DOOR_FILM, {
      captions: split(DOOR_CUES), focus: { mobile: [50, 34], desktop: [50, 34] }, note: CLEOVA,
      name: { tr: 'Evden çıkarken', en: 'On the way out', az: 'Evdən çıxarkən', ar: 'عند الخروج من البيت' },
      format: { tr: 'Günlük an', en: 'Daily moment', az: 'Gündəlik an', ar: 'لحظة يومية' },
      idea: { tr: 'Anahtar, gözlük, güneş kremi. Her gün tekrarlanan bir hazırlığın son adımında Cleova’yı görüyoruz.', en: 'Keys, sunglasses, sunscreen. Cleova is the last step of something people do every day.', az: 'Açar, eynək, günəş kremi. Hər gün təkrarlanan hazırlığın son addımında Cleova-nı görürük.', ar: 'مفاتيح ونظارة وواقي شمس. نرى Cleova في الخطوة الأخيرة من استعداد يتكرر كل يوم.' },
      use: { tr: 'Reels ve TikTok', en: 'Reels and TikTok', az: 'Reels və TikTok', ar: 'Reels وTikTok' },
      alt: { tr: 'Lacivert kazaklı bir adam evin girişinde kameraya konuşuyor, anahtarını, gözlüğünü ve turuncu güneş kremi tüpünü gösteriyor.', en: 'A man in a navy jumper talks to the camera in a hallway and shows his keys, his sunglasses and an orange sunscreen tube.', az: 'Tünd göy sviterli kişi evin girişində kameraya danışır, açarını, eynəyini və narıncı günəş kremi tübünü göstərir.', ar: 'رجل بكنزة كحلية يتحدث إلى الكاميرا في مدخل البيت ويُظهر مفاتيحه ونظارته وأنبوب واقي الشمس البرتقالي.' },
    }),
    base('concept-cleova-pouch', POUCH_FILM, {
      captions: split(POUCH_CUES), focus: { mobile: [50, 34], desktop: [50, 34] }, note: CLEOVA,
      name: { tr: 'Çantaya sığar mı?', en: 'Does it fit in a bag?', az: 'Çantaya sığırmı?', ar: 'هل يتّسع في الحقيبة؟' },
      format: { tr: 'Demo', en: 'Demo', az: 'Demo', ar: 'عرض' },
      idea: { tr: '50 ml’lik tüpü önce elde, sonra küçük bir kesede görüyoruz. İzleyici ürünün boyutunu tek bakışta anlayabiliyor.', en: 'We see the 50 ml tube first in a hand, then in a small pouch. The size is clear at a glance.', az: '50 ml-lik tübü əvvəl əldə, sonra kiçik kisədə görürük. İzləyici məhsulun ölçüsünü bir baxışda anlaya bilir.', ar: 'نرى الأنبوب بسعة 50 مل في اليد أولًا ثم في كيس صغير، فيتّضح حجم المنتج بنظرة واحدة.' },
      use: { tr: 'Ürün sayfası ve kısa video reklamı', en: 'Product page and short video ad', az: 'Məhsul səhifəsi və qısa video reklamı', ar: 'صفحة المنتج وإعلان فيديو قصير' },
      alt: { tr: 'Gri tişörtlü bir kadın pencere önünde küçük turuncu güneş kremi tüpünü yüzünün yanında tutup kameraya konuşuyor, sonra tüpü bez bir keseye koyuyor.', en: 'A woman in a grey T-shirt by a window holds a small orange sunscreen tube next to her face, talks to the camera and then puts it in a cloth pouch.', az: 'Boz köynəkli qadın pəncərənin qarşısında kiçik narıncı günəş kremi tübünü üzünün yanında tutub kameraya danışır, sonra onu parça kisəyə qoyur.', ar: 'امرأة بقميص رمادي أمام النافذة تمسك أنبوب واقي شمس برتقاليًا صغيرًا بجانب وجهها وتتحدث إلى الكاميرا ثم تضعه في كيس قماشي.' },
    }),
    // Hidden, kept for the panel: the phone in the picture and the label face different ways.
    base('concept-cleova-table', TABLE_FILM, {
      visible: false,
      captions: split(TABLE_CUES), focus: { mobile: [56, 36], desktop: [56, 36] }, note: CLEOVA,
      name: { tr: 'Masa başında', en: 'At the table', az: 'Masa arxasında', ar: 'على الطاولة' },
      format: { tr: 'Çekim anı', en: 'While filming', az: 'Çəkiliş anı', ar: 'أثناء التصوير' },
      idea: { tr: 'Çekim düzenini de kadraja alıyor, etiketi kameraya yaklaştırarak okutuyoruz.', en: 'We keep the filming set-up in the picture and bring the label close enough to read.', az: 'Çəkiliş düzənini də kadra alır, etiketi kameraya yaxınlaşdırıb oxuduruq.', ar: 'نُبقي معدّات التصوير داخل الصورة ونقرّب الملصق حتى يُقرأ.' },
      use: { tr: 'Hikâye ve kamera arkası paylaşımı', en: 'Stories and behind-the-scenes posts', az: 'Hekayə və kamera arxası paylaşımı', ar: 'القصص ومنشورات خلف الكاميرا' },
      alt: { tr: 'Yeşil kazaklı, kızıl saçlı bir kadın ahşap masada, üçayaktaki telefonun karşısında turuncu güneş kremi tüpünü kameraya doğru uzatıyor.', en: 'A woman with red hair and a green jumper sits at a wooden table in front of a phone on a tripod and holds an orange sunscreen tube out to the camera.', az: 'Yaşıl sviterli, kürən saçlı qadın taxta masada, üçayaqdakı telefonun qarşısında narıncı günəş kremi tübünü kameraya uzadır.', ar: 'امرأة بشعر أحمر وكنزة خضراء تجلس إلى طاولة خشبية أمام هاتف على حامل وتمدّ أنبوب واقي الشمس البرتقالي نحو الكاميرا.' },
    }),
    // The films before the Cleova series: off the site, kept for an editor who wants them back.
    base('concept-bag', BAG_FILM, {
      visible: false,
      captions: split(BAG_CUES), focus: { mobile: [50, 30], desktop: [50, 30] },
      name: { tr: 'Mini çanta', en: 'Mini bag', az: 'Mini çanta', ar: 'حقيبة صغيرة' },
      idea: { tr: 'Gözlük ve anahtarın çantada nasıl durduğunu gösteriyoruz.', en: 'We show how sunglasses and keys sit in the bag.', az: 'Eynək və açarların çantada necə durduğunu göstəririk.', ar: 'نُظهر كيف توضع النظارة والمفاتيح في الحقيبة.' },
      use: { tr: 'Ürün sayfası ve kısa video reklamı', en: 'Product page and short video ad', az: 'Məhsul səhifəsi və qısa video reklamı', ar: 'صفحة المنتج وإعلان فيديو قصير' },
      format: { tr: 'Ürün demosu', en: 'Product demo', az: 'Məhsul nümayişi', ar: 'عرض منتج' },
      alt: { tr: 'Mavi tişörtlü bir üretici sokakta küçük yeşil çantasını kameraya gösterip gözlüğünü ve anahtarlarını içine koyuyor.', en: 'A creator in a blue shirt shows his small green bag to the camera on the street and puts his sunglasses and keys in.', az: 'Mavi köynəkli kreator küçədə kiçik yaşıl çantasını kameraya göstərib eynəyini və açarlarını içinə qoyur.', ar: 'صانع محتوى بقميص أزرق يُري الكاميرا حقيبته الخضراء الصغيرة في الشارع ويضع فيها نظارته ومفاتيحه.' },
    }),
    base('concept-coffee', COFFEE_FILM, {
      visible: false,
      captions: split(COFFEE_CUES), focus: { mobile: [50, 30], desktop: [50, 30] },
      name: { tr: 'Kavra', en: 'Kavra', az: 'Kavra', ar: 'Kavra' },
      idea: { tr: 'Kahveyi mutfakta, buzlu bardağa dökülürken gösteriyoruz.', en: 'We show the coffee in a kitchen, as it is poured over ice.', az: 'Qəhvəni mətbəxdə, buzlu stəkana süzülərkən göstəririk.', ar: 'نعرض القهوة في مطبخ وهي تُصبّ فوق الثلج.' },
      use: { tr: 'Reels ve TikTok', en: 'Reels and TikTok', az: 'Reels və TikTok', ar: 'Reels وTikTok' },
      note: { tr: 'Kavra, Yoca’nın bu çalışma için tasarladığı konsept markadır.', en: 'Kavra is a concept brand that Yoca designed for this work.', az: 'Kavra Yoca-nın bu iş üçün hazırladığı konsept brenddir.', ar: 'Kavra علامة تصوّرية صمّمتها Yoca لهذا العمل.' },
      format: { tr: 'Buzlu kahve', en: 'Iced coffee', az: 'Buzlu qəhvə', ar: 'قهوة مثلّجة' },
      alt: { tr: 'Gözlüklü bir üretici mutfağında kahve paketini yüzünün yanında tutuyor, kameraya konuşup buzlu bardağa kahve döküyor.', en: 'A creator with glasses holds a coffee pack next to her face in her kitchen, talks to the camera and pours coffee over ice.', az: 'Eynəkli kreator mətbəxində qəhvə paketini üzünün yanında tutub kameraya danışır və buzlu stəkana qəhvə süzür.', ar: 'صانعة محتوى بنظارة تمسك عبوة القهوة بجانب وجهها في مطبخها وتتحدث إلى الكاميرا وتصبّ القهوة فوق الثلج.' },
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
    name: loc(v.name, 120), format: loc(v.format, 60), note: loc(v.note, 200), idea: loc(v.idea, 300), use: loc(v.use, 120), alt: loc(v.alt, 400), focus: { mobile: point(focus.mobile), desktop: point(focus.desktop) }, captions,
  };
}

/** One picture of the agency pages; anything that cannot be read becomes the built-in one. */
function photo(v: unknown, slot: PhotoSlot): Photo {
  const own = BUILT_IN_PHOTOS[slot];
  if (!isObj(v)) return own;
  const id = str(v.id, 80);
  const src = str(v.src, 200);
  const known = (one: string) => isShippedPhoto(one) || (mediaFile(one) !== null && !/\.(mp4|webm)$/.test(one));
  if (!/^[a-z0-9-]{1,80}$/.test(id) || !known(src)) return own;
  const focus = isObj(v.focus) ? v.focus : {};
  return { id, kind: v.kind === 'concept' ? 'concept' : 'real', src, small: known(str(v.small, 200)) ? str(v.small, 200) : '', width: Math.round(num(v.width, 1, 8000, 1600)), height: Math.round(num(v.height, 1, 8000, 1200)), alt: loc(v.alt, 400), focus: { mobile: point(focus.mobile), desktop: point(focus.desktop) }, origin: str(v.origin, 300) };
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
    photos: Object.fromEntries(PHOTO_SLOTS.map((slot) => [slot, photo(isObj(v.photos) ? v.photos[slot] : null, slot)])) as Photos,
    examples: Array.isArray(v.examples) ? v.examples.slice(0, MAX_EXAMPLES).map(film).filter((f): f is SiteFilm => f !== null) : [],
  };
}

export const allFilms = (doc: SiteDoc): SiteFilm[] => [...SLOTS.map((slot) => doc.films[slot]), ...doc.examples].filter((f): f is SiteFilm => f !== null);

// ── What visitors get ───────────────────────────────────────────────
/** A picture as visitors get it: without the note about its origin. */
export type PublicPhoto = Omit<Photo, 'origin'>;
export interface PublicSite { photos: Record<PhotoSlot, PublicPhoto>; /** Real, permitted films: the projects. Usually none. */ works: SiteFilm[] }

export const samePair = (room: SiteFilm | null, phone: SiteFilm | null) => Boolean(room && phone && room.visible && phone.visible && room.shoot && room.shoot === phone.shoot && room.kind === phone.kind);

/** Hidden films, concept films and anything without a valid permission never leave the server. */
export function publicSite(doc: SiteDoc, blocked: string[] = []): PublicSite {
  const seen = new Set<string>();
  return {
    photos: Object.fromEntries(PHOTO_SLOTS.map((slot) => {
      const { origin: _origin, ...one } = blocked.includes(doc.photos[slot].id) ? BUILT_IN_PHOTOS[slot] : doc.photos[slot];
      return [slot, one];
    })) as PublicSite['photos'],
    works: allFilms(doc).filter((f) => f.kind === 'real' && f.visible && !blocked.includes(f.id) && !seen.has(f.id) && Boolean(seen.add(f.id))),
  };
}

/** First frame in every size there is: films that ship with the code have more, an uploaded one has its cover and the lighter one made with it. */
const shipped = (film: SiteFilm) => /^\/creators\/film\/(bag|coffee|cleova-[a-z]+)\.webp$/.test(film.poster);
const cut = (film: SiteFilm, name: string) => film.poster.replace('.webp', `-${name}.webp`);
export const posterSet = (film: SiteFilm) => {
  if (!film.small) return undefined;
  const middle = shipped(film) ? `${cut(film, '560')} 560w, ` : '';
  return `${middle}${film.small === cut(film, '560') ? '' : `${film.small} 800w, `}${film.poster} ${film.width}w`;
};
export const thumbnail = (film: SiteFilm) => (shipped(film) ? cut(film, '240') : film.small || film.poster);
const SERIES = 'concept-cleova-';
/** A telling moment of the film, 4:5; an uploaded film shows its cover. */
export const stillOf = (film: SiteFilm) => (film.id.startsWith(SERIES) && shipped(film) ? cut(film, 'still') : film.small || film.poster);
/** Do these films tell one and the same product? Only then does the page say so. */
export const oneProduct = (films: SiteFilm[]) => films.length > 1 && films.every((film) => film.id.startsWith(SERIES));

/** Does the public site show this file right now? */
export function showsFile(site: PublicSite, name: string) {
  const path = MEDIA_ROUTE + name;
  return Object.values(site.photos).some((p) => [p.src, p.small].includes(path)) || site.works.some((f) => [f.src, f.poster, f.small].includes(path));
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
const NAMES: Record<Slot, string> = { opening: 'Öne çıkan film', phone: 'Yayına hazır (telefon)', room: 'Kamera arkası' };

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
  for (const slot of PHOTO_SLOTS) {
    const p = doc.photos[slot];
    const empty = LOCALES.filter((l) => !p.alt[l]);
    if (empty.includes('tr')) out.push({ film: p.id, text: `${PHOTO_TEXT[slot][0]}: fotoğrafın Türkçe alternatif açıklaması yok.`, stop: true });
    else if (empty.length) out.push({ film: p.id, text: `${PHOTO_TEXT[slot][0]}: alternatif açıklama ${empty.join(', ').toUpperCase()} dilinde yok, Türkçesi görünecek.`, stop: false });
    if (!p.origin) out.push({ film: p.id, text: `${PHOTO_TEXT[slot][0]}: fotoğrafın kaynağı yazılmadı.`, stop: true });
  }
  const ids = [...allFilms(doc).map((f) => f.id), ...PHOTO_SLOTS.map((slot) => doc.photos[slot].id)];
  if (new Set(ids).size !== ids.length) out.push({ film: '', text: 'İki kayıt aynı kimliği taşıyor.', stop: true });
  return out;
}

// ── Editor changes that carry a rule ────────────────────────────────
export interface NewVideo { id: string; src: string; width: number; height: number }
/** A new video starts as "real, hidden": its text is kept, what belonged to the old picture is not. */
export function replaceVideo(old: SiteFilm | null, video: NewVideo): SiteFilm {
  return { ...(old ?? base(video.id, BAG_FILM, {})), id: video.id, src: video.src, width: video.width, height: video.height, kind: 'real', visible: false, shoot: '', sound: true, poster: '', small: '', focus: { mobile: [50, 50], desktop: [50, 50] }, captions: { tr: [], en: [], az: [], ar: [] } };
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
