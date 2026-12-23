/**
 * Yoca — the stories the live screens play (client only).
 *
 * A scene is drawn on a tiny picture (1 unit = 1 tile) and shown with the
 * slanted tiles of the logo by components/live/screen.ts. Every story is laid
 * out on an 88 × 54 stage; `env` says how far the screen reaches beyond it.
 * They are illustrations: no real interface, number, client or result.
 */

export type G = CanvasRenderingContext2D;
export type Pt = [number, number];
export interface Env { x0: number; x1: number; y0: number; y1: number; mx: number | null; my: number; tap: number; tx: number | null; ty: number | null; font: string; report: (score: number, over: boolean) => void }
export type Scene = (g: G, t: number, env: Env) => void;
export interface SceneSpec { make: () => Scene; /** Moment shown with "reduce motion". */ still: number; /** The pointer plays instead of pushing tiles aside. */ game?: boolean }

export const INK = '#F4F4F1';
export const LIME = '#A2FF00';
export const GREEN = '#40C401';
export const DEEP = '#267800';
export const GREY = '#5B616D';
export const DIM = '#2A2E37';
export const COLORS = [INK, LIME, GREEN, DEEP, GREY, DIM, '#0D0E12'];
export const BLACK = '#0D0E12';

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** 0 → 1 between two moments, eased. */
export const seg = (t: number, a: number, b: number) => {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
};
/** 0 → 1 with a small overshoot. */
export const pop = (t: number, a: number, d = 0.45) => {
  const u = clamp((t - a) / d);
  return u === 0 ? 0 : 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2;
};
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;

export const box = (g: G, x: number, y: number, w: number, h: number, c: string) => {
  if (w <= 0 || h <= 0) return;
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
};
export const ring = (g: G, x: number, y: number, w: number, h: number, s: number, c: string) => {
  box(g, x, y, w, s, c);
  box(g, x, y + h - s, w, s, c);
  box(g, x, y, s, h, c);
  box(g, x + w - s, y, s, h, c);
};
export const poly = (g: G, pts: Pt[], c: string) => {
  g.fillStyle = c;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.fill();
};
export const disc = (g: G, x: number, y: number, r: number, c: string) => {
  if (r <= 0) return;
  g.fillStyle = c;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
};
export const line = (g: G, pts: Pt[], w: number, c: string) => {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();
};
export const slab = (g: G, x: number, y: number, s: number, c: string) => poly(g, [[x + s * 0.09, y], [x + s, y], [x + s * 0.91, y + s], [x, y + s]], c);
export const heart = (g: G, x: number, y: number, s: number, c: string) =>
  poly(g, [[-5, -3], [-3, -5], [0, -2.6], [3, -5], [5, -3], [5, 0], [0, 5.6], [-5, 0]].map(([a, b]) => [x + a * s, y + b * s] as Pt), c);
export const cursor = (g: G, x: number, y: number) => {
  poly(g, [[x - 1, y - 2], [x - 1, y + 10], [x + 2, y + 8], [x + 4.4, y + 12], [x + 7, y + 11], [x + 5, y + 7], [x + 9, y + 7]], BLACK);
  poly(g, [[x, y], [x, y + 8], [x + 2.4, y + 6], [x + 4.6, y + 10], [x + 6, y + 9.4], [x + 4, y + 5.6], [x + 7, y + 5.6]], INK);
};
export const clipped = (g: G, x: number, y: number, w: number, h: number, draw: () => void) => {
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  draw();
  g.restore();
};

/** Logo geometry (viewBox 0 0 67.43 68.42): lime tile, green tile, stem. */
const MARK: Array<[Pt[], string]> = [
  [[[0, 16.09], [1.36, 0], [17.54, 0], [16.18, 16.09]], LIME],
  [[[9.31, 16.09], [25.49, 16.09], [24.13, 32.18], [7.95, 32.18]], GREEN],
  [[[50.92, 0], [67.43, 0], [42.59, 68.42], [26.18, 68.42], [33.49, 48.29], [15.43, 48.29], [16.66, 32.18], [39.56, 32.18]], INK],
];
export const mark = (g: G, x: number, y: number, s: number, off: Pt[] = [[0, 0], [0, 0], [0, 0]], stem = INK) =>
  MARK.forEach(([pts, c], i) => poly(g, pts.map(([a, b]) => [x + a * s + off[i][0], y + b * s + off[i][1]] as Pt), i === 2 ? stem : c));

export const phone = (g: G, x: number, y: number, w: number, h: number, c = INK) => {
  box(g, x, y, w, h, BLACK);
  ring(g, x, y, w, h, 1.5, c);
  box(g, x + w / 2 - 3, y + 2.6, 6, 1, c);
};

/* ── Services ─────────────────────────────────────────────────────────── */

