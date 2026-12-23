import {
  BLACK, DEEP, DIM, GREEN, GREY, INK, LIME, box, clamp, clipped, disc, heart, line, mark, mix, poly, pop, ring, seg, slab,
  type Env, type G, type Pt, type Scene, type SceneSpec,
} from '@/components/live/scenes';

/**
 * Yoca — one small game per service, played on the same live screen.
 * Each is a single idea with a single gesture and lasts half a minute. The
 * page only learns the score; nothing is sent anywhere.
 */

const SECONDS = 30;
interface Round { t: number; dt: number; tapped: boolean; e: Env; score: number; add: (points: number) => void }

const game = (make: () => (g: G, round: Round) => void): SceneSpec => ({
  still: 1,
  game: true,
  make: (): Scene => {
    const play = make();
    let last = 0;
    let seen = -1;
    let score = 0;
    let over = 0;
    const sparks: Array<[number, number, string]> = Array.from({ length: 30 }, (_, i) => [i * 2.4, 12 + ((i * 7) % 22), [LIME, GREEN, INK][i % 3]]);
    return (g, t, e) => {
      if (seen < 0) seen = e.tap;
      const dt = Math.min(0.06, Math.max(0, t - last));
      last = t;
      const tapped = e.tap !== seen;
      seen = e.tap;
      if (t < SECONDS) {
        play(g, {
          t, dt, tapped, e, score,
          add: (points) => {
            score = Math.max(0, score + points);
            e.report(score, false);
          },
        });
        box(g, e.x0, e.y0, (e.x1 - e.x0) * (1 - t / SECONDS), 1.4, t > SECONDS - 6 && Math.floor(t * 4) % 2 ? INK : LIME);
        return;
      }
      if (!over) {
        over = t;
        e.report(score, true);
      }
      const u = t - over;
      sparks.forEach(([a, d, c]) => {
        const r = 14 + d * seg(u, 0, 0.8);
        slab(g, 44 + Math.cos(a + u * 0.25) * r * 1.5 - 1.5, 27 + Math.sin(a + u * 0.25) * r - 1.5, 3, c);
      });
      const size = 34 * pop(u, 0.05, 0.6);
      if (size > 2) {
        g.font = `800 ${size}px ${e.font}`;
        g.textAlign = 'center';
        g.fillStyle = INK;
        g.fillText(String(score), 44, 27 + size * 0.36);
        g.textAlign = 'start';
      }
    };
  },
});

/** Brand: stop the sliding piece where it belongs. */
const fit = game(() => {
  let piece = 0;
  let phase = 0;
  let speed = 1.5;
  let flash = 0;
  let miss = 0;
  return (g, { dt, tapped, add }) => {
    if (flash > 0) {
      flash -= dt;
      const k = 1 + Math.sin(flash * 14) * 0.03;
      mark(g, 44 - 22.2 * k, 27.4 - 22.6 * k, 0.66 * k);
      if (flash <= 0) piece = 0;
      return;
    }
    phase += dt * speed;
    miss = Math.max(0, miss - dt);
    const x = Math.sin(phase) * 34;
    mark(g, 21.8, 4.8, 0.66, [[piece > 0 ? 0 : 900, 0], [piece > 1 ? 0 : 900, 0], [900, 0]]);
    const shapes: Pt[][] = [
      [[0, 16.09], [1.36, 0], [17.54, 0], [16.18, 16.09]],
      [[9.31, 16.09], [25.49, 16.09], [24.13, 32.18], [7.95, 32.18]],
      [[50.92, 0], [67.43, 0], [42.59, 68.42], [26.18, 68.42], [33.49, 48.29], [15.43, 48.29], [16.66, 32.18], [39.56, 32.18]],
    ];
    shapes.forEach((s, i) => i >= piece && poly(g, s.map(([a, b]) => [21.8 + a * 0.66, 4.8 + b * 0.66] as Pt), miss > 0 && i === piece ? DEEP : DIM));
    poly(g, shapes[piece].map(([a, b]) => [21.8 + a * 0.66 + x, 4.8 + b * 0.66] as Pt), [LIME, GREEN, INK][piece]);
    if (!tapped) return;
    const off = Math.abs(x);
    if (off > 5) {
      miss = 0.35;
      return;
    }
    add(off < 1.8 ? 3 : 1);
    phase = piece % 2 ? 1.2 : 4.2;
    piece += 1;
    if (piece === 3) {
      flash = 0.9;
      speed = Math.min(3.6, speed + 0.4);
      piece = 0;
    }
  };
});

