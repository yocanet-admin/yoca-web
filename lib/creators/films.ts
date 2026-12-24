import clock from '@/lib/creators/flow.json';
import type { Locale } from '@/types';

/**
 * Yoca Creators — the films that ship with the code (lib/creators/site.ts builds
 * the first media document from them) and their captions.
 * The opening film is a 3D animation around two concept films; the people in
 * those are made with AI (docs/creators/ASSET-BRIEF.md). Every film is labelled
 * on the page. Times are seconds.
 */
export interface Cue { from: number; to: number; text: Record<Locale, string> }
export interface FilmSource { src: string; poster: string; width: number; height: number; /** Smaller first frame for phones. */ small?: string }

const dir = '/creators/film/';
export const HERO_FILM: FilmSource = { src: `${dir}story.mp4`, poster: `${dir}story.webp`, small: `${dir}story-800.webp`, width: 1080, height: 1920 };
/** "How we work": one silent film in two cuts. Its clock comes from the render: when the product leaves for each step (from), a telling moment of each step (still) and when the last picture leaves (out), in seconds. */
export const FLOW = { ...clock, wide: `${dir}flow.mp4`, tall: `${dir}flow-tall.mp4`, widePoster: `${dir}flow.webp`, tallPoster: `${dir}flow-tall.webp`, /** Everything done, for visitors who want no motion. */ wideStill: `${dir}flow-still.webp`, tallStill: `${dir}flow-tall-still.webp` };
export const BAG_FILM: FilmSource = { src: `${dir}bag.mp4`, poster: `${dir}bag.webp`, small: `${dir}bag-800.webp`, width: 1080, height: 1920 };
export const COFFEE_FILM: FilmSource = { src: `${dir}coffee.mp4`, poster: `${dir}coffee.webp`, small: `${dir}coffee-800.webp`, width: 1080, height: 1920 };

/** The first two lines are spoken in the film, the last two tell what the picture shows. */
export const HERO_CUES: Cue[] = [
  { from: 0, to: 3.4, text: { tr: 'Buzlu kahvemi bugün böyle hazırlıyorum.', en: 'This is how I am making my iced coffee today.', az: 'Buzlu qəhvəmi bu gün belə hazırlayıram.', ar: 'هكذا أحضّر قهوتي المثلّجة اليوم.' } },
  { from: 3.4, to: 6.75, text: { tr: 'Şu küçücük çantaya neler sığıyor, göstereyim.', en: 'Let me show you what fits in this tiny bag.', az: 'Bu balaca çantaya nələr sığır, göstərim.', ar: 'دعوني أريكم ماذا تتّسع هذه الحقيبة الصغيرة.' } },
  { from: 6.75, to: 9.5, text: { tr: 'Marka ürününü gönderir, üretici çeker ve yayınlar.', en: 'The brand sends the product, the creator films and posts it.', az: 'Brend məhsulu göndərir, kreator çəkir və paylaşır.', ar: 'ترسل العلامة المنتج، فيصوّره صانع المحتوى وينشره.' } },
  { from: 9.5, to: 13, text: { tr: 'İkisini Yoca Creators buluşturur.', en: 'Yoca Creators brings the two together.', az: 'İkisini Yoca Creators görüşdürür.', ar: 'ويجمعهما Yoca Creators.' } },
];
export const BAG_CUES: Cue[] = [
  { from: 0, to: 3.1, text: { tr: 'Şu küçücük çantaya neler sığıyor, göstereyim.', en: 'Let me show you what fits in this tiny bag.', az: 'Bu balaca çantaya nələr sığır, göstərim.', ar: 'دعوني أريكم ماذا تتّسع هذه الحقيبة الصغيرة.' } },
];
export const COFFEE_CUES: Cue[] = [
  { from: 0, to: 3.4, text: { tr: 'Buzlu kahvemi bugün böyle hazırlıyorum.', en: 'This is how I am making my iced coffee today.', az: 'Buzlu qəhvəmi bu gün belə hazırlayıram.', ar: 'هكذا أحضّر قهوتي المثلّجة اليوم.' } },
];

