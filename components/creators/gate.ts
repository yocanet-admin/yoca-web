import { HERO_TALL, HERO_WIDE, TALL_POSITION, TALL_QUERY, WIDE_POSITION } from '@/components/creators/photos';

/**
 * The passage between Yoca and Creators (V2), 1.2 seconds on one canvas.
 *
 *   0–180 ms    the page darkens, the Y leaves the header
 *   180–480     it grows in the middle, its three pieces part
 *   480–850     the shoot appears inside the pieces
 *   850–1200    the Y opens until the photograph fills the window
 *
 * The last frame is drawn with the crop of the hero, so the page can change
 * underneath without anything moving. Way back: a 400 ms fade with the Y.
 * Whatever happens, the layer is gone after five seconds.
 */
const PIECES = ['M0,16.71L1.36.62h16.18l-1.36,16.09H0Z', 'M25.49,16.71l-1.36,16.09H7.95l1.36-16.09h16.18Z', 'M42.59,69.04h-16.41l7.31-20.13h-18.06l1.23-16.09h22.9L50.92.62h16.51l-24.84,68.42Z'];
const FILL = ['#A2FF00', '#40C401', '#FFFFFF'];
const W = 67.43;
const H = 69.05;
/** A point deep inside the white stem: the Y opens around it. */
const EYE: [number, number] = [38.5, 41];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const between = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const inOut = (u: number) => (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2);
const out = (u: number) => 1 - (1 - u) ** 3;
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

/** Same crop as object-fit: cover with the given object-position. */
export function cover(image: HTMLImageElement, w: number, h: number, [px, py]: [number, number]) {
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
  const iw = image.naturalWidth * scale;
  const ih = image.naturalHeight * scale;
  return [(w - iw) * px, (h - ih) * py, iw, ih] as const;
}

let picture: { tall: boolean; image: HTMLImageElement; ready: Promise<unknown> } | null = null;
/** Called on hover or touch, so the photograph is usually there before the click. */
export function warm() {
  const tall = window.matchMedia(TALL_QUERY).matches;
  if (picture?.tall === tall) return picture;
  const image = new Image();
  image.decoding = 'async';
  image.src = tall ? HERO_TALL : HERO_WIDE;
  picture = { tall, image, ready: image.decode().catch(() => undefined) };
  return picture;
}

async function arrived(toCreators: boolean, limit: number) {
  const end = performance.now() + limit;
  while (performance.now() < end) {
    if (Boolean(document.querySelector('[data-creators]')) === toCreators) return true;
    await wait(20);
  }
  return false;
}

function play(duration: number, draw: (ms: number) => void) {
  return new Promise<void>((resolve) => {
    let start = 0;
    const frame = (now: number) => {
      if (!start) start = now;
      const ms = Math.min(duration, now - start);
      draw(ms);
      if (ms < duration) requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });
}

let busy = false;

export async function pass(toCreators: boolean, go: () => void, hard: () => void) {
  if (busy) return;
  busy = true;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483000';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.dataset.gate = '';
  const guard = window.setTimeout(() => {
    canvas.remove();
    busy = false;
  }, 5000);
  try {
    const g = canvas.getContext('2d');
    if (!g) throw new Error('no canvas');
    document.body.appendChild(canvas);
    // The main site's lime wipe must not follow this passage (creators.css).
    document.documentElement.dataset.passage = '';
    const paths = PIECES.map((d) => new Path2D(d));
    const logo = document.querySelector('header img')?.getBoundingClientRect();
    const small = logo && logo.height ? { x: logo.left, y: logo.top, s: logo.height / H } : { x: w / 2, y: 30, s: 0.5 };
    const size = Math.min(w, h) * 0.42;
    const mid = { x: (w - (size * W) / H) / 2, y: (h - size) / 2, s: size / H };
    const veil = (alpha: number) => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      g.fillStyle = `rgba(13,14,18,${alpha})`;
      g.fillRect(0, 0, w, h);
    };

    if (toCreators) {
      const { image, tall } = warm();
      const spot = tall ? TALL_POSITION : WIDE_POSITION;
      const parts: Array<[number, number]> = [[-7, -6], [-10, 5], [6, 3]];
      // Big enough for the stem to cover the farthest corner of the window.
      const far = (Math.hypot(w, h) / 5.2) * 1.05;
      const usable = () => image.complete && image.naturalWidth > 0;
      const photo = (alpha: number) => {
        if (!usable()) return;
        g.globalAlpha = alpha;
        g.drawImage(image, ...cover(image, w, h, spot));
        g.globalAlpha = 1;
      };
      const y = (ms: number) => {
        const up = out(between(ms, 60, 440));
        const x0 = mix(small.x, mid.x, up);
        const y0 = mix(small.y, mid.y, up);
        const s0 = mix(small.s, mid.s, up);
        const part = inOut(between(ms, 220, 560)) * (1 - inOut(between(ms, 700, 1000)));
        const open = inOut(between(ms, 640, 1180)) ** 1.25;
        const s = s0 * (far / s0) ** open;
        const cx = mix(x0 + EYE[0] * s0, w / 2, open);
        const cy = mix(y0 + EYE[1] * s0, h / 2, open);
        const seen = between(ms, 460, 720);
        paths.forEach((path, i) => {
          g.save();
          g.translate(cx + (parts[i][0] * part - EYE[0]) * s, cy + (parts[i][1] * part - EYE[1]) * s);
          g.scale(s, s);
          if (seen < 1 || !usable()) {
            g.fillStyle = usable() ? FILL[i] : ['#A2FF00', '#40C401', '#1c1813'][i];
            g.fill(path);
          }
          if (seen > 0) {
            g.clip(path);
            g.setTransform(dpr, 0, 0, dpr, 0, 0);
            photo(seen);
          }
          g.restore();
        });
      };
      await play(1200, (ms) => {
        veil(0.35 * between(ms, 0, 180) + 0.61 * between(ms, 180, 460));
        y(ms);
      });
      // Rest on the first frame of the hero, whatever the mask left open.
      const rest = () => {
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.fillStyle = '#1c1813';
        g.fillRect(0, 0, w, h);
        photo(1);
      };
      rest();
      if (!usable()) void image.decode().then(rest, () => undefined);
      go();
      if (!(await arrived(true, 3200))) hard();
      window.scrollTo({ top: 0, behavior: 'instant' });
      await wait(50);
      canvas.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' });
      await wait(140);
    } else {
      const y = (u: number) => {
        paths.forEach((path, i) => {
          g.save();
          g.translate(mix(mid.x, small.x, u), mix(mid.y, small.y, u));
          g.scale(mix(mid.s * 0.6, small.s, u), mix(mid.s * 0.6, small.s, u));
          g.fillStyle = FILL[i];
          g.fill(path);
          g.restore();
        });
      };
      await play(170, (ms) => {
        const u = out(ms / 170);
        veil(u);
        g.globalAlpha = u;
        y(1 - u * 0.5);
        g.globalAlpha = 1;
      });
      go();
      if (!(await arrived(false, 3200))) hard();
      await play(200, (ms) => {
        const u = ms / 200;
        veil(1 - u);
        g.globalAlpha = 1 - u;
        y(0.5 + out(u) * 0.5);
        g.globalAlpha = 1;
      });
    }
  } catch {
    // A passage that cannot play must never keep a visitor from the page.
    hard();
  } finally {
    window.clearTimeout(guard);
    canvas.remove();
    window.setTimeout(() => delete document.documentElement.dataset.passage, 1300);
    busy = false;
  }
}
