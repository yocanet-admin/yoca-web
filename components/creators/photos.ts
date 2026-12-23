/**
 * Yoca Creators — photographs of the V2 campaign (public/creators/photos, made
 * with ChatGPT on 23 December 2026; see docs/creators/ASSET-BRIEF.md). They are
 * concept work: no real person, client or product, and labelled so on the page.
 */
export const HERO_WIDE = '/creators/photos/hero-wide.webp';
export const HERO_TALL = '/creators/photos/hero-tall.webp';
export const BEHIND = '/creators/photos/behind.webp';
export const FINISHED = '/creators/photos/finished.webp';
export const STREET = '/creators/photos/street.webp';
export const STUDIO = '/creators/photos/studio.webp';

/** The tall picture is used up to this width / height ratio, in the hero and in the passage alike. */
export const TALL_QUERY = '(max-aspect-ratio: 4/5)';
/** object-position of the hero pictures: the passage has to end on the very same frame. */
export const WIDE_POSITION: [number, number] = [0.62, 0.3];
export const TALL_POSITION: [number, number] = [0.5, 0.22];
