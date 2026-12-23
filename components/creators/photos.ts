/**
 * Yoca Creators — where the opening film stands on the first screen. The page
 * (Hero, creators.css) and the passage (gate.ts) read the same numbers: the
 * passage has to end on the very frame the page begins with.
 */
export const OPENING = '/creators/film/opening.webp';
export const PRODUCT = '/creators/film/product.webp';
/** object-position of the opening film. */
export const POSITION: [number, number] = [0.4, 0.2];
export const GROUND = '#F6F3EC';
export const BAR = 72;
/** Room for title, text and both actions under the film on a phone. */
export const WORDS = 300;

export function filmBox(w: number, h: number, rtl: boolean) {
  if (w >= 1024 && w > h) {
    const width = Math.min(w * 0.46, (h - BAR) * 0.8);
    return { x: rtl ? 0 : w - width, y: BAR, w: width, h: h - BAR };
  }
  return { x: 0, y: BAR, w, h: Math.max(280, h - BAR - WORDS) };
}