/** Three pieces meet, become the mark, then a type and colour system, then things that carry it. */
const brand: Scene = (g, time, e) => {
  const t = time % 11;
  if (t < 4.2) {
    const a = 1 - seg(t, 0, 0.9);
    const b = 1 - seg(t, 0.35, 1.3);
    const c = 1 - seg(t, 0.8, 1.9);
    const out = seg(t, 3.6, 4.2);
    mark(g, 21.5, 5 - out * 64, 0.66, [[-70 * a, 0], [0, 62 * b], [74 * c, 0]]);
    return;
  }
  if (t < 7.6) {
    const s = t - 4.2;
    const out = seg(t, 7.1, 7.6);
    g.save();
    g.translate(0, out * 60);
    g.fillStyle = INK;
    g.font = `800 ${34}px ${e.font}`;
    clipped(g, 0, 0, 88, 36, () => {
      g.fillText('A', 6, 32 + (1 - seg(s, 0, 0.5)) * 40);
      g.fillText('a', 34, 32 + (1 - seg(s, 0.12, 0.62)) * 40);
      g.fillStyle = LIME;
      g.fillText('g', 58, 28 + (1 - seg(s, 0.24, 0.74)) * 46);
    });
    [LIME, GREEN, DEEP, INK, GREY].forEach((c, i) => {
      const lead = Math.max(0, Math.sin((s - 1.6) * 3 - i * 0.7)) * 3 * clamp(s - 1.4);
      const h = 10 * seg(s, 0.5 + i * 0.12, 0.9 + i * 0.12) + lead;
      box(g, 6 + i * 15.6, 52 - h, 13.4, h, c);
    });
    g.restore();
    return;
  }
  const s = t - 7.6;
  const out = seg(t, 10.5, 11) * 64;
  const up = (d: number) => (1 - pop(s, d, 0.6)) * 58 + out;
  // card, poster, screen: one mark everywhere
  poly(g, [[2, 14 + up(0)], [30, 14 + up(0)], [30, 32 + up(0)], [2, 32 + up(0)]], INK);
  mark(g, 10, 17.5 + up(0), 0.16, undefined, BLACK);
  box(g, 34, 4 + up(0.15), 24, 46, GREEN);
  mark(g, 38, 9 + up(0.15), 0.24, undefined, BLACK);
  box(g, 38, 35 + up(0.15), 16, 2, BLACK);
  box(g, 38, 39 + up(0.15), 11, 2, BLACK);
  phone(g, 64, 8 + up(0.3), 20, 38);
  box(g, 66, 12 + up(0.3), 16, 32, LIME);
  mark(g, 68.5, 19 + up(0.3), 0.165, undefined, BLACK);
};

/** A page is built, used and scrolled. */
const web: Scene = (g, time) => {
  const t = time % 10;
  const out = seg(t, 9.5, 10) * 60;
  const open = seg(t, 0, 0.5);
  g.save();
  g.translate(0, out);
  const h = mix(4, 50, open);
  const y = 27 - h / 2;
  box(g, 4, y, 80, h, BLACK);
  ring(g, 4, y, 80, h, 1, INK);
  box(g, 4, y, 80, 5, INK);
  [LIME, GREEN, GREY].forEach((c, i) => box(g, 6 + i * 4, y + 1.6, 2, 2, c));
  if (open > 0.98) {
    const scroll = seg(t, 5.4, 6.4) * 38;
    clipped(g, 5, 7, 78, 44, () => {
      g.translate(0, -scroll);
      box(g, 9, 12, 30 * seg(t, 0.6, 1.1), 5, INK);
      box(g, 9, 19, 24 * seg(t, 0.8, 1.3), 5, INK);
      box(g, 9, 28, 28 * seg(t, 1.2, 1.6), 1.2, GREY);
      box(g, 9, 31, 22 * seg(t, 1.3, 1.7), 1.2, GREY);
      const press = t > 4.6 && t < 4.95;
      const b = pop(t, 1.7);
      box(g, 9 + (press ? 1 : 0), 37 + (press ? 1 : 0), (press ? 16 : 18) * b, press ? 6 : 8, t > 4.6 ? GREEN : LIME);
      const w = 34 * seg(t, 1.1, 1.8);
      box(g, 45, 12, w, 33, GREEN);
      if (w > 30) {
        poly(g, [[45, 45], [57, 27], [64, 36], [72, 24], [79, 33], [79, 45]], DEEP);
        disc(g, 70, 18.5 + Math.sin(t * 1.4), 3, LIME);
      }
      [LIME, INK, GREEN].forEach((c, i) => {
        const r = (1 - seg(t, 5.9 + i * 0.16, 6.6 + i * 0.16)) * 24;
        box(g, 9 + i * 24, 53 + r, 21, 18, i === 1 && t > 8 ? LIME : c);
        box(g, 9 + i * 24, 74 + r, 15, 2, INK);
        box(g, 9 + i * 24, 78 + r, 19, 1.2, GREY);
        box(g, 9 + i * 24, 81 + r, 12, 1.2, GREY);
      });
    });
    const go = seg(t, 3.2, 4.4);
    const go2 = seg(t, 6.8, 7.8);
    if (t > 2.6) cursor(g, mix(mix(70, 20, go), 46, go2), mix(mix(48, 39, go), 25, go2));
  }
  g.restore();
};

