import { COLORS, SCENES as STORIES, type Env, type Scene, type SceneSpec } from '@/components/live/scenes';
import { GAMES } from '@/components/live/games';
import { ICONS } from '@/components/live/icons';

/**
 * Yoca — the live screen: a display whose pixels are the slanted tile of the
 * logo. It plays the scenes of components/live/scenes.ts.
 *
 * - A tile lights up by growing and goes out by shrinking, so motion looks soft.
 * - A new scene arrives as a diagonal wave over the old one; the first scene
 *   can arrive over a picture (the studio photo falls apart into tiles).
 * - It only works while it is on screen; with "reduce motion" it draws one
 *   still moment and stops.
 */

const SCENES: Record<string, SceneSpec> = { ...STORIES, ...GAMES, ...ICONS };

const STAGE_W = 88;
const STAGE_H = 54;
const Q = 2; // samples per tile side
const STEP = 1000 / 30;
const WAVE = 0.75;
const PHOTO_HOLD = 0.9;
const OFF = '#181A20';

export interface ScreenOptions {
  still: boolean;
  /** No display ground and no unlit tiles: the scene stands on the page itself. */
  bare: boolean;
  scene: string;
  photo?: HTMLImageElement | null;
  onScore?: (score: number, over: boolean) => void;
}
export interface Screen {
  show: (scene: string) => void;
  /** A tap at a place on the page; without a place (keyboard) the scene decides. */
  tap: (clientX?: number, clientY?: number) => void;
  /** Moves the hand by tiles (arrow keys). */
  nudge: (tiles: number) => void;
  stop: () => void;
}

const RGB = COLORS.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
const OFF_RGB = [1, 3, 5].map((i) => parseInt(OFF.slice(i, i + 2), 16));

/** Nearest colour of the palette for a 12-bit colour, worked out once. 0 = unlit. */
const NEAREST = Uint8Array.from({ length: 4096 }, (_, key) => {
  const rgb = [(key >> 8) * 17, ((key >> 4) & 15) * 17, (key & 15) * 17];
  let best = 0;
  let near = Infinity;
  RGB.forEach((c, i) => {
    const d = Math.abs(rgb[0] - c[0]) + Math.abs(rgb[1] - c[1]) + Math.abs(rgb[2] - c[2]);
    if (d < near) {
      near = d;
      best = i;
    }
  });
  // the last colour is the display itself: unlit
  return best === RGB.length - 1 ? 0 : best + 1;
});

