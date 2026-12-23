import {
  BLACK, DEEP, DIM, GREEN, GREY, INK, LIME, box, clamp, clipped, cursor, disc, heart, line, mark, mix, phone, plain, poly, pop, ring, seg, slab,
  type G, type Pt, type Scene, type SceneSpec,
} from '@/components/live/scenes';

/** Yoca — one moving picture per step of "How this becomes real". */

const arc = (g: G, x: number, y: number, r: number, a: number, b: number, w: number, c: string) => {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.beginPath();
  g.arc(x, y, r, a, b);
  g.stroke();
};
const check = (g: G, x: number, y: number, s: number, c: string) => line(g, [[x - 5 * s, y], [x - 1 * s, y + 4 * s], [x + 6 * s, y - 5 * s]], 2.6 * s, c);
const loop = (t: number, d: number) => (t % d) / d;

const ICON: Record<string, Scene> = {
  target: (g, t) => {
    [25, 18, 11].forEach((r, i) => {
      disc(g, 40, 28, r, [INK, BLACK, GREEN][i]);
      if (!i) disc(g, 40, 28, r - 3, BLACK);
      if (i === 1) disc(g, 40, 28, r, DIM);
    });
    disc(g, 40, 28, 4, LIME);
    const u = seg(t % 2.6, 0.2, 0.7);
    const x = mix(96, 41, u);
    const y = mix(-20, 27, u);
    line(g, [[x, y], [x + 22, y - 18]], 2.6, INK);
    poly(g, [[x + 16, y - 18], [x + 22, y - 25], [x + 28, y - 19], [x + 21, y - 12]], LIME);
  },
  speech: (g, t) => {
    const u = t % 3.4;
    const a = pop(u, 0, 0.5);
    const b = pop(u, 0.9, 0.5);
    poly(g, [[6, 4], [6 + 48 * a, 4], [6 + 48 * a, 27], [20, 27], [12, 34], [12, 27], [6, 27]], GREEN);
    if (a > 0.9) [0, 1].forEach((i) => box(g, 12, 10 + i * 7, (i ? 22 : 34) * seg(u, 0.4 + i * 0.2, 0.8 + i * 0.2), 2.6, BLACK));
    if (b > 0) {
      poly(g, [[82 - 42 * b, 30], [82, 30], [82, 48], [76, 48], [76, 54], [68, 48], [82 - 42 * b, 48]], LIME);
      if (b > 0.9) [0, 1, 2].forEach((i) => disc(g, 52 + i * 9, 39 + Math.sin(t * 7 - i) * 1.6, 2.4, BLACK));
    }
  },
  mark: (g, t) => {
    const u = t % 3.4;
    mark(g, 21.8, 4.6, 0.66, [[-50 * (1 - seg(u, 0, 0.5)), 0], [0, 50 * (1 - seg(u, 0.2, 0.7))], [60 * (1 - seg(u, 0.4, 0.95)), 0]]);
  },
  touch: (g, t) => {
    phone(g, 30, 1, 28, 52);
    box(g, 32, 6, 24, 20, GREEN);
    mark(g, 38, 9.5, 0.18, undefined, BLACK);
    [0, 1, 2].forEach((i) => box(g, 34, 30 + i * 5, 20 - i * 4, 2, i ? GREY : INK));
    const p = t % 1.8;
    box(g, 34, 45, 20, 5, p > 0.8 && p < 1.2 ? INK : LIME);
    [0, 1].forEach((i) => {
      const r = clamp((p - 0.8 - i * 0.18) / 0.7);
      if (r > 0 && r < 1) arc(g, 46, 47, r * 26, 0, Math.PI * 2, 1.4, i ? GREEN : LIME);
    });
    cursor(g, 46, 46);
  },
  map: (g, t) => {
    ring(g, 6, 5, 76, 45, 1.2, INK);
    [[24, 5], [44, 5], [64, 5]].forEach(([x]) => box(g, x, 6, 1, 43, DIM));
    const pts: Pt[] = [[14, 42], [26, 32], [38, 38], [50, 22], [62, 28], [72, 14]];
    const u = Math.min(5, loop(t, 4) * 7);
    for (let i = 0; i < 5; i += 1) if (u > i) line(g, [pts[i], [mix(pts[i][0], pts[i + 1][0], clamp(u - i)), mix(pts[i][1], pts[i + 1][1], clamp(u - i))]], 2, GREEN);
    pts.forEach(([x, y], i) => u >= i && slab(g, x - 2.6, y - 2.6, 5.2, i === 5 ? LIME : INK));
    if (u >= 5) poly(g, [[71, 12], [71, -2], [82, 2], [73, 6]], LIME);
  },
  wire: (g, t) => {
    const u = t % 4;
    ring(g, 8, 2, 72, 50, 1.2, INK);
    ([[12, 6, 64, 6], [12, 16, 30, 18], [46, 16, 30, 4], [46, 23, 24, 3], [46, 29, 14, 5], [12, 38, 19, 10], [34, 38, 19, 10], [57, 38, 19, 10]] as number[][]).forEach(([x, y, w, h], i) => {
      const k = seg(u, i * 0.18, 0.4 + i * 0.18);
      if (k > 0) ring(g, x, y, Math.max(2, w * k), h, 1, i === 4 ? LIME : GREY);
    });
    if (u > 0.9) line(g, [[12, 16], [12 + 30 * seg(u, 0.9, 1.3), 16 + 18 * seg(u, 0.9, 1.3)]], 1, GREY);
  },
  page: (g, t) => {
    const u = t % 4;
    box(g, 8, 2, 72, 50, INK);
    const k = (i: number) => seg(u, i * 0.14, 0.4 + i * 0.14);
    box(g, 8, 2, 72 * k(0), 7, BLACK);
    box(g, 12, 13, 32 * k(1), 21, GREEN);
    poly(g, [[12, 34], [22, 34 - 13 * k(2)], [30, 34 - 6 * k(2)], [38, 34 - 15 * k(2)], [44, 34]], DEEP);
    box(g, 48, 14, 28 * k(2), 4, BLACK);
    box(g, 48, 21, 20 * k(3), 2, GREY);
    box(g, 48, 27, 15 * k(4), 7, LIME);
    [LIME, GREEN, BLACK].forEach((c, i) => box(g, 12 + i * 22, 39, 20 * k(4 + i), 9, c));
  },
  code: (g, t) => {
    box(g, 8, 3, 72, 48, DIM);
    box(g, 8, 3, 72, 5, GREY);
    const rows = [[14, 18, LIME], [18, 30, INK], [22, 22, GREEN], [22, 36, INK], [22, 14, GREEN], [18, 24, INK], [14, 10, LIME]] as Array<[number, number, string]>;
    const n = loop(t, 3.6) * 9;
    rows.forEach(([x, w, c], i) => {
      const k = clamp(n - i);
      box(g, x, 12 + i * 5.4, w * k, 2.6, c);
      if (k > 0 && k < 1) box(g, x + w * k + 1, 11.4 + i * 5.4, 1.6, 3.8, INK);
    });
    line(g, [[66, 24], [60, 30], [66, 36]], 2.2, LIME);
    line(g, [[70, 24], [76, 30], [70, 36]], 2.2, LIME);
  },
  bars: (g, t) => {
    const u = t % 4;
    box(g, 8, 50, 72, 1.4, GREY);
    [12, 18, 15, 26, 33, 42].forEach((h, i) => {
      const v = h * pop(u, i * 0.14, 0.6) + Math.sin(t * 3 + i) * 0.8;
      box(g, 10 + i * 12, 50 - v, 9, v, i === 5 ? LIME : i > 2 ? GREEN : INK);
    });
  },
  magnet: (g, t) => {
    arc(g, 24, 27, 14, Math.PI / 2, Math.PI * 1.5, 9, GREEN);
    box(g, 24, 8.5, 12, 9, GREEN);
    box(g, 24, 36.5, 12, 9, GREEN);
    box(g, 36, 8.5, 7, 9, INK);
    box(g, 36, 36.5, 7, 9, INK);
    for (let i = 0; i < 9; i += 1) {
      const u = (loop(t, 2) + i / 9) % 1;
      slab(g, mix(90, 40, u * u) - 2, mix(4 + ((i * 17) % 46), i % 2 ? 13 : 41, u * u) - 2, 5, i % 3 ? INK : LIME);
    }
  },
  click: (g, t) => {
    const p = t % 2;
    const on = p > 1;
    box(g, 12 + (on ? 1 : 0), 14 + (on ? 1 : 0), 60 - (on ? 2 : 0), 24 - (on ? 2 : 0), on ? GREEN : LIME);
    if (on) check(g, 41, 26, 1.7, INK);
    else [0, 1].forEach((i) => box(g, 24, 21 + i * 6, 36 - i * 14, 3, BLACK));
    const r = clamp((p - 1) / 0.6);
    if (r > 0 && r < 1) arc(g, 58, 34, r * 24, 0, Math.PI * 2, 1.4, INK);
    cursor(g, mix(80, 58, seg(p, 0.3, 0.95)), mix(46, 33, seg(p, 0.3, 0.95)));
  },
  sliders: (g, t) => {
    [0, 1, 2].forEach((i) => {
      const y = 11 + i * 16;
      const v = 0.5 + 0.42 * Math.sin(t * (0.9 + i * 0.3) + i * 2);
      box(g, 10, y - 1, 68, 2, GREY);
      box(g, 10, y - 1, 68 * v, 2, [LIME, GREEN, INK][i]);
      slab(g, 10 + 68 * v - 5, y - 5, 10, [LIME, GREEN, INK][i]);
    });
  },
  bulb: (g, t) => {
    const on = t % 2.4 > 0.5;
    if (on)
      for (let i = 0; i < 9; i += 1) {
        const a = Math.PI + (i / 8) * Math.PI;
        const r = 21 + Math.sin(t * 6 + i) * 1.4;
        line(g, [[44 + Math.cos(a) * r, 22 + Math.sin(a) * r], [44 + Math.cos(a) * (r + 6), 22 + Math.sin(a) * (r + 6)]], 2, GREEN);
      }
    disc(g, 44, 21, 15, on ? LIME : GREY);
    box(g, 37, 31, 14, 7, on ? LIME : GREY);
    box(g, 37, 40, 14, 3, INK);
    box(g, 37, 45, 14, 3, INK);
    box(g, 40, 49.6, 8, 2.4, INK);
    line(g, [[39, 22], [42, 27], [46, 21], [49, 27]], 1.6, BLACK);
  },
  grid: (g, t) => {
    for (let i = 0; i < 12; i += 1) {
      const u = pop(t % 3.6, i * 0.1, 0.4);
      const s = 14 * u;
      const lit = Math.floor(t * 3) % 12 === i;
      slab(g, 12 + (i % 4) * 17 + 7 - s / 2, 2 + Math.floor(i / 4) * 18 + 7 - s / 2, s, lit ? LIME : i % 3 === 0 ? GREEN : i % 3 === 1 ? INK : DEEP);
    }
  },
  camera: (g, t) => {
    const flash = t % 2.4 < 0.22;
    box(g, 12, 13, 64, 37, flash ? LIME : INK);
    box(g, 24, 6, 20, 8, flash ? LIME : INK);
    disc(g, 44, 32, 14, BLACK);
    disc(g, 44, 32, 10, GREEN);
    disc(g, 44 + Math.sin(t * 2) * 2, 32, 5, BLACK);
    disc(g, 47, 28, 2, INK);
    if (Math.floor(t * 2) % 2) disc(g, 69, 20, 2.6, LIME);
    else disc(g, 69, 20, 2.6, GREY);
  },
  sizes: (g, t) => {
    const sets = [[26, 46], [46, 46], [76, 34]];
    const f = t / 1.5;
    const a = sets[Math.floor(f) % 3];
    const b = sets[(Math.floor(f) + 1) % 3];
    const u = seg(f % 1, 0.55, 1);
    const w = mix(a[0], b[0], u);
    const h = mix(a[1], b[1], u);
    sets.forEach(([x, y]) => ring(g, 44 - x / 2, 27 - y / 2, x, y, 0.9, DIM));
    box(g, 44 - w / 2, 27 - h / 2, w, h, GREEN);
    disc(g, 44, 27 - h * 0.08, Math.min(w, h) * 0.26, LIME);
    box(g, 44 - w * 0.36, 27 + h * 0.3, w * 0.5, 3, BLACK);
    ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Pt[]).forEach(([x, y]) => slab(g, 44 + (x * w) / 2 - 2.5, 27 + (y * h) / 2 - 2.5, 5, INK));
  },
  send: (g, t) => {
    const u = t % 2.4;
    const k = seg(u, 1.1, 1.9);
    const x = k * 60 + Math.sin(t * 4) * 0.8;
    const y = -k * 44 + (u < 0.4 ? (1 - seg(u, 0, 0.4)) * 50 : 0);
    [0, 1, 2].forEach((i) => box(g, 4 + i * 5 + x * 0.6, 34 + i * 6 + y * 0.6, 14 - i * 3, 1.6, i ? GREY : GREEN));
    poly(g, [[18 + x, 28 + y], [74 + x, 4 + y], [54 + x, 48 + y], [42 + x, 36 + y]], INK);
    poly(g, [[42 + x, 36 + y], [74 + x, 4 + y], [36 + x, 32 + y]], GREEN);
    poly(g, [[36 + x, 32 + y], [42 + x, 36 + y], [38 + x, 48 + y]], LIME);
  },
  bolt: (g, t) => {
    const on = t % 1.4 < 0.9;
    const s = 1 + (t % 1.4 < 0.15 ? 0.08 : 0);
    poly(g, ([[8, -25], [-15, 5], [-2, 5], [-8, 25], [15, -6], [2, -6]] as Pt[]).map(([x, y]) => [44 + x * s, 27 + y * s] as Pt), on ? LIME : GREY);
    if (on) [-1, 1].forEach((d) => [0, 1, 2].forEach((i) => box(g, 44 + d * (25 + ((t * 20 + i * 4) % 10)) - 3, 13 + i * 13, 7, 2, GREEN)));
  },
  gear: (g, t) => {
    const gear = (x: number, y: number, r: number, a: number, c: string, n: number) => {
      for (let i = 0; i < n; i += 1) {
        const b = a + (i / n) * Math.PI * 2;
        line(g, [[x + Math.cos(b) * r * 0.7, y + Math.sin(b) * r * 0.7], [x + Math.cos(b) * (r + 4.4), y + Math.sin(b) * (r + 4.4)]], 4.4, c);
      }
      disc(g, x, y, r, c);
      disc(g, x, y, r * 0.42, BLACK);
    };
    gear(32, 30, 16, t * 0.9, INK, 9);
    gear(63, 18, 10, -t * 1.45 + 0.3, LIME, 6);
    gear(66, 44, 6, t * 2.2, GREEN, 5);
  },
  chip: (g, t) => {
    for (let i = 0; i < 5; i += 1) {
      const on = (Math.floor(t * 5) + i) % 5 < 2;
      const c = on ? LIME : GREY;
      const p = 28 + i * 8 - 1;
      box(g, p, 0, 2, 9, c);
      box(g, p, 45, 2, 9, c);
      box(g, 16, 10 + i * 8 - 1, 9, 2, c);
      box(g, 63, 10 + i * 8 - 1, 9, 2, c);
    }
    box(g, 24, 8, 40, 38, INK);
    box(g, 28, 12, 32, 30, BLACK);
    for (let i = 0; i < 16; i += 1) box(g, 32 + (i % 4) * 6.4, 14.6 + Math.floor(i / 4) * 6.4, 4.6, 4.6, (Math.floor(t * 6) * 7 + i * 5) % 16 < 7 ? LIME : i % 2 ? GREEN : DEEP);
  },
  eye: (g, t) => {
    const blink = t % 3 > 2.8 ? 0.15 : 1;
    const h = 20 * blink;
    poly(g, [[6, 27], [22, 27 - h], [44, 27 - h * 1.25], [66, 27 - h], [82, 27], [66, 27 + h], [44, 27 + h * 1.25], [22, 27 + h]], INK);
    if (blink === 1) {
      const x = 44 + Math.sin(t * 1.6) * 9;
      disc(g, x, 27, 14, GREEN);
      disc(g, x, 27, 7, BLACK);
      disc(g, x + 4, 23, 2.6, INK);
    }
  },
  question: (g, t, e) => {
    const s = 44 + Math.sin(t * 3) * 1.5;
    g.font = `800 ${s}px ${e.font}`;
    g.textAlign = 'center';
    g.fillStyle = LIME;
    g.fillText('?', 44, 43);
    g.fillStyle = GREEN;
    g.font = `800 ${22 + Math.sin(t * 2.4 + 1) * 1.5}px ${e.font}`;
    g.fillText('?', 16, 24 + Math.sin(t * 2) * 2);
    g.fillStyle = INK;
    g.fillText('?', 73, 46 + Math.sin(t * 2 + 2) * 2);
    g.textAlign = 'start';
  },
  nodes: (g, t) => {
    const n: Pt[] = [[14, 27], [36, 10], [36, 44], [60, 27], [78, 12], [78, 42]];
    const links = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]];
    links.forEach(([a, b]) => line(g, [n[a], n[b]], 1.4, GREY));
    links.forEach(([a, b], i) => {
      const u = loop(t + i * 0.3, 1.6);
      slab(g, mix(n[a][0], n[b][0], u) - 1.6, mix(n[a][1], n[b][1], u) - 1.6, 3.4, LIME);
    });
    n.forEach(([x, y], i) => slab(g, x - 5.5, y - 5.5, 11, i === 3 ? LIME : i > 3 ? GREEN : INK));
  },
  proto: (g, t) => {
    const u = t % 3.4;
    const s = seg(u, 1.4, 2) * 24 - seg(u, 3, 3.4) * 24;
    phone(g, 30, 1, 28, 52);
    clipped(g, 32, 6, 24, 44, () => {
      const A = 32 - s;
      ring(g, A + 2, 9, 20, 14, 1, INK);
      ring(g, A + 2, 27, 14, 4, 1, GREY);
      box(g, A + 2, 40, 20, 6, LIME);
      const B = 56 - s;
      disc(g, B + 12, 18, 7, GREEN);
      [0, 1, 2].forEach((i) => box(g, B + 3, 30 + i * 5, 18 - i * 4, 2.4, INK));
    });
    if (u < 1.5) cursor(g, 46, mix(58, 41, seg(u, 0.3, 1.1)));
  },
  loop: (g, t) => {
    const a = t * 1.6;
    [0, 1].forEach((i) => {
      const b = a + i * Math.PI;
      arc(g, 44, 27, 19, b, b + 2.3, 5, i ? LIME : INK);
      const c = b + 2.45;
      const x = 44 + Math.cos(c) * 19;
      const y = 27 + Math.sin(c) * 19;
      const d: Pt = [-Math.sin(c), Math.cos(c)];
      const n: Pt = [Math.cos(c), Math.sin(c)];
      poly(g, [[x + d[0] * 8, y + d[1] * 8], [x + n[0] * 7 - d[0] * 2, y + n[1] * 7 - d[1] * 2], [x - n[0] * 7 - d[0] * 2, y - n[1] * 7 - d[1] * 2]], i ? LIME : INK);
    });
    slab(g, 38, 21, 12 + Math.sin(t * 3), GREEN);
  },
  brief: (g, t) => {
    const u = t % 4;
    box(g, 24, 1, 40, 52, INK);
    poly(g, [[54, 1], [64, 1], [64, 11]], BLACK);
    poly(g, [[54, 1], [54, 11], [64, 11]], GREY);
    box(g, 29, 7, 18 * seg(u, 0, 0.4), 4, GREEN);
    [0, 1, 2].forEach((i) => {
      const k = pop(u, 0.6 + i * 0.6, 0.4);
      ring(g, 29, 17 + i * 11, 7, 7, 1.2, BLACK);
      if (k > 0.3) slab(g, 30, 18 + i * 11, 5 * k, GREEN);
      box(g, 40, 18 + i * 11, 19 * seg(u, 0.3 + i * 0.6, 0.7 + i * 0.6), 2, BLACK);
      box(g, 40, 21.6 + i * 11, 12 * seg(u, 0.4 + i * 0.6, 0.8 + i * 0.6), 1.6, GREY);
    });
  },
  person: (g, t) => {
    const bob = Math.sin(t * 3) * 0.8;
    disc(g, 44, 17 + bob, 11, INK);
    poly(g, [[20, 54], [24, 38 + bob], [34, 32 + bob], [54, 32 + bob], [64, 38 + bob], [68, 54]], INK);
    box(g, 39, 15 + bob, 2.4, 3, BLACK);
    box(g, 47, 15 + bob, 2.4, 3, BLACK);
    arc(g, 44, 19 + bob, 4.4, 0.3, Math.PI - 0.3, 1.6, BLACK);
    slab(g, 38, 41 + bob, 12, LIME);
    for (let i = 0; i < 4; i += 1) {
      const u = loop(t + i * 0.7, 2.8);
      heart(g, (i % 2 ? 76 : 11) + Math.sin(u * 6 + i) * 3, 50 - u * 52, 0.8 * Math.sin(u * Math.PI), i % 3 ? GREEN : LIME);
    }
  },
  cut: (g, t) => {
    const u = t % 3;
    const gap = 5 * seg(u, 1.1, 1.5) * (1 - seg(u, 2.6, 3));
    [0, 1].forEach((k) =>
      clipped(g, k ? 44 + gap : 0, 10, k ? 60 : 44 - gap, 34, () => {
        const d = k ? gap : -gap;
        box(g, 6 + d, 12, 76, 30, GREEN);
        for (let i = 0; i < 10; i += 1) {
          box(g, 8 + i * 7.6 + d, 14, 4, 3, BLACK);
          box(g, 8 + i * 7.6 + d, 37, 4, 3, BLACK);
        }
        [0, 1, 2, 3].forEach((i) => box(g, 9 + i * 18.4 + d, 20, 15, 14, i % 2 ? LIME : INK));
      }),
    );
    const y = mix(-6, 56, seg(u, 0.5, 1.15));
    if (u < 1.4) {
      box(g, 43, 0, 2, y, INK);
      poly(g, [[39, y - 4], [49, y - 4], [44, y + 3]], INK);
    }
  },
  ab: (g, t, e) => {
    const u = t % 4;
    const win = pop(u, 2.2, 0.5);
    [0, 1].forEach((i) => {
      const x = i ? 50 : 8;
      const c = i ? LIME : INK;
      box(g, x, 2, 30, 30, i && win > 0 ? LIME : i ? GREEN : INK);
      g.font = `800 26px ${e.font}`;
      g.textAlign = 'center';
      g.fillStyle = BLACK;
      g.fillText(i ? 'B' : 'A', x + 15, 26.5);
      g.textAlign = 'start';
      box(g, x, 35, 30, 5, DIM);
      box(g, x, 35, 30 * (i ? 0.92 : 0.5) * seg(u, 0.3, 2.1), 5, c);
    });
    if (win > 0) check(g, 65, 48, 0.9 * win, INK);
  },
};

export const ICONS: Record<string, SceneSpec> = Object.fromEntries(Object.entries(ICON).map(([key, scene]) => [`i-${key}`, plain(scene, 1.3)]));