/** Interest falls into a funnel; every drop makes the bars grow. */
const growth: Scene = (g, time) => {
  const t = time % 9;
  const out = seg(t, 8.4, 9);
  const y = out * 60;
  poly(g, [[1, 9 + y], [31, 9 + y], [19, 28 + y], [19, 36 + y], [13, 36 + y], [13, 28 + y]], DEEP);
  poly(g, [[4, 11 + y], [28, 11 + y], [17.6, 27 + y], [17.6, 34 + y], [14.4, 34 + y], [14.4, 27 + y]], BLACK);
  for (let i = 0; i < 22; i += 1) {
    const u = (t - i * 0.34) / 1.5;
    if (u <= 0 || u >= 1 || t > 8) continue;
    const start = 4 + ((i * 37) % 25);
    const fall = u * u;
    slab(g, mix(start, 15, clamp(fall * 1.9)) - 1, -6 + fall * 58, 3, i % 3 ? INK : LIME);
  }
  box(g, 36, 51 + y, 52 * seg(t, 0, 0.6), 1, GREY);
  const heights = [8, 12, 11, 17, 22, 27, 35];
  const tops: Pt[] = [];
  heights.forEach((h, i) => {
    const grow = clamp((t - 1 - i * 0.55) / 2.2);
    const v = h * seg(grow, 0, 1) + (grow >= 1 ? Math.sin(t * 3 + i) * 0.8 : 0);
    const lit = Math.abs(((t * 9) % 26) - i * 2.4) < 1.4 && t > 5.6;
    box(g, 37 + i * 7.3, 50 - v + y, 5.4, v, lit ? LIME : i === 6 ? LIME : i > 3 ? GREEN : i > 1 ? INK : GREY);
    tops.push([39.7 + i * 7.3, 42 - h + y]);
  });
  const reach = seg(t, 4.2, 6) * 6;
  const pts = tops.filter((_, i) => i <= reach);
  const n = Math.floor(reach);
  if (t > 4.2 && n < 6) pts.push([mix(tops[n][0], tops[n + 1][0], reach - n), mix(tops[n][1], tops[n + 1][1], reach - n)]);
  if (pts.length > 1) line(g, pts, 1.5, INK);
  if (pts.length > 1) disc(g, pts[pts.length - 1][0], pts[pts.length - 1][1], 2.6, LIME);
};

/** An edit suite: the picture changes on every key frame. */
const media: Scene = (g, time) => {
  const t = time % 8;
  const cut = Math.floor(t / 2);
  const u = t - cut * 2;
  const grounds = [BLACK, LIME, GREEN, INK];
  const inks = [LIME, BLACK, INK, GREEN];
  ring(g, 10, 1, 68, 39, 1, INK);
  clipped(g, 11, 2, 66, 37, () => {
    box(g, 11, 2, 66, 37, grounds[(cut + 3) % 4]);
    const w = seg(u, 0, 0.5) * 80;
    poly(g, [[11, 2], [11 + w, 2], [5 + w, 39], [11, 39]], grounds[cut]);
    const k = pop(u, 0.25, 0.6);
    const c = inks[cut];
    const cx = 44 + Math.sin(t * 1.6) * 2;
    if (cut === 0) poly(g, [[-9, -12], [13, 0], [-9, 12]].map(([a, b]) => [cx + a * k, 20.5 + b * k] as Pt), c);
    if (cut === 1) {
      disc(g, cx, 20.5, 13 * k, c);
      disc(g, cx + 5 * Math.cos(t * 4), 20.5 + 5 * Math.sin(t * 4), 5 * k, LIME);
    }
    if (cut === 2)
      for (let i = 0; i < 5; i += 1) {
        const h = (8 + 9 * Math.abs(Math.sin(t * 5 + i * 1.1))) * k;
        box(g, 26 + i * 8, 20.5 - h, 5, h * 2, i % 2 ? LIME : c);
      }
    if (cut === 3) mark(g, 44 - 12 * k, 20.5 - 12.4 * k, 0.36 * k, undefined, BLACK);
  });
  box(g, 10, 44, 68, 1, GREY);
  [GREEN, INK, LIME].forEach((c, i) => box(g, 10 + ((i * 23) % 60), 46.4 + i * 2.6, [34, 40, 18][i], 1.6, i === 1 ? GREY : c));
  for (let i = 0; i < 4; i += 1) slab(g, 9 + i * 17, 42, 4, i <= cut ? LIME : GREY);
  const x = 10 + (t / 8) * 68;
  box(g, x, 41.5, 1.2, 12.5, INK);
  poly(g, [[x - 2, 40.6], [x + 3.2, 40.6], [x + 0.6, 44]], INK);
};

