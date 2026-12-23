import { getPhoto, getShape, type Shape, type Tone } from '@/components/tiles/shapes';

/**
 * Yoca — the tile field.
 *
 * One set of tiles (the slanted square of the logo) lives on one fixed canvas
 * and travels through the homepage: whichever [data-tiles] slot is nearest to
 * the middle of the screen is built by them.
 *
 *   data-tiles="web"          shape name (components/tiles/shapes.ts)
 *   data-tiles-photo="/x.webp" mosaic of a picture instead of a shape
 *   data-tiles-tone           ground of the slot: dark (default), light, green, lime
 *   data-tiles-idle           skip this slot for now (a covered card, a panel out of focus)
 *
 * Photo slots receive a `tiles:settled` event ({ detail: boolean }): true when
 * the mosaic is complete and the real picture may show underneath.
 *
 * Decorative only: no text or link depends on it, it never takes pointer
 * events, it does no work while no slot is on screen, and with "reduce
 * motion" the shapes are drawn in place without any movement.
 */

const COUNT = 1500;
const REPEL = 95;
const SETTLE = 1.25;

interface Tile { x: number; y: number; vx: number; vy: number; size: number; k: number; r: number; c: string }

export function startTiles(canvas: HTMLCanvasElement, still: boolean): () => void {
  const g = canvas.getContext('2d');
  const slots = Array.from(document.querySelectorAll<HTMLElement>('[data-tiles]'));
  if (!g || slots.length === 0) return () => undefined;

  let vw = 0;
  let vh = 0;
  let dpr = 1;
  const resize = () => {
    vw = document.documentElement.clientWidth;
    vh = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
  };
  resize();

  const tiles: Tile[] = Array.from({ length: COUNT }, () => ({
    x: 0, y: 0, vx: 0, vy: 0, size: 0, k: 0.035 + Math.random() * 0.05, r: Math.random(), c: '#F4F4F1',
  }));

  let mx = -999;
  let my = -999;
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      mx = event.clientX;
      my = event.clientY;
    }
  };
  const onLeave = () => {
    mx = -999;
  };
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);

  const settle = (slot: HTMLElement, value: boolean) => slot.dispatchEvent(new CustomEvent('tiles:settled', { detail: value }));
  slots.forEach((slot) => slot.dataset.tilesPhoto && settle(slot, still));

  let current: HTMLElement | null = null;
  let lastTop: number | null = null;
  let lastLeft = 0;
  let shapeId = '';
  let since = 0;
  let settled = false;
  let alpha = 1;
  let started = false;
  let clean = true;
  let previous = performance.now();
  let budget = 0;
  let raf = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(60, now - previous);
    previous = now;

    // 1. The slot nearest to the middle of the screen (only slots that are on screen count).
    let next: HTMLElement | null = null;
    let rect: DOMRect | null = null;
    let best = Infinity;
    let currentVisible = false;
    for (const slot of slots) {
      const r = slot.getBoundingClientRect();
      if (r.width === 0 || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
      if (slot === current) currentVisible = true;
      if (slot.dataset.tilesIdle !== undefined) continue;
      const distance = Math.abs(r.top + r.height / 2 - vh / 2) - (slot === current ? 60 : 0);
      if (distance < best) {
        best = distance;
        next = slot;
        rect = r;
      }
    }
    if (!next || !rect) {
      if (!clean) {
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, canvas.width, canvas.height);
        clean = true;
      }
      return;
    }

    const photo = next.dataset.tilesPhoto;
    const loaded = photo ? getPhoto(photo) : getShape(next.dataset.tiles ?? '', (next.dataset.tilesTone as Tone) ?? 'dark');
    const shape: Shape | null = loaded ?? null;

    if (next !== current) {
      if (current?.dataset.tilesPhoto) settle(current, false);
      const jump = !currentVisible;
      current = next;
      lastTop = null;
      if (jump && shape) {
        // Nothing to fly from: start in place (first load) or loosely around the slot.
        const spread = started ? 1 : 0;
        const cell = Math.min(rect.width / shape.cols, rect.height / shape.rows);
        const ox = rect.left + (rect.width - cell * shape.cols) / 2;
        const oy = rect.top + (rect.height - cell * shape.rows) / 2;
        tiles.forEach((tile, i) => {
          const cellAt = shape.cells[Math.floor((i * shape.cells.length) / COUNT)];
          tile.x = ox + (cellAt.x + 0.5) * cell + (Math.random() - 0.5) * rect!.width * 0.7 * spread;
          tile.y = oy + (cellAt.y + 0.5) * cell + (Math.random() - 0.5) * rect!.height * 0.7 * spread;
          tile.vx = 0;
          tile.vy = 0;
          tile.size = cell;
          tile.c = cellAt.c;
        });
      }
    }
    if (!started) {
      started = true;
      document.documentElement.dataset.tilesOn = '';
    }

    const id = photo ?? `${next.dataset.tiles}|${next.dataset.tilesTone ?? ''}`;
    if (id !== shapeId) {
      shapeId = id;
      since = now;
      if (settled) settled = false;
      if (photo) settle(next, still);
    }
    // A picture that is still loading keeps the clock at zero; an unreadable one is simply shown.
    if (photo && loaded === undefined) since = now;
    const age = (now - since) / 1000;
    if (photo && !settled && (loaded === null || still || age > SETTLE)) {
      settled = true;
      settle(next, true);
    }
    const alphaTo = photo && settled ? 0 : 1;
    alpha += (alphaTo - alpha) * (alphaTo ? 0.4 : 0.09);

    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, vw, vh);
    clean = false;
    // The slot moved with the page: its tiles move with it.
    const shift = lastTop === null ? 0 : rect.top - lastTop;
    const slide = lastTop === null ? 0 : rect.left - lastLeft;
    lastTop = rect.top;
    lastLeft = rect.left;
    budget = Math.min(4, budget + dt / 16.67);
    const steps = Math.floor(budget);
    budget -= steps;
    if (!shape || (photo && still)) {
      for (const tile of tiles) {
        tile.x += slide;
        tile.y += shift;
      }
      return;
    }

    const cw = photo ? rect.width / shape.cols : Math.min(rect.width / shape.cols, rect.height / shape.rows);
    const ch = photo ? rect.height / shape.rows : cw;
    const ox = rect.left + (rect.width - cw * shape.cols) / 2;
    const oy = rect.top + (rect.height - ch * shape.rows) / 2;
    const wave = ((now / 1000) * 26) % 130 - 20;
    const total = shape.cells.length;
    g.globalAlpha = alpha < 0.01 ? 0 : alpha;

    for (let i = 0; i < COUNT; i += 1) {
      const tile = tiles[i];
      const cell = shape.cells[Math.floor((i * total) / COUNT)];
      const hx = ox + (cell.x + 0.5) * cw;
      const hy = oy + (cell.y + 0.5) * ch;
      tile.x += slide;
      tile.y += shift;
      if (still) {
        tile.x = hx;
        tile.y = hy;
        tile.size = cw;
      } else {
        for (let step = 0; step < steps; step += 1) {
          let ax = (hx - tile.x) * tile.k;
          let ay = (hy - tile.y) * tile.k;
          const ex = tile.x - mx;
          const ey = tile.y - my;
          const d2 = ex * ex + ey * ey;
          if (d2 < REPEL * REPEL) {
            const d = Math.sqrt(d2) || 1;
            const push = (1 - d / REPEL) * 5.5;
            ax += (ex / d) * push;
            ay += (ey / d) * push;
          }
          tile.vx = (tile.vx + ax) * 0.76;
          tile.vy = (tile.vy + ay) * 0.76;
          tile.x += tile.vx;
          tile.y += tile.vy;
          tile.size += (cw - tile.size) * 0.1;
        }
      }
      if (still || age > 0.18 + tile.r * 0.35) tile.c = cell.c;
      if (alpha < 0.01 || tile.y < -20 || tile.y > vh + 20) continue;

      // A soft light passes through the shape.
      const off = Math.abs(cell.x + cell.y * 0.5 - wave);
      const lit = !photo && !still && off < 4 ? 1 - off / 4 : 0;
      const w = tile.size * (photo ? 1.02 : 0.9 + lit * 0.26);
      const h = photo ? (w * ch) / cw : w;
      const lean = photo ? 0 : w * 0.12;
      const x = tile.x - w / 2;
      const y = tile.y - h / 2;
      g.fillStyle = tile.c;
      g.beginPath();
      g.moveTo(x + lean, y);
      g.lineTo(x + w, y);
      g.lineTo(x + w - lean, y + h);
      g.lineTo(x, y + h);
      g.fill();
    }
    g.globalAlpha = 1;
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onMove);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    delete document.documentElement.dataset.tilesOn;
    slots.forEach((slot) => slot.dataset.tilesPhoto && settle(slot, true));
  };
}
