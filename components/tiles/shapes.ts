/**
 * Yoca — tile shapes (client only).
 * Every shape is drawn once on a tiny canvas; each filled cell becomes the
 * resting place of a tile. The Y uses the exact logo geometry (MARK).
 */

export interface Cell { x: number; y: number; c: string }
export interface Shape { cols: number; rows: number; cells: Cell[] }

const WHITE = '#F4F4F1';
const INK = '#0D0E12';
const LIME = '#A2FF00';
const GREEN = '#40C401';
const DEEP = '#267800';
const GREY = '#4A505C';

type Ctx = CanvasRenderingContext2D;
type Pt = [number, number];

/** Logo geometry, moved to the origin (viewBox 0 0 67.43 68.42). */
const MARK_PATHS: Pt[][] = [
  [[0, 16.09], [1.36, 0], [17.54, 0], [16.18, 16.09]],
  [[9.31, 16.09], [25.49, 16.09], [24.13, 32.18], [7.95, 32.18]],
  [[50.92, 0], [67.43, 0], [42.59, 68.42], [26.18, 68.42], [33.49, 48.29], [15.43, 48.29], [16.66, 32.18], [39.56, 32.18]],
];

const poly = (g: Ctx, points: Pt[], color: string) => {
  g.fillStyle = color;
  g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.fill();
};
const box = (g: Ctx, x: number, y: number, w: number, h: number, color: string) => {
  g.fillStyle = color;
  g.fillRect(x, y, w, h);
};
const ring = (g: Ctx, w: number, h: number, t: number, color: string) => {
  box(g, 0, 0, w, t, color);
  box(g, 0, h - t, w, t, color);
  box(g, 0, 0, t, h, color);
  box(g, w - t, 0, t, h, color);
};
const mark = (g: Ctx, x: number, y: number, scale: number, ink: string) => {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  [LIME, GREEN, ink].forEach((color, i) => poly(g, MARK_PATHS[i], color));
  g.restore();
};

/** Samples the middle of every cell; sorting keeps neighbours together, so shapes flow into each other. */
function sample(cols: number, rows: number, draw: (g: Ctx) => void): Shape | null {
  const q = 5;
  const canvas = document.createElement('canvas');
  canvas.width = cols * q;
  canvas.height = rows * q;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  if (!g) return null;
  g.scale(q, q);
  draw(g);
  const { data } = g.getImageData(0, 0, canvas.width, canvas.height);
  const cells: Array<Cell & { order: number }> = [];
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const i = ((y * q + 2) * canvas.width + x * q + 2) * 4;
      if (data[i + 3] > 140) {
        cells.push({ x, y, c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, order: x + y * 0.36 + Math.random() * 9 });
      }
    }
  }
  cells.sort((a, b) => a.order - b.order);
  return { cols, rows, cells };
}

type Drawer = [cols: number, rows: number, draw: (g: Ctx, ink: string) => void];