/** Work comes in, is processed, checked and handed on by itself. */
const flow: Scene = (g, time) => {
  const t = time;
  const left: Pt[] = [[6, 8], [6, 27], [6, 46]];
  const hub: Pt = [40, 27];
  const right: Pt[] = [[80, 12], [80, 42]];
  const path = (a: Pt, b: Pt): Pt[] => [a, [(a[0] + b[0]) / 2, a[1]], [(a[0] + b[0]) / 2, b[1]], b];
  const at = (pts: Pt[], u: number): Pt => {
    const lens = pts.slice(1).map((p, i) => Math.abs(p[0] - pts[i][0]) + Math.abs(p[1] - pts[i][1]));
    let d = u * lens.reduce((s, l) => s + l, 0);
    for (let i = 0; i < lens.length; i += 1) {
      if (d <= lens[i] || i === lens.length - 1) {
        const k = lens[i] ? clamp(d / lens[i]) : 0;
        return [mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)];
      }
      d -= lens[i];
    }
    return pts[pts.length - 1];
  };
  const ins = left.map((p) => path(p, hub));
  const outs = right.map((p) => path(hub, p));
  [...ins, ...outs].forEach((p) => line(g, p, 1, GREY));
  const beat = t % 1.2;
  ins.forEach((p, i) => {
    const u = ((t + i * 0.8) % 2.4) / 1.7;
    if (u < 1) {
      const [x, y] = at(p, u);
      slab(g, x - 2.5, y - 2.5, 5, INK);
    }
  });
  outs.forEach((p, i) => {
    const u = ((t + i * 1.2) % 2.4) / 1.6;
    if (u < 1) {
      const [x, y] = at(p, u);
      slab(g, x - 2.5, y - 2.5, 5, LIME);
    }
  });
  left.forEach(([x, y], i) => {
    ring(g, x - 6, y - 6, 13, 12, 1.2, INK);
    box(g, x - 3, y - 2, 7, 1.2, GREY);
    box(g, x - 3, y + 1, 4 + ((i * 2) % 4), 1.2, GREY);
  });
  const s = 21 + Math.max(0, 0.3 - beat) * 9;
  box(g, hub[0] - 13, hub[1] - 13, 26, 26, BLACK);
  slab(g, hub[0] - s / 2, hub[1] - s / 2, s, LIME);
  for (let i = 0; i < 9; i += 1) {
    const on = (Math.floor(t * 7) * 5 + i * 7) % 9 < 5;
    box(g, hub[0] - 6.4 + (i % 3) * 4.6, hub[1] - 6.4 + Math.floor(i / 3) * 4.6, 3.4, 3.4, on ? BLACK : GREEN);
  }
  right.forEach(([x, y], i) => {
    const arrived = (t + i * 1.2) % 2.4;
    const k = arrived > 1.6 || arrived < 0.3 ? 1 : 0;
    box(g, x - 7, y - 7, 15, 14, k ? LIME : GREEN);
    line(g, [[x - 3.5, y], [x - 0.5, y + 3], [x + 5, y - 3.4]], 2, BLACK);
  });
};

/** An idea becomes a sketch, a product, then a family of releases. */
const product: Scene = (g, time) => {
  const t = time % 10;
  const out = seg(t, 9.4, 10) * 62;
  const spread = seg(t, 6.2, 7.2);
  const screen = (x: number, y: number, kind: number, full: number) => {
    phone(g, x, y, 26, 48);
    clipped(g, x + 2, y + 5, 22, 41, () => {
      const c = (solid: string) => (full > 0.5 ? solid : GREY);
      const wire = full <= 0.5;
      const put = (bx: number, by: number, w: number, h: number, col: string, d: number) => {
        const k = seg(t, 1.5 + d, 1.9 + d);
        if (kind === 0 && k === 0) return;
        const ww = kind === 0 ? w * k : w;
        if (wire) ring(g, x + bx, y + by, ww, h, 1, INK);
        else box(g, x + bx, y + by, ww, h, c(col));
      };
      if (kind === 0) {
        put(4, 8, 18, 13, GREEN, 0);
        put(4, 24, 13, 4, INK, 0.25);
        put(4, 31, 8, 8, GREY, 0.45);
        put(14, 31, 8, 8, GREY, 0.6);
        put(4, 41, 18, 4, LIME, 0.8);
      } else if (kind === 1) {
        [6, 10, 8, 14, 18].forEach((h, i) => box(g, x + 4 + i * 3.8, y + 27 - h - Math.sin(t * 3 + i), 2.8, h + Math.sin(t * 3 + i), i === 4 ? LIME : GREEN));
        [0, 1, 2].forEach((i) => box(g, x + 4, y + 31 + i * 5, 18 - i * 3, 3, i ? GREY : INK));
      } else {
        disc(g, x + 13, y + 18, 8, LIME);
        disc(g, x + 13, y + 18, 4 + Math.sin(t * 4), BLACK);
        [0, 1, 2].forEach((i) => box(g, x + 4 + i * 6.4, y + 31, 5, 12, i === Math.floor(t * 2) % 3 ? LIME : GREEN));
      }
    });
  };
  g.save();
  g.translate(0, out);
  if (t < 1.3) {
    const r = 5 * pop(t, 0.1, 0.5) + Math.sin(t * 9) * 0.7;
    disc(g, 44, 27, Math.max(0, r + seg(t, 0.8, 1.3) * 8), LIME);
  } else {
    if (spread > 0) {
      screen(mix(31, 1, spread), 3, 1, 1);
      screen(mix(31, 61, spread), 3, 2, 1);
    }
    screen(31, 3 + (1 - pop(t, 1.25, 0.5)) * 6, 0, seg(t, 3.8, 4.4));
    if (t > 3.6 && t < 4.7) box(g, 28, mix(1, 53, seg(t, 3.6, 4.7)), 32, 1.2, LIME);
  }
  g.restore();
};

