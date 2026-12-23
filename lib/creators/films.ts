import type { Locale } from '@/types';

/**
 * Yoca Creators — the films of the public site (V3) and their captions.
 * People and scenes are made with AI from concept stills; the sunscreen is
 * Cleova's real product (docs/creators/ASSET-BRIEF.md). Every film is labelled
 * on the page. Times are seconds; the words are what is said in Turkish.
 */
export interface Cue { from: number; to: number; text: Record<Locale, string> }
export interface FilmSource { src: string; poster: string; width: number; height: number; /** Smaller first frame for phones. */ small?: string }

const dir = '/creators/film/';
/** Which first frame a screen gets: the same words for the picture and its preload. Phones get the light one; the film follows at full size. */
export const FRAME_SIZES = '(min-width: 1024px) 46vw, 66vw';
export const frames = (film: FilmSource) => (film.small ? `${film.small} 800w, ${film.poster} ${film.width}w` : undefined);

export const HERO_FILM: FilmSource = { src: `${dir}opening.mp4`, poster: `${dir}opening.webp`, small: `${dir}opening-800.webp`, width: 1080, height: 1920 };
export const ROOM_FILM: FilmSource = { src: `${dir}room.mp4`, poster: `${dir}room.webp`, width: 1920, height: 1080 };
export const PHONE_FILM: FilmSource = { src: `${dir}phone.mp4`, poster: `${dir}phone.webp`, width: 1080, height: 1920 };
export const BAG_FILM: FilmSource = { src: `${dir}bag.mp4`, poster: `${dir}bag.webp`, width: 1080, height: 1920 };
export const COFFEE_FILM: FilmSource = { src: `${dir}coffee.mp4`, poster: `${dir}coffee.webp`, width: 1080, height: 1920 };

export const HERO_CUES: Cue[] = [
  { from: 0, to: 2.5, text: { tr: 'Güneş kreminde ilk neye bakıyorsun?', en: 'What do you check first in a sunscreen?', az: 'Günəş kremində ilk nəyə baxırsan?', ar: 'ما أول ما تنظرين إليه في واقي الشمس؟' } },
  { from: 2.7, to: 3.6, text: { tr: 'Ben dokusuna.', en: 'For me, it is the texture.', az: 'Mən teksturasına.', ar: 'أنا أنظر إلى قوامه.' } },
  { from: 3.6, to: 7.2, text: { tr: 'Bak, şu kadarını elimin üstüne alıyorum.', en: 'Look, I put this much on the back of my hand.', az: 'Bax, bu qədərini əlimin üstünə götürürəm.', ar: 'انظري، أضع هذا القدر على ظهر يدي.' } },
  { from: 7.2, to: 9.5, text: { tr: 'Yayınca böyle görünüyor.', en: 'This is how it looks once it is spread.', az: 'Yayanda belə görünür.', ar: 'هكذا يبدو بعد توزيعه.' } },
  { from: 9.5, to: 12, text: { tr: 'Bu da Cleova’nın güneş kremi.', en: 'And this is Cleova’s sunscreen.', az: 'Bu da Cleova’nın günəş kremi.', ar: 'وهذا واقي الشمس من Cleova.' } },
];
export const PHONE_CUES: Cue[] = [
  { from: 0, to: 3.6, text: { tr: 'Bak, şu kadarını elimin üstüne alıyorum.', en: 'Look, I put this much on the back of my hand.', az: 'Bax, bu qədərini əlimin üstünə götürürəm.', ar: 'انظري، أضع هذا القدر على ظهر يدي.' } },
  { from: 3.6, to: 6, text: { tr: 'Yayınca böyle görünüyor.', en: 'This is how it looks once it is spread.', az: 'Yayanda belə görünür.', ar: 'هكذا يبدو بعد توزيعه.' } },
];
export const BAG_CUES: Cue[] = [
  { from: 0, to: 3.1, text: { tr: 'Şu küçücük çantaya neler sığıyor, göstereyim.', en: 'Let me show you what fits in this tiny bag.', az: 'Bu balaca çantaya nələr sığır, göstərim.', ar: 'دعوني أريكم ماذا تتّسع هذه الحقيبة الصغيرة.' } },
];
export const COFFEE_CUES: Cue[] = [
  { from: 0, to: 3.4, text: { tr: 'Buzlu kahvemi bugün böyle hazırlıyorum.', en: 'This is how I am making my iced coffee today.', az: 'Buzlu qəhvəmi bu gün belə hazırlayıram.', ar: 'هكذا أحضّر قهوتي المثلّجة اليوم.' } },
];

/** The same moments in both angles, in seconds: [phone, room]. Tube lifted, finger on the cream, spread, hand to the light. */
const MARKS: Array<[number, number]> = [[0, 0], [0.5, 1.5], [1.25, 2.75], [3.25, 4.25], [4.25, 4.9], [6, 6]];
export function sameMoment(time: number, from: 'phone' | 'room') {
  const [a, b] = from === 'phone' ? [0, 1] : [1, 0];
  const next = Math.max(1, MARKS.findIndex((mark) => mark[a] >= time));
  const [m, n] = [MARKS[next - 1], MARKS[next]];
  return m[b] + ((Math.min(time, n[a]) - m[a]) / (n[a] - m[a])) * (n[b] - m[b]);
}