const DRAWERS: Record<string, Drawer> = {
  mark: [56, 57, (g, ink) => mark(g, 0, 0, 0.8305, ink)],
  type: [62, 44, (g, ink) => {
    g.fillStyle = ink;
    g.font = `800 40px ${getComputedStyle(document.body).fontFamily}`;
    g.fillText('Aa', 1, 30);
    [LIME, GREEN, DEEP, ink, GREY].forEach((color, i) => box(g, Math.floor(i * 12.5), 36, 10, 7, color));
  }],
  web: [60, 42, (g, ink) => {
    ring(g, 60, 42, 1, ink);
    box(g, 0, 0, 60, 4, ink);
    box(g, 5, 9, 20, 4, ink);
    box(g, 5, 15, 16, 4, ink);
    box(g, 5, 22, 19, 1, GREY);
    box(g, 5, 24, 15, 1, GREY);
    box(g, 5, 29, 12, 5, LIME);
    box(g, 32, 9, 23, 25, GREEN);
    poly(g, [[32, 34], [42, 20], [48, 27], [55, 18], [55, 34]], DEEP);
    box(g, 48, 12, 4, 4, LIME);
  }],
  growth: [57, 50, (g, ink) => {
    ([[10, GREY], [17, ink], [25, ink], [35, GREEN], [46, LIME]] as Array<[number, string]>).forEach(([h, color], i) =>
      box(g, i * 12, 50 - h, 9, h, color),
    );
  }],
  media: [58, 40, (g, ink) => {
    ring(g, 58, 40, 2, ink);
    poly(g, [[21, 8], [41, 19], [21, 30]], LIME);
    box(g, 5, 34, 48, 1, GREY);
    box(g, 5, 33.6, 27, 2, GREEN);
  }],
  flow: [60, 48, (g, ink) => {
    const nodes: Pt[] = [[6, 6], [6, 24], [6, 42], [54, 12], [54, 36]];
    g.lineWidth = 1.3;
    g.strokeStyle = GREY;
    nodes.forEach(([x, y]) => {
      g.beginPath();
      g.moveTo(30, 24);
      g.lineTo(x, y);
      g.stroke();
    });
    poly(g, [[21, 14], [41, 14], [39, 34], [19, 34]], LIME);
    nodes.forEach(([x, y], i) => poly(g, [[x - 4, y - 5], [x + 6, y - 5], [x + 5, y + 5], [x - 5, y + 5]], i < 3 ? ink : GREEN));
  }],
  phone: [32, 56, (g, ink) => {
    ring(g, 32, 56, 2, ink);
    box(g, 12, 3, 8, 1.5, ink);
    box(g, 5, 8, 22, 15, GREEN);
    poly(g, [[5, 23], [13, 14], [18, 19], [27, 11], [27, 23]], DEEP);
    box(g, 5, 27, 18, 3, ink);
    box(g, 5, 32, 22, 1, GREY);
    box(g, 5, 34, 16, 1, GREY);
    box(g, 5, 38, 10, 6, GREY);
    box(g, 17, 38, 10, 6, GREY);
    box(g, 5, 47, 22, 5, LIME);
  }],
  scale: [60, 60, (g, ink) => {
    for (let i = 0; i < 9; i += 1) mark(g, (i % 3) * 21, Math.floor(i / 3) * 21, 0.255, ink);
  }],
  arrow: [56, 44, (g, ink) => {
    if (document.documentElement.dir === 'rtl') {
      g.translate(56, 0);
      g.scale(-1, 1);
    }
    poly(g, [[0, 16], [30, 16], [30, 0], [56, 22], [30, 44], [30, 28], [0, 28]], ink);
  }],
};

const cache = new Map<string, Shape | null>();

/** `name` = a key above. `light` swaps the white parts for ink on light sections. */
export function getShape(name: string, light: boolean): Shape | null {
  const key = `${name}|${light}`;
  if (!cache.has(key)) {
    const drawer = DRAWERS[name];
    cache.set(key, drawer ? sample(drawer[0], drawer[1], (g) => drawer[2](g, light ? INK : WHITE)) : null);
  }
  return cache.get(key) ?? null;
}

/** Mosaic of a project screen. undefined = still loading, null = cannot be read (the picture is shown as it is). */
export function getPhoto(src: string): Shape | null | undefined {
  const key = `photo|${src}`;
  if (cache.has(key)) return cache.get(key);
  if (!pending.has(key)) {
    pending.add(key);
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      try {
        // object-fit: cover, top aligned — the same crop the stage shows
        const ratio = 1.6;
        const h = Math.min(image.naturalHeight, image.naturalWidth / ratio);
        const w = h * ratio;
        cache.set(key, sample(49, 30, (g) => g.drawImage(image, (image.naturalWidth - w) / 2, 0, w, h, 0, 0, 49, 30)));
      } catch {
        cache.set(key, null);
      }
    };
    image.onerror = () => cache.set(key, null);
    image.src = src;
  }
  return undefined;
}
const pending = new Set<string>();