/** A feed of creator videos: swipe, watch, react. */
const creator: Scene = (g, time) => {
  const t = time % 9;
  const cut = Math.floor(t / 3);
  const u = t - cut * 3;
  const slide = seg(u, 2.5, 3);
  const video = (i: number, y: number) => {
    const k = ((i % 3) + 3) % 3;
    box(g, 30, y, 28, 44, [GREEN, LIME, INK][k]);
    const bob = Math.sin(time * 5) * 0.8;
    if (k === 0) {
      // someone holding a product up to the camera
      disc(g, 40, y + 17 + bob, 5.4, BLACK);
      poly(g, [[31, y + 44], [33, y + 28 + bob], [47, y + 28 + bob], [50, y + 44]], BLACK);
      line(g, [[46, y + 33], [51, y + 24 + bob * 2]], 3, BLACK);
      box(g, 48.4, y + 13 + bob * 2, 6, 10, LIME);
      box(g, 50, y + 10.6 + bob * 2, 3, 2, INK);
    } else if (k === 1) {
      // unboxing
      const o = seg((time * 0.7) % 2, 0.2, 0.9);
      box(g, 35, y + 23, 18, 14, BLACK);
      poly(g, [[35, y + 23], [44, y + 23], [41 - o * 5, y + 20 - o * 5], [32 - o * 3, y + 20 - o * 2]], DEEP);
      poly(g, [[53, y + 23], [44, y + 23], [47 + o * 5, y + 20 - o * 5], [56 + o * 3, y + 20 - o * 2]], DEEP);
      disc(g, 44, y + 23 - o * 12, 4 * o, INK);
    } else {
      // before | after
      const x = 44 + Math.sin(time * 2) * 8;
      box(g, 30, y, x - 30, 44, GREY);
      disc(g, 44, y + 20, 8, GREEN);
      clipped(g, 30, y, x - 30, 44, () => disc(g, 44, y + 20, 8, BLACK));
      box(g, x - 0.7, y, 1.4, 44, BLACK);
    }
    box(g, 32, y + 39, 13, 1.6, k === 0 ? INK : BLACK);
    box(g, 32, y + 41.6, 9, 1.2, k === 0 ? INK : BLACK);
  };
  phone(g, 28, 0, 32, 54);
  clipped(g, 30, 5, 28, 44, () => {
    video(cut, 5 - slide * 44);
    video(cut + 1, 49 - slide * 44);
  });
  box(g, 31, 50.4, 26, 1, GREY);
  box(g, 31, 50.4, 26 * clamp(u / 2.5), 1, LIME);
  for (let i = 0; i < 7; i += 1) {
    const v = ((time * 0.42 + i / 7) % 1);
    heart(g, 70 + Math.sin(v * 7 + i * 2) * 5 + (i % 3) * 2, 50 - v * 56, 0.35 + 0.55 * Math.sin(v * Math.PI), i % 3 === 0 ? INK : i % 2 ? LIME : GREEN);
  }
  [0, 1, 2].forEach((i) => {
    const k = pop(u, 0.4 + i * 0.6) * (1 - seg(u, 2.5, 2.9));
    if (k <= 0) return;
    const w = [18, 22, 15][i] * k;
    const y = 8 + i * 14;
    box(g, 24 - w, y, w, 9, i === cut ? LIME : INK);
    if (k > 0.9) {
      poly(g, [[20, y + 9], [24, y + 9], [24, y + 12]], i === cut ? LIME : INK);
      box(g, 27 - w, y + 2.4, w - 6, 1.4, BLACK);
      box(g, 27 - w, y + 5.2, w - 10, 1.4, BLACK);
    }
  });
};

/* ── Products ─────────────────────────────────────────────────────────── */

/** Scan → menu → order. The code is a pattern, it leads nowhere. */
const serve: Scene = (g, time) => {
  const t = time % 9;
  const out = seg(t, 8.5, 9) * 62;
  g.save();
  g.translate(0, out);
  const n = 15;
  const c = 2.6;
  const qx = mix(24, 2, seg(t, 2.4, 3.1));
  const qy = 7;
  box(g, qx - 2.5, qy - 2.5, n * c + 5, n * c + 5, INK);
  for (let y = 0; y < n; y += 1)
    for (let x = 0; x < n; x += 1) {
      const eye = (x < 5 && y < 5) || (x > 9 && y < 5) || (x < 5 && y > 9);
      if (eye) continue;
      const on = (x * 7 + y * 13 + x * y * 3) % 5 < 2;
      const show = t * 24 > (x + y) * 0.9;
      if (on && show) box(g, qx + x * c, qy + y * c, c, c, (x + y) % 7 === 0 ? GREEN : BLACK);
    }
  ([[0, 0], [10, 0], [0, 10]] as Pt[]).forEach(([x, y]) => {
    box(g, qx + x * c, qy + y * c, 5 * c, 5 * c, BLACK);
    box(g, qx + (x + 1) * c, qy + (y + 1) * c, 3 * c, 3 * c, INK);
    box(g, qx + (x + 1.7) * c, qy + (y + 1.7) * c, 1.6 * c, 1.6 * c, GREEN);
  });
  if (t > 1 && t < 2.4) box(g, qx - 5, qy - 3 + Math.abs(Math.sin((t - 1) * 2.25)) * 43, 49, 1.8, LIME);
  const inn = pop(t, 2.8, 0.6);
  if (t > 2.8) {
    const y = (1 - inn) * 56;
    phone(g, 52, y, 32, 54);
    [0, 1, 2].forEach((i) => {
      const k = seg(t, 3.4 + i * 0.25, 3.8 + i * 0.25);
      const yy = y + 7 + i * 12;
      const chosen = i === 1 && t > 5;
      if (chosen) box(g, 54, yy - 1.4, 28, 11.6, LIME);
      if (k > 0) {
        box(g, 56, yy, 9 * k, 9, [GREEN, chosen ? BLACK : LIME, DEEP][i]);
        disc(g, 60.5, yy + 4.5, 2.6 * k, INK);
        box(g, 67, yy + 1, 13 * k, 2, chosen ? BLACK : INK);
        box(g, 67, yy + 5, 8 * k, 1.4, chosen ? BLACK : GREY);
      }
    });
    const done = pop(t, 6.4, 0.5);
    box(g, 55, y + 44, 26, 6, t > 6.2 ? GREEN : GREY);
    if (done > 0) {
      disc(g, 68, y + 27, 13 * done, GREEN);
      if (done > 0.8) line(g, [[61, y + 27], [66, y + 32], [75, y + 21]], 3, INK);
    }
    if (t < 6.4) cursor(g, mix(80, 72, seg(t, 4.2, 5)), y + mix(50, mix(24, 46, seg(t, 5.4, 6.1)), seg(t, 4.2, 5)));
  }
  g.restore();
};