/** Web: stack the sections of a page. */
const stack = game(() => {
  let rows: Array<{ x: number; w: number }> = [{ x: 24, w: 40 }];
  let phase = 0;
  let cam = 0;
  let shake = 0;
  const colors = [INK, GREEN, LIME, GREY];
  return (g, { dt, tapped, add, e }) => {
    const top = rows[rows.length - 1];
    phase += dt * (1.5 + rows.length * 0.06);
    shake = Math.max(0, shake - dt);
    const x = 44 - top.w / 2 + Math.sin(phase) * 36;
    cam += ((rows.length > 6 ? (rows.length - 6) * 6 : 0) - cam) * Math.min(1, dt * 8);
    const y = (i: number) => 46 - i * 6 + cam;
    box(g, e.x0, 52 + cam, e.x1 - e.x0, 1.2, GREY);
    rows.forEach((row, i) => {
      if (y(i) > e.y1) return;
      box(g, row.x, y(i), row.w, 5.2, colors[i % 4]);
      if (row.w > 12) box(g, row.x + 2, y(i) + 2, Math.min(row.w - 4, 5 + ((i * 7) % 12)), 1.4, i % 4 === 1 ? DEEP : BLACK);
    });
    box(g, x, y(rows.length) + (shake > 0 ? Math.sin(shake * 60) : 0), top.w, 5.2, colors[rows.length % 4]);
    if (!tapped) return;
    const from = Math.max(x, top.x);
    const to = Math.min(x + top.w, top.x + top.w);
    const w = to - from;
    if (w < 2) {
      rows = [{ x: 24, w: 40 }];
      shake = 0.4;
      return;
    }
    const exact = Math.abs(x - top.x) < 1.6;
    rows.push(exact ? { ...top } : { x: from, w });
    add(exact ? 2 : 1);
  };
});

/** Growth: catch what falls; the chart behind grows with it. */
const catcher = game(() => {
  let x = 44;
  let next = 0;
  let n = 0;
  let lit = 0;
  const drops: Array<{ x: number; y: number; big: boolean }> = [];
  return (g, { t, dt, add, e, score }) => {
    x += ((e.mx ?? 44 + Math.sin(t * 0.8) * 20) - x) * Math.min(1, dt * 14);
    lit = Math.max(0, lit - dt);
    for (let i = 0; i < 8; i += 1) box(g, 2 + i * 11, 54 - clamp(score / 45) * (8 + i * 5.4) - 2, 8, 60, DIM);
    if (t > next) {
      next = t + Math.max(0.32, 0.85 - t * 0.018);
      n += 1;
      drops.push({ x: 6 + ((n * 31) % 76), y: e.y0 - 4, big: n % 5 === 0 });
    }
    for (let i = drops.length - 1; i >= 0; i -= 1) {
      const d = drops[i];
      d.y += dt * (24 + t * 0.7);
      if (d.y > 41 && d.y < 47 && Math.abs(d.x - x) < 9) {
        add(d.big ? 3 : 1);
        lit = 0.2;
        drops.splice(i, 1);
        continue;
      }
      if (d.y > e.y1 + 5) drops.splice(i, 1);
      else slab(g, d.x - (d.big ? 3 : 2), d.y - 3, d.big ? 6 : 4, d.big ? LIME : INK);
    }
    poly(g, [[x - 11, 42], [x + 11, 42], [x + 4, 49], [x + 4, 53], [x - 4, 53], [x - 4, 49]], lit > 0 ? LIME : GREEN);
    poly(g, [[x - 7, 43.6], [x + 7, 43.6], [x + 2, 48.6], [x - 2, 48.6]], BLACK);
  };
});