export function startScreen(canvas: HTMLCanvasElement, options: ScreenOptions): Screen {
  const ctx = canvas.getContext('2d');
  const small = document.createElement('canvas');
  const g = small.getContext('2d', { willReadFrequently: true });
  if (!ctx || !g) return { show: () => undefined, tap: () => undefined, nudge: () => undefined, stop: () => undefined };

  const { still, bare } = options;
  let cols = 0;
  let rows = 0;
  let cell = 1;
  let ox = 0;
  let oy = 0;
  let dpr = 1;
  let cur: Uint16Array = new Uint16Array(0);
  let level = new Float32Array(0);
  let rate = new Float32Array(0);
  /** The gaps between the tiles, drawn once and laid over the enlarged picture. */
  let gaps: HTMLCanvasElement | null = null;
  const picture = document.createElement('canvas');
  const pc = picture.getContext('2d');
  let pixels: ImageData | null = null;
  let step = STEP;
  let cost = 8;
  // Colours by number: 0 = unlit, 1… = COLORS, then the colours of the photo.
  const colors: string[] = ['', ...COLORS];
  const rgbs: number[][] = [OFF_RGB, ...RGB];

  let name = options.scene;
  let scene: Scene = SCENES[name].make();
  let time = 0;
  let old: { scene: Scene | null; time: number; cells: Uint16Array | null } | null = null;
  let wave = 0;
  let photo: Uint16Array | null = null;
  let visible = false;
  let raf = 0;
  let last = 0;
  let taps = 0;
  let tapAt: [number, number] | null = null;
  /** Where the player's hand is (any pointer or the arrow keys), in stage units. */
  let hand: [number, number] | null = null;
  const pointer = { x: -999, y: -999 };
  const font = getComputedStyle(document.body).fontFamily;

  const env = (): Env => {
    const x0 = -(cols - STAGE_W) / 2;
    const y0 = -(rows - STAGE_H) / 2;
    const inside = pointer.x > -900;
    const game = SCENES[name].game;
    const mx = game ? (hand ? hand[0] : null) : inside ? (pointer.x - ox) / cell + x0 : null;
    const my = game && hand ? hand[1] : (pointer.y - oy) / cell + y0;
    return { x0, x1: x0 + cols, y0, y1: y0 + rows, mx, my, tap: taps, tx: tapAt ? tapAt[0] : null, ty: tapAt ? tapAt[1] : null, font, report: options.onScore ?? (() => undefined) };
  };

  const read = (draw: Scene, at: number): Uint16Array => {
    const e = env();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, small.width, small.height);
    g.setTransform(Q, 0, 0, Q, Math.round(-e.x0) * Q, Math.round(-e.y0) * Q);
    draw(g, at, e);
    const { data } = g.getImageData(0, 0, small.width, small.height);
    const out = new Uint16Array(cols * rows);
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const i = ((y * Q + 1) * small.width + x * Q + 1) * 4;
        if (data[i + 3] < 128) continue;
        out[y * cols + x] = NEAREST[((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4)];
      }
    }
    return out;
  };

  const readPhoto = (): Uint16Array | null => {
    const image = options.photo;
    if (!image || !image.complete || !image.naturalWidth) return null;
    const box = canvas.getBoundingClientRect();
    const scale = Math.max(box.width / image.naturalWidth, box.height / image.naturalHeight);
    const w = box.width / scale;
    const h = box.height / scale;
    const tiny = document.createElement('canvas');
    tiny.width = cols;
    tiny.height = rows;
    const t = tiny.getContext('2d');
    if (!t) return null;
    try {
      // same crop as the picture underneath (object-position 62% 50%)
      t.drawImage(image, (image.naturalWidth - w) * 0.62, (image.naturalHeight - h) / 2, w, h, 0, 0, cols, rows);
      const { data } = t.getImageData(0, 0, cols, rows);
      const known = new Map<string, number>();
      colors.length = COLORS.length + 1;
      rgbs.length = COLORS.length + 1;
      return Uint16Array.from({ length: cols * rows }, (_, i) => {
        const css = `rgb(${data[i * 4] & 248},${data[i * 4 + 1] & 248},${data[i * 4 + 2] & 248})`;
        if (!known.has(css)) {
          known.set(css, colors.length);
          colors.push(css);
          rgbs.push([data[i * 4] & 248, data[i * 4 + 1] & 248, data[i * 4 + 2] & 248]);
        }
        return known.get(css) as number;
      });
    } catch {
      return null;
    }
  };

  /** Adds one slanted tile to the current path. */
  const tile = (c: CanvasRenderingContext2D, x: number, y: number, s: number) => {
    const lean = s * 0.11;
    c.moveTo(x - s / 2 + lean, y - s / 2);
    c.lineTo(x + s / 2, y - s / 2);
    c.lineTo(x + s / 2 - lean, y + s / 2);
    c.lineTo(x - s / 2, y + s / 2);
    c.closePath();
  };

  const layout = () => {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return false;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(box.width * dpr);
    canvas.height = Math.round(box.height * dpr);
    const pad = bare ? 0 : 3;
    cell = Math.min(box.width / (STAGE_W + pad * 2), box.height / (STAGE_H + pad * 2));
    cols = Math.ceil(box.width / cell);
    rows = Math.ceil(box.height / cell);
    if (cols % 2) cols += 1;
    if (rows % 2) rows += 1;
    ox = (box.width - cols * cell) / 2;
    oy = (box.height - rows * cell) / 2;
    small.width = cols * Q;
    small.height = rows * Q;
    cur = new Uint16Array(cols * rows);
    level = new Float32Array(cols * rows).fill(1);
    rate = Float32Array.from({ length: cols * rows }, () => 0.28 + Math.random() * 0.34);
    picture.width = cols;
    picture.height = rows;
    pixels = pc ? pc.createImageData(cols, rows) : null;
    gaps = document.createElement('canvas');
    gaps.width = canvas.width;
    gaps.height = canvas.height;
    const c = gaps.getContext('2d');
    if (c) {
      c.fillStyle = '#0D0E12';
      c.fillRect(0, 0, gaps.width, gaps.height);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.globalCompositeOperation = 'destination-out';
      c.beginPath();
      for (let y = 0; y < rows; y += 1) for (let x = 0; x < cols; x += 1) tile(c, ox + (x + 0.5) * cell, oy + (y + 0.5) * cell, cell * 0.88);
      c.fill();
    }
    return true;
  };

  /**
   * Resting tiles are one enlarged picture under the gaps, which costs almost
   * nothing; only tiles that change size or dodge the pointer are drawn singly.
   */
  const paint = () => {
    if (!pc || !pixels || !gaps) return;
    const { data } = pixels;
    const reach = cell * 9;
    const near = pointer.x > -900 && !SCENES[name].game;
    const groups = new Map<number, number[]>();
    for (let i = 0; i < cur.length; i += 1) {
      const color = cur[i];
      let single = color > 0 && level[i] < 0.98;
      if (near && color) {
        const dx = ox + ((i % cols) + 0.5) * cell - pointer.x;
        const dy = oy + (Math.floor(i / cols) + 0.5) * cell - pointer.y;
        if (dx * dx + dy * dy < reach * reach) single = true;
      }
      const lit = color > 0 && !single;
      const rgb = rgbs[lit ? color : 0] ?? OFF_RGB;
      data[i * 4] = rgb[0];
      data[i * 4 + 1] = rgb[1];
      data[i * 4 + 2] = rgb[2];
      data[i * 4 + 3] = lit || !bare ? 255 : 0;
      if (!single) continue;
      const list = groups.get(color);
      if (list) list.push(i);
      else groups.set(color, [i]);
    }
    pc.putImageData(pixels, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(picture, ox * dpr, oy * dpr, cols * cell * dpr, rows * cell * dpr);
    if (bare) ctx.globalCompositeOperation = 'destination-out';
    ctx.drawImage(gaps, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    groups.forEach((list, color) => {
      ctx.fillStyle = colors[color] ?? OFF;
      ctx.beginPath();
      for (const i of list) {
        let x = ox + ((i % cols) + 0.5) * cell;
        let y = oy + (Math.floor(i / cols) + 0.5) * cell;
        if (near) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d = dx * dx + dy * dy;
          if (d < reach * reach) {
            const r = Math.sqrt(d) || 1;
            const push = (1 - r / reach) ** 2 * cell * 3.2;
            x += (dx / r) * push;
            y += (dy / r) * push;
          }
        }
        tile(ctx, x, y, cell * 0.9 * level[i]);
      }
      ctx.fill();
    });
  };

  const draw = (dt: number) => {
    time += dt;
    let before: Uint16Array | null = null;
    if (old) {
      wave += dt;
      if (wave > WAVE + 0.5) old = null;
      else before = old.cells ?? (old.scene ? read(old.scene, (old.time += dt)) : null);
    }
    const now = read(scene, Math.max(0, time));
    const span = cols + rows;
    for (let i = 0; i < now.length; i += 1) {
      let want = now[i];
      if (before) {
        const place = ((i % cols) + Math.floor(i / cols)) / span;
        if (wave < place * WAVE + rate[i] * 0.4) want = before[i];
      }
      if (cur[i] === want) {
        if (level[i] < 1) level[i] = Math.min(1, level[i] + rate[i]);
      } else if (!cur[i]) {
        cur[i] = want;
        level[i] = 0.2;
      } else if (want && !before) {
        // colour to colour inside a scene: a quick dip, no dark seam
        cur[i] = want;
        level[i] = 0.72;
      } else {
        level[i] -= rate[i] * 2.4;
        if (level[i] <= 0.15) {
          cur[i] = want;
          level[i] = 0.2;
        }
      }
    }
    paint();
  };

  const begin = () => {
    photo = still ? null : readPhoto();
    if (still) {
      cur = read(scene, SCENES[name].still);
      paint();
    } else if (photo) {
      cur = photo.slice();
      old = { scene: null, time: 0, cells: photo };
      wave = -PHOTO_HOLD;
      time = -PHOTO_HOLD - 0.3;
      paint();
    }
    canvas.dataset.on = '';
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < step - 2) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const from = performance.now();
    draw(dt);
    // A slow device gets fewer pictures a second instead of a slow page.
    cost += (performance.now() - from - cost) * 0.1;
    step = cost > 22 ? STEP * 3 : cost > 11 ? STEP * 2 : STEP;
  };
  const run = () => {
    if (raf || still || !visible || !cols) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  let ready = false;
  const seen = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !ready && layout()) {
        ready = true;
        const image = options.photo;
        if (image && !still && !image.complete) image.addEventListener('load', () => { begin(); run(); }, { once: true });
        else begin();
      }
      if (visible && canvas.dataset.on !== undefined) run();
      else if (!visible) pause();
    },
    { rootMargin: '80px' },
  );
  seen.observe(canvas);

  let width = 0;
  let height = 0;
  const resize = new ResizeObserver(() => {
    const box = canvas.getBoundingClientRect();
    if (!ready || (Math.abs(box.width - width) < 1 && Math.abs(box.height - height) < 1)) {
      width = box.width;
      height = box.height;
      return;
    }
    width = box.width;
    height = box.height;
    old = null;
    if (layout() && still) begin();
  });
  resize.observe(canvas);

  const place = (x: number, y: number): [number, number] => [(x - ox) / cell - (cols - STAGE_W) / 2, (y - oy) / cell - (rows - STAGE_H) / 2];
  const move = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    if (SCENES[name].game && box.width) hand = place(x, y);
    if (event.pointerType !== 'mouse') return;
    const near = x > -20 && y > -20 && x < box.width + 20 && y < box.height + 20;
    pointer.x = near ? x : -999;
    pointer.y = near ? y : -999;
  };
  if (!still) window.addEventListener('pointermove', move, { passive: true });

  return {
    show: (next) => {
      if (next === name || !SCENES[next]) return;
      if (still) {
        name = next;
        scene = SCENES[name].make();
        if (ready) {
          cur = read(scene, SCENES[name].still);
          paint();
        }
        return;
      }
      old = { scene, time: Math.max(0, time), cells: null };
      wave = 0;
      name = next;
      hand = null;
      scene = SCENES[name].make();
      time = 0;
    },
    tap: (clientX, clientY) => {
      const box = canvas.getBoundingClientRect();
      tapAt = clientX === undefined || clientY === undefined ? null : place(clientX - box.left, clientY - box.top);
      if (tapAt) hand = tapAt;
      taps += 1;
    },
    nudge: (tiles) => {
      hand = [Math.min(88, Math.max(0, (hand ? hand[0] : 44) + tiles)), hand ? hand[1] : 27];
    },
    stop: () => {
      pause();
      seen.disconnect();
      resize.disconnect();
      window.removeEventListener('pointermove', move);
    },
  };
}