/** A passing move that ends in the net. */
const kick: Scene = (g, time, e) => {
  const t = time % 8;
  const L = Math.max(-14, e.x0 + 2);
  const R = Math.min(102, e.x1 - 2);
  const W = R - L;
  for (let i = 0; i < 6; i += 1) if (i % 2) box(g, L + (W / 6) * i, 2, W / 6, 50, DIM);
  ring(g, L, 2, W, 50, 1, GREEN);
  const m = (L + R) / 2;
  box(g, m - 0.5, 2, 1, 50, GREEN);
  g.strokeStyle = GREEN;
  g.lineWidth = 1;
  g.beginPath();
  g.arc(m, 27, 8, 0, Math.PI * 2);
  g.stroke();
  ring(g, L, 14, 12, 26, 1, GREEN);
  ring(g, R - 12, 14, 12, 26, 1, GREEN);
  box(g, R - 2, 20, 3, 14, INK);
  const X = (f: number) => L + W * f;
  const sway = (i: number): Pt => [Math.sin(time * 1.3 + i * 1.7) * 1.6, Math.cos(time * 1.1 + i * 2.3) * 1.8];
  const team: Pt[] = [[0.06, 27], [0.2, 10], [0.2, 44], [0.25, 27], [0.42, 15], [0.42, 39], [0.62, 9], [0.68, 28], [0.62, 45]].map(([x, y], i) => {
    const [a, b] = i ? sway(i) : [0, 0];
    return [X(x) + a + (i > 3 ? seg(t, 1, 5) * W * 0.09 : 0), y + b] as Pt;
  });
  const rivals: Pt[] = [[0.94, 27], [0.8, 14], [0.8, 38], [0.55, 21], [0.52, 35]].map(([x, y], i) => {
    const [a, b] = sway(i + 11);
    return [X(x) + (i ? a : 0), i ? y + b : 27 + Math.sin(time * 2) * 4] as Pt;
  });
  const route = [0, 3, 5, 8, 7];
  const step = Math.min(route.length - 1, Math.floor(t / 1.15));
  const u = seg(t / 1.15 - step, 0.35, 1);
  const from = team[route[step]];
  const to = step < route.length - 1 ? team[route[step + 1]] : ([R, 23] as Pt);
  const goal = t > 5.8;
  const ball: Pt = goal ? [R - 0.5, 23] : [mix(from[0], to[0], u) + 3 * (1 - u), mix(from[1], to[1], u)];
  if (!goal) line(g, [from, to], 0.9, GREY);
  rivals.forEach(([x, y]) => slab(g, x - 2.5, y - 2.5, 5, GREY));
  team.forEach(([x, y], i) => slab(g, x - 3, y - 3, 6, i === route[step] && !goal ? LIME : INK));
  if (goal) {
    const k = t - 5.8;
    for (let i = 0; i < 26; i += 1) {
      const a = i * 2.4;
      const d = k * (9 + (i % 5) * 5);
      slab(g, R - 6 + Math.cos(a) * d - Math.abs(d) * 0.6, 26 + Math.sin(a) * d, 3 * (1 - seg(k, 1.2, 2.2)), [LIME, INK, GREEN][i % 3]);
    }
  }
  disc(g, ball[0], ball[1], 2, LIME);
};