/** Creative: hit the key frame when it passes the playhead. */
const beat = game(() => {
  let next = 1;
  let n = 0;
  let look = 0;
  let hit = 0;
  let bad = 0;
  const keys: number[] = [];
  return (g, { t, dt, tapped, add, e }) => {
    const speed = 26 + t * 0.6;
    if (t > next) {
      n += 1;
      next = t + [0.9, 0.9, 0.45, 0.9, 0.6][n % 5] * (1 - t * 0.008);
      keys.push(e.x1 + 4);
    }
    hit = Math.max(0, hit - dt);
    bad = Math.max(0, bad - dt);
    const ground = [BLACK, GREEN, LIME, INK][look % 4];
    const ink = [LIME, INK, BLACK, GREEN][look % 4];
    ring(g, 14, 2, 60, 33, 1, bad > 0 ? GREY : INK);
    clipped(g, 15, 3, 58, 31, () => {
      box(g, 15, 3, 58, 31, ground);
      const r = 10 + hit * 14;
      const s = look % 5;
      if (s === 0) poly(g, [[44 - r * 0.7, 18.5 - r], [44 + r, 18.5], [44 - r * 0.7, 18.5 + r]], ink);
      if (s === 1) disc(g, 44, 18.5, r, ink);
      if (s === 2) slab(g, 44 - r, 18.5 - r, r * 2, ink);
      if (s === 3) heart(g, 44, 18.5, r / 5.4, ink);
      if (s === 4) for (let i = 0; i < 5; i += 1) box(g, 25 + i * 8, 18.5 - r * (0.5 + ((i * 3) % 4) / 5), 5, r * (1 + ((i * 3) % 4) / 2.5), ink);
    });
    box(g, e.x0, 44.5, e.x1 - e.x0, 1, GREY);
    ring(g, 18, 40, 9, 10, 1.2, hit > 0 ? LIME : INK);
    for (let i = keys.length - 1; i >= 0; i -= 1) {
      keys[i] -= dt * speed;
      if (keys[i] < e.x0 - 6) keys.splice(i, 1);
      else slab(g, keys[i] - 2.5, 42.5, 5, keys[i] > 17 && keys[i] < 28 ? LIME : GREEN);
    }
    if (!tapped) return;
    let best = -1;
    keys.forEach((k, i) => {
      if (Math.abs(k - 22.5) < 6 && (best < 0 || Math.abs(k - 22.5) < Math.abs(keys[best] - 22.5))) best = i;
    });
    if (best < 0) {
      bad = 0.3;
      return;
    }
    add(Math.abs(keys[best] - 22.5) < 2 ? 2 : 1);
    keys.splice(best, 1);
    look += 1;
    hit = 0.3;
  };
});

/** AI and automation: turn the switch so every packet reaches its own door. */
const route = game(() => {
  let up = true;
  let next = 0.3;
  let n = 0;
  let mood = 0;
  const packets: Array<{ u: number; lime: boolean; up?: boolean }> = [];
  return (g, { t, dt, tapped, add }) => {
    if (tapped) up = !up;
    if (t > next) {
      n += 1;
      next = t + Math.max(0.75, 1.7 - t * 0.035);
      packets.push({ u: 0, lime: (n * 7 + Math.floor(n / 3)) % 5 < 3 });
    }
    mood = mood > 0 ? Math.max(0, mood - dt) : Math.min(0, mood + dt);
    line(g, [[0, 27], [44, 27]], 1.4, GREY);
    line(g, [[44, 27], [60, 11], [88, 11]], 1.4, up ? INK : GREY);
    line(g, [[44, 27], [60, 43], [88, 43]], 1.4, up ? GREY : INK);
    box(g, 74, 3, 16, 16, LIME);
    ring(g, 77, 6, 10, 10, 1.4, BLACK);
    box(g, 74, 35, 16, 16, INK);
    ring(g, 77, 38, 10, 10, 1.4, BLACK);
    for (let i = packets.length - 1; i >= 0; i -= 1) {
      const p = packets[i];
      p.u += dt * (0.4 + t * 0.008);
      if (p.u > 0.5 && p.up === undefined) p.up = up;
      const v = clamp((p.u - 0.5) / 0.5);
      const side = p.up ? -1 : 1;
      const x = p.u < 0.5 ? p.u * 88 : 44 + v * 36;
      const y = p.u < 0.5 ? 27 : 27 + side * Math.min(16, v * 36);
      slab(g, x - 3.5, y - 3.5, 7, p.lime ? LIME : INK);
      if (p.u >= 1) {
        const right = p.lime === p.up;
        add(right ? 1 : -1);
        mood = right ? 0.25 : -0.4;
        packets.splice(i, 1);
      }
    }
    slab(g, 35, 18, 18, mood < 0 ? GREY : mood > 0 ? LIME : GREEN);
    const a = up ? -1 : 1;
    line(g, [[39, 27], [44, 27], [49, 27 + a * 5]], 2.2, BLACK);
  };
});

