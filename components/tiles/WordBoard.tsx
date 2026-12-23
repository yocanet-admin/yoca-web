'use client';

import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/reducedMotion';

/**
 * The lime band under the hero: a full-width board of the logo's slanted
 * tiles that spells the index line one word at a time ("Strateji. → Kimlik. →
 * …"). A front leaning like the Y sweeps across and turns the tiles; they also
 * swell under the pointer. The full line stays in the page as text; without
 * JavaScript or with "reduce motion" that text is what the band shows.
 */

const HOLD = 2100;
const SWEEP = 1100;

export default function WordBoard({ line }: { line: string }) {
  const reduced = usePrefersReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const box = host.current;
    const canvas = canvasRef.current;
    const g = canvas?.getContext('2d');
    const words = line.split('.').map((word) => word.trim()).filter(Boolean);
    if (reduced || !box || !canvas || !g || words.length === 0) return undefined;

    const rtl = document.documentElement.dir === 'rtl';
    let width = 0;
    let height = 0;
    let cell = 6;
    let cols = 0;
    let rows = 0;
    let boards: Uint8Array[] = [];
    let level = new Float32Array(0);
    let raf = 0;
    let index = 0;
    let started = 0;
    let mx = -999;
    let my = -999;
    let cancelled = false;

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = box.clientWidth;
      height = box.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = width < 640 ? 4.5 : Math.max(6, width / 230);
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      // The word starts on the same line as the page content.
      const content = box.querySelector('p')?.getBoundingClientRect();
      const left = box.getBoundingClientRect().left;
      const pad = Math.max(3, Math.round(((content?.left ?? left) - left) / cell));
      const q = 4;
      const sheet = document.createElement('canvas');
      sheet.width = cols * q;
      sheet.height = rows * q;
      const s = sheet.getContext('2d', { willReadFrequently: true });
      if (!s) return;
      const family = getComputedStyle(document.body).fontFamily;
      const font = (size: number) => `800 ${size}px ${family}`;
      s.font = font(100);
      const widest = Math.max(...words.map((word) => s.measureText(`${word}.`).width)) / 100;
      const size = Math.min(rows * q * 0.74, ((cols - pad * 2) * q) / widest);
      boards = words.map((word) => {
        s.clearRect(0, 0, sheet.width, sheet.height);
        s.font = font(size);
        s.textBaseline = 'alphabetic';
        s.textAlign = 'left';
        s.direction = rtl ? 'rtl' : 'ltr';
        const text = `${word}.`;
        const m = s.measureText(text);
        const x = rtl ? sheet.width - pad * q - m.width : pad * q;
        s.fillText(text, x, (sheet.height + size * 0.56) / 2);
        const data = s.getImageData(0, 0, sheet.width, sheet.height).data;
        const on = new Uint8Array(cols * rows);
        for (let y = 0; y < rows; y += 1) {
          for (let c = 0; c < cols; c += 1) on[y * cols + c] = data[((y * q + 2) * sheet.width + c * q + 2) * 4 + 3] > 120 ? 1 : 0;
        }
        return on;
      });
      level = new Float32Array(cols * rows);
    };

    const path = (x: number, y: number, size: number) => {
      const lean = size * 0.12;
      const l = x - size / 2;
      const t = y - size / 2;
      g.moveTo(l + lean, t);
      g.lineTo(l + size, t);
      g.lineTo(l + size - lean, t + size);
      g.lineTo(l, t + size);
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!started) started = now;
      let age = now - started;
      if (age > SWEEP + HOLD) {
        started = now;
        age = 0;
        index = (index + 1) % boards.length;
      }
      const target = boards[index];
      const span = cols + rows * 0.36;
      const front = (age / SWEEP) * (span + 26) - 13;
      g.clearRect(0, 0, width, height);
      const lit: number[] = [];
      g.fillStyle = 'rgba(13,14,18,0.17)';
      g.beginPath();
      for (let y = 0; y < rows; y += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = y * cols + c;
          const along = (rtl ? cols - 1 - c : c) + y * 0.36;
          const gap = front - along;
          if (gap > 0) level[i] += (target[i] - level[i]) * 0.2;
          const px = (c + 0.5) * cell;
          const py = (y + 0.5) * cell;
          const edge = age < SWEEP + 200 ? Math.max(0, 1 - Math.abs(gap) / 9) : 0;
          const dx = px - mx;
          const dy = py - my;
          const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 110);
          const size = cell * Math.min(1.02, 0.26 + level[i] * 0.66 + Math.max(edge * 0.5, near * 0.5) * (1 - level[i]));
          if (level[i] > 0.5) lit.push(px, py, size);
          else path(px, py, size);
        }
      }
      g.fill();
      g.fillStyle = '#0D0E12';
      g.beginPath();
      for (let i = 0; i < lit.length; i += 3) path(lit[i], lit[i + 1], lit[i + 2]);
      g.fill();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const r = box.getBoundingClientRect();
      mx = event.clientX - r.left;
      my = event.clientY - r.top;
    };
    const onLeave = () => {
      mx = -999;
    };
    const resize = new ResizeObserver(() => boards.length && box.clientWidth !== width && build());
    // Works only while the band is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(draw);
    });
    document.fonts.ready.then(() => {
      if (cancelled) return;
      build();
      if (boards.length === 0) return;
      setRunning(true);
      resize.observe(box);
      seen.observe(box);
      box.addEventListener('pointermove', onMove);
      box.addEventListener('pointerleave', onLeave);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      resize.disconnect();
      seen.disconnect();
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
      setRunning(false);
    };
  }, [line, reduced]);

  return (
    <div ref={host} className="relative z-[7] flex h-[132px] items-center overflow-hidden bg-yoca-lime text-black lg:h-[clamp(190px,17vw,300px)]">
      <div className="container-y">
        <p className={`text-[clamp(22px,4.4vw,64px)] font-extrabold leading-tight tracking-[-0.03em] ${running ? 'opacity-0' : ''}`}>{line}</p>
      </div>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
    </div>
  );
}
