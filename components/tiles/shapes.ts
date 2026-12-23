/**
 * Yoca — tile shapes (client only).
 * Every shape is drawn once on a tiny canvas; each filled cell becomes the
 * resting place of a tile. The Y uses the exact logo geometry (MARK).
 */

export interface Cell { x: number; y: number; c: string }
export interface Shape { cols: number; rows: number; cells: Cell[] }

interface Palette { ink: string; lime: string; green: string; deep: string; grey: string }

/** Colours per ground, so every part of a shape stays visible on it. */
export type Tone = 'dark' | 'light' | 'green' | 'lime';
const PALETTES: Record<Tone, Palette> = {
  dark: { ink: '#F4F4F1', lime: '#A2FF00', green: '#40C401', deep: '#267800', grey: '#4A505C' },
  light: { ink: '#0D0E12', lime: '#A2FF00', green: '#40C401', deep: '#267800', grey: '#8B909B' },
  green: { ink: '#0D0E12', lime: '#A2FF00', green: '#FFFFFF', deep: '#267800', grey: '#267800' },
  lime: { ink: '#0D0E12', lime: '#FFFFFF', green: '#267800', deep: '#0D0E12', grey: '#6FB300' },
};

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
const mark = (g: Ctx, x: number, y: number, scale: number, p: Palette) => {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  [p.lime, p.green, p.ink].forEach((color, i) => poly(g, MARK_PATHS[i], color));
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

type Drawer = [cols: number, rows: number, draw: (g: Ctx, p: Palette) => void];

const DRAWERS: Record<string, Drawer> = {
  mark: [56, 57, (g, p) => mark(g, 0, 0, 0.8305, p)],
  type: [62, 44, (g, p) => {
    g.fillStyle = p.ink;
    g.font = `800 40px ${getComputedStyle(document.body).fontFamily}`;
    g.fillText('Aa', 1, 30);
    [p.lime, p.green, p.deep, p.ink, p.grey].forEach((color, i) => box(g, Math.floor(i * 12.5), 36, 10, 7, color));
  }],
  web: [60, 42, (g, p) => {
    ring(g, 60, 42, 1, p.ink);
    box(g, 0, 0, 60, 4, p.ink);
    box(g, 5, 9, 20, 4, p.ink);
    box(g, 5, 15, 16, 4, p.ink);
    box(g, 5, 22, 19, 1, p.grey);
    box(g, 5, 24, 15, 1, p.grey);
    box(g, 5, 29, 12, 5, p.lime);
    box(g, 32, 9, 23, 25, p.green);
    poly(g, [[32, 34], [42, 20], [48, 27], [55, 18], [55, 34]], p.deep);
    box(g, 48, 12, 4, 4, p.lime);
  }],
  growth: [57, 50, (g, p) => {
    ([[10, p.grey], [17, p.ink], [25, p.ink], [35, p.green], [46, p.lime]] as Array<[number, string]>).forEach(([h, color], i) =>
      box(g, i * 12, 50 - h, 9, h, color),
    );
  }],
  media: [58, 40, (g, p) => {
    ring(g, 58, 40, 2, p.ink);
    poly(g, [[21, 8], [41, 19], [21, 30]], p.lime);
    box(g, 5, 34, 48, 1, p.grey);
    box(g, 5, 33.6, 27, 2, p.green);
  }],
  flow: [60, 48, (g, p) => {
    const nodes: Pt[] = [[6, 6], [6, 24], [6, 42], [54, 12], [54, 36]];
    g.lineWidth = 1.3;
    g.strokeStyle = p.grey;
    nodes.forEach(([x, y]) => {
      g.beginPath();
      g.moveTo(30, 24);
      g.lineTo(x, y);
      g.stroke();
    });
    poly(g, [[21, 14], [41, 14], [39, 34], [19, 34]], p.lime);
    nodes.forEach(([x, y], i) => poly(g, [[x - 4, y - 5], [x + 6, y - 5], [x + 5, y + 5], [x - 5, y + 5]], i < 3 ? p.ink : p.green));
  }],
  phone: [32, 56, (g, p) => {
    ring(g, 32, 56, 2, p.ink);
    box(g, 12, 3, 8, 1.5, p.ink);
    box(g, 5, 8, 22, 15, p.green);
    poly(g, [[5, 23], [13, 14], [18, 19], [27, 11], [27, 23]], p.deep);
    box(g, 5, 27, 18, 3, p.ink);
    box(g, 5, 32, 22, 1, p.grey);
    box(g, 5, 34, 16, 1, p.grey);
    box(g, 5, 38, 10, 6, p.grey);
    box(g, 17, 38, 10, 6, p.grey);
    box(g, 5, 47, 22, 5, p.lime);
  }],
  creator: [54, 56, (g, p) => {
    g.save();
    g.translate(11, 0);
    ring(g, 32, 56, 2, p.ink);
    box(g, 12, 3, 8, 1.5, p.ink);
    box(g, 4, 8, 24, 32, p.green);
    poly(g, [[11, 16], [22, 24], [11, 32]], p.lime);
    box(g, 4, 43, 16, 2, p.ink);
    box(g, 4, 47, 24, 1, p.grey);
    box(g, 4, 50, 15, 2, p.lime);
    g.restore();
    // reactions on both sides: a heart and a speech bubble
    poly(g, [[43, 13], [46, 10], [48.5, 12.5], [51, 10], [54, 13], [54, 16], [48.5, 22], [43, 16]], p.lime);
    box(g, 0, 28, 11, 8, p.ink);
    poly(g, [[6, 35], [11, 35], [11, 40]], p.ink);
  }],
  scale: [60, 60, (g, p) => {
    for (let i = 0; i < 9; i += 1) mark(g, (i % 3) * 21, Math.floor(i / 3) * 21, 0.255, p);
  }],
  arrow: [56, 44, (g, p) => {
    if (document.documentElement.dir === 'rtl') {
      g.translate(56, 0);
      g.scale(-1, 1);
    }
    poly(g, [[0, 16], [30, 16], [30, 0], [56, 22], [30, 44], [30, 28], [0, 28]], p.ink);
  }],
};

const cache = new Map<string, Shape | null>();

/** `name` = a key above, `tone` = the ground it stands on. */
export function getShape(name: string, tone: Tone): Shape | null {
  const key = `${name}|${tone}`;
  if (!cache.has(key)) {
    const drawer = DRAWERS[name];
    cache.set(key, drawer ? sample(drawer[0], drawer[1], (g) => drawer[2](g, PALETTES[tone] ?? PALETTES.dark)) : null);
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