/** Digital products: break the blocks, uncover the app. */
const bricks = game(() => {
  const COLS = 8;
  const ROWS = 4;
  let left = new Array<boolean>(COLS * ROWS).fill(true);
  let x = 44;
  let bx = 44;
  let by = 40;
  let vx = 18;
  let vy = -32;
  return (g, { t, dt, add, e }) => {
    x += ((e.mx ?? bx) - x) * Math.min(1, dt * 16);
    x = clamp((x - 8) / 72) * 72 + 8;
    // what the blocks hide
    box(g, 4, 4, 80, 22, DIM);
    [6, 9, 7, 12, 15, 13, 18].forEach((h, i) => box(g, 8 + i * 7, 24 - h, 5, h, DEEP));
    disc(g, 71, 15, 7, DEEP);
    for (let i = 0; i < left.length; i += 1) {
      if (!left[i]) continue;
      const cx = 4 + (i % COLS) * 10;
      const cy = 4 + Math.floor(i / COLS) * 5.5;
      box(g, cx, cy, 9.2, 4.6, [LIME, GREEN, INK, GREY][Math.floor(i / COLS)]);
    }
    const fast = 1 + t * 0.012;
    for (let s = 0; s < 3; s += 1) {
      bx += (vx * dt * fast) / 3;
      by += (vy * dt * fast) / 3;
      if (bx < 2 || bx > 86) {
        vx = Math.abs(vx) * (bx < 2 ? 1 : -1);
        bx = Math.min(86, Math.max(2, bx));
      }
      if (by < 2) {
        by = 2;
        vy = Math.abs(vy);
      }
      const c = Math.floor((bx - 4) / 10);
      const r = Math.floor((by - 4) / 5.5);
      if (c >= 0 && c < COLS && r >= 0 && r < ROWS && left[r * COLS + c]) {
        left[r * COLS + c] = false;
        vy = -vy;
        add(1);
      }
      if (vy > 0 && by > 47 && by < 51 && Math.abs(bx - x) < 10) {
        by = 47;
        vy = -Math.abs(vy);
        vx = mix(vx, (bx - x) * 4, 0.8);
      }
    }
    if (by > e.y1 + 4) {
      bx = x;
      by = 40;
      vx = 14;
      vy = -32;
    }
    if (left.every((b) => !b) && by > 30) left = left.map(() => true);
    box(g, x - 8, 49, 16, 2.6, INK);
    disc(g, bx, by, 1.9, LIME);
  };
});

/** Creators: collect the hearts before they float away. */
const hearts = game(() => {
  let next = 0;
  let n = 0;
  let cursorAt: Pt | null = null;
  const list: Array<{ x: number; y: number; s: number; lime: boolean }> = [];
  const pops: Array<{ x: number; y: number; age: number; c: string }> = [];
  return (g, { t, dt, tapped, add, e }) => {
    if (t > next) {
      n += 1;
      next = t + Math.max(0.3, 0.75 - t * 0.016);
      list.push({ x: 8 + ((n * 37) % 72), y: e.y1 + 6, s: 0.85 + ((n * 3) % 4) * 0.18, lime: n % 6 === 0 });
    }
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const h = list[i];
      h.y -= dt * (15 + t * 0.5 + (h.lime ? 10 : 0));
      if (h.y < e.y0 - 8) list.splice(i, 1);
      else heart(g, h.x + Math.sin(t * 2 + h.x) * 3, h.y, h.s * (1 + 0.07 * Math.sin(t * 6 + h.x)), h.lime ? LIME : h.x % 2 > 1 ? INK : GREEN);
    }
    if (tapped) {
      let best = -1;
      if (e.tx === null || e.ty === null) {
        // keyboard: the heart that is about to leave
        list.forEach((h, i) => {
          if (h.y < 48 && (best < 0 || h.y < list[best].y)) best = i;
        });
      } else {
        const [tx, ty] = [e.tx, e.ty];
        cursorAt = [tx, ty];
        let near = 10;
        list.forEach((h, i) => {
          const d = Math.hypot(h.x + Math.sin(t * 2 + h.x) * 3 - tx, h.y - ty);
          if (d < near) {
            near = d;
            best = i;
          }
        });
      }
      if (best >= 0) {
        const h = list[best];
        add(h.lime ? 3 : 1);
        pops.push({ x: h.x, y: h.y, age: 0, c: h.lime ? LIME : INK });
        list.splice(best, 1);
      } else if (cursorAt) pops.push({ x: cursorAt[0], y: cursorAt[1], age: 0.3, c: GREY });
    }
    for (let i = pops.length - 1; i >= 0; i -= 1) {
      const p = pops[i];
      p.age += dt;
      if (p.age > 0.6) {
        pops.splice(i, 1);
        continue;
      }
      for (let k = 0; k < 8; k += 1) {
        const a = (k / 8) * Math.PI * 2;
        slab(g, p.x + Math.cos(a) * p.age * 26 - 1, p.y + Math.sin(a) * p.age * 26 - 1, 2.6 * (1 - p.age / 0.6) + 0.6, p.c);
      }
    }
  };
});

export const GAMES: Record<string, SceneSpec> = {
  'brand-play': fit,
  'web-play': stack,
  'growth-play': catcher,
  'media-play': beat,
  'flow-play': route,
  'product-play': bricks,
  'creator-play': hearts,
};
