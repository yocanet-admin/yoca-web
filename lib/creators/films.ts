import clock from '@/lib/creators/flow.json';
import type { Locale } from '@/types';

/**
 * Yoca Creators — the films that ship with the code (lib/creators/site.ts builds
 * the first media document from them) and their captions.
 * The people in all of them are made with AI (docs/creators/ASSET-BRIEF.md). Every film is labelled
 * on the page. Times are seconds.
 */
export interface Cue { from: number; to: number; text: Record<Locale, string> }
export interface FilmSource { src: string; poster: string; width: number; height: number; /** Smaller first frame for phones. */ small?: string }

const dir = '/creators/film/';
/** "How we work": one silent film in two cuts. Its clock comes from the render: when the product leaves for each step (from), a telling moment of each step (still) and when the last picture leaves (out), in seconds. */
export const FLOW = { ...clock, wide: `${dir}flow.mp4`, tall: `${dir}flow-tall.mp4`, widePoster: `${dir}flow.webp`, tallPoster: `${dir}flow-tall.webp`, /** Everything done, for visitors who want no motion. */ wideStill: `${dir}flow-still.webp`, tallStill: `${dir}flow-tall-still.webp` };
/** One product, different ideas: the Cleova concept series. The third one (table) is hidden: the phone in the picture and the label face different ways. */
const cleova = (name: string): FilmSource => ({ src: `${dir}cleova-${name}.mp4`, poster: `${dir}cleova-${name}.webp`, small: `${dir}cleova-${name}-560.webp`, width: 720, height: 1280 });
export const POUCH_FILM = cleova('pouch');
export const DOOR_FILM = cleova('door');
export const TABLE_FILM = cleova('table');
/** The two films before them; hidden, kept so that an editor can show them again. */
export const BAG_FILM: FilmSource = { src: `${dir}bag.mp4`, poster: `${dir}bag.webp`, small: `${dir}bag-800.webp`, width: 1080, height: 1920 };
export const COFFEE_FILM: FilmSource = { src: `${dir}coffee.mp4`, poster: `${dir}coffee.webp`, small: `${dir}coffee-800.webp`, width: 1080, height: 1920 };

export const BAG_CUES: Cue[] = [
  { from: 0, to: 3.1, text: { tr: 'Şu küçücük çantaya neler sığıyor, göstereyim.', en: 'Let me show you what fits in this tiny bag.', az: 'Bu balaca çantaya nələr sığır, göstərim.', ar: 'دعوني أريكم ماذا تتّسع هذه الحقيبة الصغيرة.' } },
];
export const COFFEE_CUES: Cue[] = [
  { from: 0, to: 3.4, text: { tr: 'Buzlu kahvemi bugün böyle hazırlıyorum.', en: 'This is how I am making my iced coffee today.', az: 'Buzlu qəhvəmi bu gün belə hazırlayıram.', ar: 'هكذا أحضّر قهوتي المثلّجة اليوم.' } },
];
export const POUCH_CUES: Cue[] = [
  { from: 0, to: 1.95, text: { tr: 'Şuna bak, ne kadar küçük!', en: 'Look how small this is!', az: 'Buna bax, nə qədər kiçikdir!', ar: 'انظروا كم هو صغير!' } },
  { from: 2.05, to: 3.4, text: { tr: 'Elli mililitre.', en: 'Fifty millilitres.', az: 'Əlli millilitr.', ar: 'خمسون مليلترًا.' } },
  { from: 3.5, to: 5.4, text: { tr: 'Avucuma sığıyor.', en: 'It fits in my hand.', az: 'Ovcuma sığır.', ar: 'يتّسع في كفّي.' } },
  { from: 5.6, to: 7.4, text: { tr: 'Bunu çantama atıyorum.', en: 'This one goes in my bag.', az: 'Bunu çantama atıram.', ar: 'سأضعه في حقيبتي.' } },
];
export const DOOR_CUES: Cue[] = [
  { from: 0, to: 2.95, text: { tr: 'Evden çıkmadan önce üç şeye bakıyorum.', en: 'Before I leave home I check three things.', az: 'Evdən çıxmazdan əvvəl üç şeyə baxıram.', ar: 'قبل أن أخرج من البيت أتأكّد من ثلاثة أشياء.' } },
  { from: 3.18, to: 4.67, text: { tr: 'Anahtarım tamam.', en: 'Keys, yes.', az: 'Açarım var.', ar: 'المفاتيح، نعم.' } },
  { from: 4.86, to: 6.41, text: { tr: 'Gözlüğüm tamam.', en: 'Sunglasses, yes.', az: 'Eynəyim var.', ar: 'النظارة، نعم.' } },
  { from: 6.52, to: 8.31, text: { tr: 'Güneş kremim de tamam.', en: 'And my sunscreen, yes.', az: 'Günəş kremim də var.', ar: 'وواقي الشمس أيضًا.' } },
];
export const TABLE_CUES: Cue[] = [
  { from: 0, to: 2.65, text: { tr: 'Gün ışığı yeter, telefonum da karşımda.', en: 'Daylight is enough, and my phone is in front of me.', az: 'Gün işığı bəs edir, telefonum da qarşımdadır.', ar: 'ضوء النهار يكفي، وهاتفي أمامي.' } },
  { from: 2.75, to: 4.9, text: { tr: 'Etiketi kameraya doğru tutuyorum.', en: 'I hold the label towards the camera.', az: 'Etiketi kameraya tərəf tuturam.', ar: 'أوجّه الملصق نحو الكاميرا.' } },
  { from: 5.05, to: 7, text: { tr: 'Bak, rahatça okunuyor.', en: 'See, it is easy to read.', az: 'Bax, rahat oxunur.', ar: 'انظروا، يُقرأ بسهولة.' } },
];
