/** Arithmetic of the scroll-driven opening: every beat is a stretch of one number. */
export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
/** Where v stands between a and b, 0–1. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a || 1));
/** Slow start and end: the faces hold still before the picture begins to close. */
export const settle = (t: number) => (t < 0.5 ? 0.5 * (2 * t) ** 2.4 : 1 - 0.5 * (2 - 2 * t) ** 2.4);

/** The picture is at its place in the sheet at this share of the way; the rest belongs to line and names. */
export const LANDED = 0.8;
/** Between the frames of the sheet (creators.css, .cr-sheet gap). */
export const GAP = 20;

export interface Box { x: number; y: number; w: number; h: number }

/**
 * The window of the cover on its way to its cell. It moves on the screen, not with
 * the page: from the middle straight to where the cell will be when it lands there.
 * landed: how far the page has scrolled at that moment.
 */
export function windowAt(p: number, page: { w: number; h: number; view: number; seen: number; landed: number }, cell: Box): Box {
  const u = settle(clamp(p / LANDED));
  const h = mix(page.h, cell.h, u);
  const top = mix((page.view - h) / 2, cell.y - page.landed, u);
  return { x: mix(0, cell.x, u), w: mix(page.w, cell.w, u), h, y: u >= 1 ? cell.y : page.seen + top };
}

/**
 * A side frame fills exactly the opening beside the cover: its inner edge stays at
 * the cover's edge, the mask grows outwards. Same height and axis as the cover,
 * scaled as a whole. Returned: translate, scale and what the mask still hides (own units).
 */
export function sideAt(main: Box, cell: Box, own: Box) {
  const k = main.h / cell.h;
  const before = own.x < cell.x;
  const inner = before ? main.x - GAP : main.x + main.w + GAP;
  const room = Math.min(own.w * k, Math.max(0, before ? inner - own.x : own.x + own.w - inner));
  return { x: (before ? inner - own.w * k : inner) - own.x, y: main.y - own.y, k, hidden: own.w - room / k, before };
}