/** A tiny runner that plays itself until someone taps. */
const makeRunner = (): Scene => {
  let last = -1;
  let y = 0;
  let v = 0;
  let x = 0;
  let seen = 0;
  let manual = -99;
  let hit = -9;
  let score = 0;
  const things: Array<{ x: number; kind: number; got?: boolean }> = [];
  return (g, time, e) => {
    if (last < 0 || time < last) {
      last = time;
      seen = e.tap;
      things.length = 0;
    }
    let dt = Math.min(0.05, time - last);
    last = time;
    const px = e.x0 + (e.x1 - e.x0) * 0.24;
    if (hit > time - 0.7) dt = 0;
    x += dt * 34;
    if (e.tap !== seen) {
      seen = e.tap;
      manual = time;
      if (y === 0) v = 80;
    }
    const auto = time - manual > 7;
    while (!things.length || things[things.length - 1].x < x + e.x1 - e.x0 + 30) {
      const from = things.length ? things[things.length - 1].x : x + 50;
      const kind = things.length % 3 === 2 ? 1 : 0;
      things.push({ x: from + 42 + ((things.length * 17) % 19), kind });
    }
    if (things.length > 60) things.splice(0, 20);
    for (const o of things) {
      const ox = o.x - x + e.x0;
      if (auto && y === 0 && ox - px > 3 && ox - px < 14) v = 80;
      if (Math.abs(ox - px) < 5 && !o.got) {
        if (o.kind && y > 7) {
          o.got = true;
          score += 1;
        }
        if (!o.kind && y < 8 && dt > 0) {
          o.got = true;
          hit = time;
          score = 0;
        }
      }
    }
    v -= dt * 195;
    y = Math.max(0, y + v * dt);
    if (y === 0 && v < 0) v = 0;
    // far hills, ground, things, player
    for (let i = -1; i < 9; i += 1) {
      const hx = e.x0 + i * 24 - ((x * 0.25) % 24);
      poly(g, [[hx, 42], [hx + 12, 24 + (Math.abs(i + Math.floor((x * 0.25) / 24)) % 3) * 4], [hx + 24, 42]], DIM);
    }
    box(g, e.x0, 43, e.x1 - e.x0, 1.4, INK);
    for (let i = 0; i < 26; i += 1) box(g, e.x0 + i * 9 - (x % 9), 46.6 + (i % 2) * 3, 4, 1.2, GREY);
    for (const o of things) {
      const ox = o.x - x + e.x0;
      if (ox < e.x0 - 8 || ox > e.x1 + 8) continue;
      if (o.kind) {
        if (!o.got) {
          disc(g, ox, 24, 3.2, LIME);
          disc(g, ox, 24, 1.3, BLACK);
        }
      } else {
        box(g, ox - 3, 34, 6, 9, GREEN);
        box(g, ox - 4, 32, 8, 3, GREEN);
      }
    }
    const blink = hit > time - 0.7 && Math.floor(time * 12) % 2 === 0;
    if (!blink) {
      const s = 9;
      slab(g, px - s / 2, 43 - s - y, s, LIME);
      box(g, px + 0.6, 45.4 - s - y, 1.8, 2.4, BLACK);
      if (y === 0) box(g, px - 3.4 + (Math.floor(time * 10) % 2) * 4, 42, 2.4, 1, GREEN);
    }
    for (let i = 0; i < 10; i += 1) slab(g, e.x1 - 6 - i * 4.4, e.y0 + 4, 3.4, i < score % 11 ? LIME : DIM);
  };
};

/** One set of blocks, many different sites. */
const hub: Scene = (g, time) => {
  const layouts: number[][][] = [
    [[0, 2, 42, 32], [45, 2, 43, 15], [45, 20, 20, 32], [68, 20, 20, 32], [0, 37, 42, 15]],
    [[0, 2, 20, 50], [23, 2, 65, 24], [23, 29, 31, 23], [57, 29, 31, 11], [57, 43, 31, 9]],
    [[30, 2, 28, 50], [0, 2, 27, 24], [0, 29, 27, 23], [61, 2, 27, 15], [61, 20, 27, 32]],
  ];
  const f = time / 2.8;
  const a = Math.floor(f) % 3;
  const u = seg(f % 1, 0.62, 1);
  layouts[a].forEach((from, i) => {
    const to = layouts[(a + 1) % 3][i];
    const [x, y, w, h] = from.map((v, k) => mix(v, to[k], u));
    const c = [GREEN, INK, LIME, GREY, DEEP][i];
    const d = i === 0 || i === 3 || i === 4 ? INK : BLACK;
    box(g, x, y, w, h, c);
    box(g, x, y, w, 2.4, BLACK);
    [0, 1, 2].forEach((k) => box(g, x + 1.4 + k * 2.6, y + 0.6, 1.3, 1.3, [LIME, GREEN, GREY][k]));
    clipped(g, x, y + 2.4, w, h - 2.4, () => {
      if (i === 0) {
        poly(g, [[x, y + h], [x + w * 0.3, y + h * 0.5], [x + w * 0.52, y + h * 0.74], [x + w * 0.78, y + h * 0.4], [x + w, y + h * 0.66], [x + w, y + h]], DEEP);
        disc(g, x + w * 0.72, y + 8 + Math.sin(time * 1.5), 3, LIME);
      }
      if (i === 1) {
        box(g, x + 3, y + 5, w * 0.6, 3, d);
        box(g, x + 3, y + 10, w * 0.42, 1.4, GREY);
        if (h > 20) box(g, x + 3, y + h - 7, 12, 4, GREEN);
      }
      if (i === 2) {
        const n = Math.max(2, Math.floor((w - 4) / 5));
        for (let k = 0; k < n; k += 1) {
          const v = (h - 10) * (0.35 + 0.5 * Math.abs(Math.sin(time * 1.3 + k)));
          box(g, x + 2 + k * 5, y + h - 2 - v, 3.4, v, BLACK);
        }
      }
      if (i === 3) for (let k = 0; k < 5; k += 1) box(g, x + 2, y + 5 + k * 4.4, (w - 5) * (k % 2 ? 0.6 : 0.95), 1.8, d);
      if (i === 4) for (let k = 0; k < 4; k += 1) disc(g, x + 6 + k * 9, y + 2 + h / 2, 3, k === Math.floor(time * 2) % 4 ? LIME : GREEN);
    });
  });
  const c1 = (time * 0.55) % (Math.PI * 2);
  cursor(g, 44 + Math.cos(c1) * 26, 25 + Math.sin(c1 * 2) * 12);
};

