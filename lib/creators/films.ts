/**
 * Yoca Creators — films made for the brand in Blender (public/creators/films).
 * They stand for a content category; they are not campaign work and show no
 * real person, client or product. See docs/creators/ASSET-BRIEF.md.
 */
export type FilmKey = 'creator' | 'beauty' | 'fashion' | 'food' | 'tech' | 'gaming' | 'travel' | 'fitness';
export const FILM_GROUND: Record<FilmKey, string> = {
  creator: '#A2FF00', beauty: '#FFB3D9', fashion: '#FF4A1C', food: '#FFC93C', tech: '#2B2A28', gaming: '#7A5CFF', travel: '#9FD8FF', fitness: '#A2FF00',
};
export const filmSrc = (key: FilmKey) => ({ mp4: `/creators/films/${key}.mp4`, poster: `/creators/films/${key}.jpg` });
