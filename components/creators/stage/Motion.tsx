'use client';

import { useEffect, useLayoutEffect } from 'react';

/**
 * The engine of the stage (Home.tsx): one requestAnimationFrame loop for the
 * whole page. The scroll itself is never touched; what follows it is a smoothed
 * copy of its position, and every scene is arithmetic on that one number.
 * Reduced motion: nothing here runs and the page stays the plain document it is.
 */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const out = (t: number) => 1 - (1 - t) ** 3;
const io = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
/** Scroll distance of one service, in screen heights (stage.css, .st-svc). */
const STEP = 0.85;
const INTRO = 1500;

/** Before anything is parsed or painted: the stage has another height than the document, and the browser's way back needs the right one. */
export const STAGE_ON = "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.currentScript.parentElement.classList.add('st-on')";

export default function Motion() {
  // Coming here inside the app, the script above does not run; this does, before the scroll position is restored.
  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>('.st');
    if (root && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('st-on');
  }, []);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.st');
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const q = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
    const qa = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
    root.classList.add('st-on');

    const hero = q('.st-hero');
    const lens = q('.st-lens');
    const photo = lens.querySelector('img')!;
    const lime = q('.st-lime');
    const titles = qa('.st-title');
    const lines = qa('.st-l1, .st-l2');
    const bar = q('.st-bar');
    const cue = q('.st-cue');
    const arc = q('.st-arc');
    const cards = qa('.st-arc li');
    const say = q('.st-say');
    const sayWords = qa('.st-say span');
    const svc = q('.st-svc');
    const svcPin = q('.st-svc .st-pin');
    const items = qa('.st-list > li');
    const deck = qa('.st-card');
    const panels = qa('.st-panel');
    const floods = qa('.st-floods i');
    const ghosts = qa('.st-ghosts span');
    const rail = qa('.st-rail a');
    const roll = q('.st-roll b');
    const call = q('.st-call');
    const phone = q('.st-phone');
    const phoneImg = phone.querySelector('img')!;
    const chips = qa('.st-chips span');
    const end = q('.st-end');
    const marq = q('.st-marq > div');
    const big = q('.st-big');
    const bigChars = qa('.st-big span');
    const progress = q('.st-progress');

    const rtl = getComputedStyle(root).direction === 'rtl';
    let vw = 0, vh = 0, tall = false, total = 1;
    let cw = 0, ch = 0;
    const at = new Map<HTMLElement, { top: number; h: number }>();
    const fit = (node: HTMLElement, lines: HTMLElement[][], width: number, cap: number) => {
      node.style.fontSize = '100px';
      const widest = Math.max(...lines.map((line) => line.reduce((sum, one) => sum + one.getBoundingClientRect().width, 0)));
      node.style.fontSize = `${Math.min(cap, (width / widest) * 100)}px`;
    };
    const measure = () => {
      vw = document.documentElement.clientWidth;
      vh = q('.st-hero .st-pin').offsetHeight;
      tall = vw < 768 || vh > vw;
      total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      titles.forEach((one) => fit(one, Array.from(one.children).map((line) => [line as HTMLElement]), vw * (tall ? 0.9 : 0.88), vh * (tall ? 0.2 : 0.33)));
      fit(big, [bigChars], vw - 2 * (tall ? 16 : 36), vh * 0.6);
      [cw, ch] = [cards[0].offsetWidth, cards[0].offsetHeight];
      for (const one of [hero, say, svc, call, end, phone, ...chips]) {
        const r = one.getBoundingClientRect();
        at.set(one, { top: r.top + window.scrollY - (one === phone || chips.includes(one) ? currentY(one) : 0), h: r.height });
      }
      last = -1;
    };
    /** What this engine itself has moved an element by, so that measuring finds its resting place. */
    const moved = new WeakMap<HTMLElement, number>();
    const currentY = (one: HTMLElement) => moved.get(one) ?? 0;

    // ── Scene 1 ─────────────────────────────────────────────────────
    const drawHero = (p: number, a: number) => {
      const [w0, h0] = tall ? [vw * 0.62, vh * 0.44] : [vw * 0.25, vh * 0.62];
      const [s0, s1] = tall ? [0.8, 0.62] : [0.72, 0.6];
      const cy1 = vh * (tall ? 0.5 : 0.53);
      const e1 = io(range(p, 0, 0.32));
      const e2 = io(range(p, 0.44, 0.78));
      const closing = p >= 0.44;
      let w = closing ? mix(vw, cw, e2) : mix(w0, vw, e1);
      let h = closing ? mix(vh, ch, e2) : mix(h0, vh, e1);
      const cy = closing ? mix(vh / 2, cy1, e2) : mix(vh * (tall ? 0.4 : 0.5), vh / 2, e1);
      const r = closing ? mix(0, 14, e2) : mix(14, 0, e1);
      const scale = closing ? mix(1, s1, e2) : mix(s0, 1, e1);
      const small = closing ? e2 : 1 - e1;
      if (a < 1) { h *= out(range(a, 0, 0.5)); w = mix(3, w, out(range(a, 0.38, 1))); }
      const x = (vw - w) / 2;
      const y = cy - h / 2;
      lens.style.clipPath = `inset(${y}px ${x}px ${vh - y - h}px ${x}px round ${r}px)`;
      photo.style.transform = `translate3d(${tall ? 0 : -vw * 0.065 * small * scale}px, ${cy - vh / 2}px, 0) scale(${scale})`;
      lime.style.opacity = String(1 - range(a, 0.38, 0.8));
      lines.forEach((one) => { one.style.transform = `translate3d(${(one.classList.contains('st-l1') ? -1 : 1) * e1 * vw * 0.6}px, 0, 0)`; });
      titles.forEach((one) => { one.style.opacity = String(1 - range(e1, 0.5, 1)); });
      const shown = Math.max(1 - range(p, 0.03, 0.12), range(p, 0.74, 0.86));
      bar.style.opacity = String(shown);
      bar.style.transform = `translate3d(0, ${(1 - shown) * 24}px, 0)`;
      bar.style.pointerEvents = shown > 0.6 ? '' : 'none';
      cue.style.opacity = String(1 - range(p, 0.01, 0.06));
      const pitch = cw + (tall ? 14 : 22);
      cards.forEach((card) => {
        const k = Number(card.style.getPropertyValue('--k'));
        const near = Math.abs(k);
        const u = out(range(p, 0.46 + 0.035 * near, 0.76 + 0.035 * near));
        const to = k * pitch * (1 + (0.07 * k * k) / 9);
        card.style.transform = `translate3d(${mix(to + Math.sign(k) * vw * 0.7, to, u)}px, ${cy1 - ch / 2}px, 0) rotateY(${mix(-Math.sign(k) * 78, -k * 11, u)}deg) scale(${1 + 0.05 * k * k})`;
        card.style.opacity = u > 0.001 ? '1' : '0';
      });
      arc.toggleAttribute('data-on', p > 0.66);
      arc.style.pointerEvents = p > 0.8 ? 'auto' : 'none';
    };

    // ── Scene 2 ─────────────────────────────────────────────────────
    const drawSay = (s: number) => {
      const { top, h } = at.get(say)!;
      const lit = range(s + vh, top + vh * 0.35, top + h + vh * 0.1) * (sayWords.length + 1);
      sayWords.forEach((one, i) => { one.style.opacity = (0.14 + 0.86 * clamp(lit - i)).toFixed(2); });
    };

    // ── Scene 3 ─────────────────────────────────────────────────────
    const rest = [-3, 2.4, -1.6, 3, -2.2, 1.4];
    let active = -1;
    const drawServices = (s: number) => {
      const { top } = at.get(svc)!;
      const n = items.length;
      const f = clamp((s - top) / (vh * STEP), 0, n - 1);
      const pw = svcPin.clientWidth;
      const hyp = Math.hypot(pw, vh);
      deck.forEach((card, i) => {
        const u = i ? out(range(f, i - 0.8, i - 0.12)) : 1;
        const under = clamp(f - i, 0, 2);
        card.style.transform = `translate3d(0, ${(1 - u) * vh * 1.05}px, 0) rotate(${mix(i % 2 ? 16 : -16, rest[i % 6], u)}deg) scale(${1 - 0.045 * under})`;
        card.style.filter = under > 0.02 ? `brightness(${1 - 0.22 * Math.min(1, under)})` : '';
      });
      floods.forEach((flood, j) => {
        const u = io(range(f, j + 1 - 0.8, j + 1 - 0.1));
        flood.style.clipPath = `circle(${u * hyp}px at ${tall ? '50% 32%' : rtl ? '72% 56%' : '28% 56%'})`;
      });
      ghosts.forEach((ghost, i) => {
        const u = range(f, i - 0.95, i + 0.95);
        ghost.style.transform = `translate3d(${mix(pw, -ghost.offsetWidth, u)}px, 0, 0)`;
        ghost.style.visibility = u > 0 && u < 1 ? 'visible' : 'hidden';
      });
      const now = clamp(Math.floor(f + 0.42), 0, n - 1);
      if (now !== active) {
        active = now;
        items.forEach((one, i) => one.toggleAttribute('data-on', i === now));
        panels.forEach((one, i) => { one.inert = i !== now; });
        rail.forEach((one, i) => one.toggleAttribute('data-on', i === now));
        svcPin.dataset.tone = items[now].dataset.tone;
        roll.style.transform = `translate3d(0, ${-now}em, 0)`;
      }
    };

    // ── Scene 4 ─────────────────────────────────────────────────────
    const drawCall = (s: number) => {
      const mid = s + vh / 2;
      for (const chip of chips) {
        const { top, h } = at.get(chip)!;
        const y = (mid - top - h / 2) * Number(chip.dataset.par);
        moved.set(chip, y);
        chip.style.transform = `translate3d(0, ${y}px, 0) rotate(var(--r))`;
      }
      const { top, h } = at.get(phone)!;
      const u = range(mid, top - vh * 0.5, top + h + vh * 0.5);
      phone.style.transform = `rotate(${mix(-7, 3, u)}deg)`;
      phoneImg.style.transform = `translate3d(0, ${mix(-6, 6, u)}%, 0) scale(1.16)`;
    };

    // ── Scene 5 ─────────────────────────────────────────────────────
    let run = 0;
    const drawEnd = (s: number, speed: number, dt: number) => {
      const half = marq.scrollWidth / 2;
      run = (run + (70 + Math.abs(speed) * 26) * dt * (speed < -0.5 ? -1 : 1) + half) % half;
      marq.style.transform = `translate3d(${-run}px, 0, 0) skewX(${clamp(speed * -0.35, -9, 9)}deg)`;
      const { top, h } = at.get(end)!;
      const u = range(s + vh, top + h - big.offsetHeight * 0.9, top + h + 4);
      bigChars.forEach((one, i) => { one.style.transform = `translate3d(0, ${(1 - out(clamp(u * 1.9 - i * 0.11))) * 105}%, 0)`; });
    };

    // ── The loop ────────────────────────────────────────────────────
    let s = window.scrollY, last = -1, speed = 0, before = performance.now(), raf = 0;
    const started = window.scrollY > 8 ? -INTRO : performance.now();
    const seen = (one: HTMLElement, y: number) => { const b = at.get(one)!; return y + vh > b.top - vh * 0.3 && y < b.top + b.h + vh * 0.3; };
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (time - before) / 1000);
      before = time;
      const target = window.scrollY;
      const next = Math.abs(target - s) < 0.3 ? target : s + (target - s) * (1 - Math.exp(-dt * 11));
      speed = mix(speed, (next - s) / Math.max(dt, 0.001) / 60, 0.2);
      s = next;
      const a = clamp((time - started) / INTRO);
      const still = s === last && a >= 1 && time - started > INTRO + 100;
      if (seen(end, s)) drawEnd(s, speed, dt);
      if (still) return;
      last = s;
      progress.style.transform = `scaleX(${clamp(target / total)})`;
      if (seen(hero, s)) { const b = at.get(hero)!; drawHero(clamp((s - b.top) / (b.h - vh)), a); }
      if (seen(say, s)) drawSay(s);
      if (seen(svc, s)) drawServices(s);
      if (seen(call, s)) drawCall(s);
    };

    // Titles and paragraphs outside the pinned scenes arrive once.
    const arrive = new IntersectionObserver((all) => all.forEach((one) => { if (one.isIntersecting) { one.target.setAttribute('data-in', '1'); arrive.unobserve(one.target); } }), { rootMargin: '0px 0px -14% 0px' });
    qa('[data-in]').forEach((one) => arrive.observe(one));

    // The buttons lean towards the pointer.
    const lean = (event: PointerEvent) => {
      const b = (event.currentTarget as HTMLElement).getBoundingClientRect();
      (event.currentTarget as HTMLElement).style.translate = `${(event.clientX - b.left - b.width / 2) * 0.22}px ${(event.clientY - b.top - b.height / 2) * 0.3}px`;
    };
    const straight = (event: PointerEvent) => { (event.currentTarget as HTMLElement).style.translate = ''; };
    const magnets = window.matchMedia('(hover: hover) and (pointer: fine)').matches ? qa('.cr-button') : [];
    magnets.forEach((one) => { one.addEventListener('pointermove', lean); one.addEventListener('pointerleave', straight); });

    // The arc turns a little towards the pointer.
    const arcList = q('.st-arc ul');
    const sway = (event: PointerEvent) => { arcList.style.transform = `rotateY(${(event.clientX / vw - 0.5) * 7}deg) rotateX(${(0.5 - event.clientY / vh) * 4}deg)`; };
    if (magnets.length) hero.addEventListener('pointermove', sway);

    // The way back from an application lands where the visitor left, whatever height the page in between had.
    const keep = () => window.history.replaceState({ ...window.history.state, crY: window.scrollY }, '');
    const ways = qa('a[href*="/creators/"]');
    ways.forEach((one) => one.addEventListener('click', keep, true));
    const left = window.history.state?.crY;
    if (typeof left === 'number') requestAnimationFrame(() => { if (Math.abs(window.scrollY - left) > 40) window.scrollTo({ top: left, behavior: 'instant' }); });

    // The photographs of the arc and the deck are asked for right after the first screen, so that no scene opens on an empty frame.
    const fetchAll = window.setTimeout(() => qa<HTMLImageElement>('.st-arc img, .st-card img, .st-phone img').forEach((one) => { one.loading = 'eager'; }), 900);

    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(root);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fetchAll);
      watch.disconnect();
      arrive.disconnect();
      window.removeEventListener('resize', measure);
      hero.removeEventListener('pointermove', sway);
      ways.forEach((one) => one.removeEventListener('click', keep, true));
      magnets.forEach((one) => { one.removeEventListener('pointermove', lean); one.removeEventListener('pointerleave', straight); });
      root.classList.remove('st-on');
    };
  }, []);
  return null;
}