/** Soft shapes that melt together and follow the pointer. */
const labs: Scene = (g, t, e) => {
  const w = e.x1 - e.x0;
  const cx = (e.x0 + e.x1) / 2;
  const balls = [0, 1, 2, 3, 4].map((i) => [cx + Math.sin(t * (0.5 + i * 0.13) + i * 2.1) * w * 0.34, 27 + Math.cos(t * (0.62 + i * 0.1) + i * 1.3) * 18, 60 + i * 22]);
  if (e.mx !== null) balls.push([e.mx, e.my, 170]);
  for (let y = Math.floor(e.y0); y < e.y1; y += 1)
    for (let x = Math.floor(e.x0); x < e.x1; x += 1) {
      let s = 0;
      for (const [bx, by, r] of balls) s += r / ((x - bx) ** 2 + (y - by) ** 2 + 6);
      const c = s > 2.6 ? INK : s > 1.7 ? LIME : s > 1.15 ? GREEN : s > 0.84 ? DEEP : s > 0.66 ? DIM : '';
      if (c) box(g, x, y, 1, 1, c);
    }
};

/* ── Page openers ─────────────────────────────────────────────────────── */

/** The mark takes itself apart into a system and comes back. */
const system: Scene = (g, time) => {
  const t = time % 7;
  const u = seg(t, 1.8, 3) * (1 - seg(t, 5.2, 6.4));
  if (u < 1) {
    const d = u * 40;
    mark(g, 20.5, 3.5, 0.69, [[-d, -d], [-d * 1.3, d * 0.8], [d, d * 0.4]]);
  }
  if (u > 0.35) {
    const k = (u - 0.35) / 0.65;
    for (let i = 0; i < 12; i += 1) {
      const wave = clamp(k * 1.8 - (i % 4) * 0.12 - Math.floor(i / 4) * 0.14);
      const s = 0.21 * seg(wave, 0, 1);
      const x = 13 + (i % 4) * 21;
      const y = 9 + Math.floor(i / 3.99) * 18.4;
      if (s > 0.02) mark(g, x - 33.7 * s, y - 34 * s, s * (1 + 0.1 * Math.sin(time * 4 + i)));
    }
  }
};

/** Five products around one centre. */
const orbit: Scene = (g, t) => {
  mark(g, 44 - 11.8, 27 - 12, 0.35);
  for (let i = 0; i < 5; i += 1) {
    const a = t * 0.45 + (i / 5) * Math.PI * 2;
    const x = 44 + Math.cos(a) * 34;
    const y = 27 + Math.sin(a) * 20;
    const k = 1 + 0.12 * Math.sin(t * 2 + i);
    const s = 6 * k;
    for (let d = 0; d < 7; d += 1) {
      const b = a - 0.22 - d * 0.1;
      box(g, 44 + Math.cos(b) * 34 - 0.5, 27 + Math.sin(b) * 20 - 0.5, 1, 1, d < 3 ? GREEN : GREY);
    }
    box(g, x - s - 1, y - s - 1, s * 2 + 2, s * 2 + 2, BLACK);
    if (i === 0) {
      ring(g, x - s, y - s, s * 2, s * 2, 2, INK);
      box(g, x - 2, y - 2, 4, 4, LIME);
    } else if (i === 1) {
      disc(g, x, y, s, INK);
      slab(g, x - 2.4, y - 2.4, 5, GREEN);
    } else if (i === 2) {
      slab(g, x - s, y - s, s * 2, LIME);
      box(g, x + 1, y - 3, 2, 3, BLACK);
    } else if (i === 3) {
      box(g, x - s, y - s, s * 2, s * 2, GREEN);
      box(g, x - s, y - s, s * 2, 3, INK);
    } else {
      disc(g, x - 2, y + 1, s * 0.7, LIME);
      disc(g, x + 3, y - 2, s * 0.6, GREEN);
    }
  }
};

export const plain = (scene: Scene, still: number): SceneSpec => ({ make: () => scene, still });

export const SCENES: Record<string, SceneSpec> = {
  brand: plain(brand, 2.8),
  web: plain(web, 4),
  growth: plain(growth, 7),
  media: plain(media, 1.4),
  flow: plain(flow, 1),
  product: plain(product, 8.4),
  creator: plain(creator, 2.1),
  serve: plain(serve, 5.3),
  kick: plain(kick, 3),
  runner: { make: makeRunner, still: 0.02 },
  hub: plain(hub, 0.4),
  labs: plain(labs, 4),
  system: plain(system, 0.5),
  orbit: plain(orbit, 0.4),
};
