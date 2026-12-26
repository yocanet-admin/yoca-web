'use client';

import { useLayoutEffect } from 'react';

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
  // A layout effect: the stage, the place the visitor left and the first frame are all there before the first paint.
  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>('.st');
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const q = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
    const qa = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
    root.classList.add('st-on');
    // Back from an application: no entrance, no cards on the way, the same place at once.
    const left = window.history.state?.crY;
    const back = typeof left === 'number';
    root.classList.toggle('st-back', back);
    if (back) window.scrollTo({ top: left, behavior: 'instant' });

    const hero = q('.st-hero');
    const lens = q('.st-lens');
    const photo = lens.querySelector('img')!;
    const lime = q('.st-lime');
    const titles = qa('.st-title');
    const lines = qa('.st-l1, .st-l2');
    const over = q('.st-over');
    const bar = q('.st-bar');
    const cue = q('.st-cue');
    const arc = q('.st-arc');
    const arcHead = q('.st-arc-head');
    const arcList = q('.st-arc ul');
    const arcName = q<HTMLAnchorElement>('.st-arc-name');
    const cards = qa('.st-arc li');
    const say = q('.st-say');
    const sayWords = qa('.st-say span');
    const svc = q('.st-svc');
    const svcPin = q('.st-svc .st-pin');
    const layers = qa('.st-list > li');
    const floods = qa('.st-floods i');
    const deckBox = q('.st-deck');
    const deck = qa('.st-card');
    const ghosts = qa('.st-ghost');
    const call = q('.st-call');
    const coverBox = q('.st-cover-box');
    const cover = q('.st-cover');
    const strip = q('.st-strip');
    const end = q('.st-end');
    const marq = q('.st-marq > div');
    const big = q('.st-big');
    const bigChars = qa('.st-big span');
    const progress = q('.st-progress');

    const rtl = getComputedStyle(root).direction === 'rtl';
    let vw = 0, vh = 0, tall = false, total = 1;
    let cw = 0, ch = 0, arcTop = 0, origin = '23% 56%';
    let s = window.scrollY, last = -1, speed = 0, before = performance.now(), raf = 0;
    const at = new Map<HTMLElement, { top: number; h: number }>();
    const fit = (node: HTMLElement, rows: HTMLElement[][], width: number, cap: number) => {
      node.style.fontSize = '100px';
      const widest = Math.max(...rows.map((row) => row.reduce((sum, one) => sum + one.getBoundingClientRect().width, 0)));
      node.style.fontSize = `${Math.min(cap, (width / widest) * 100)}px`;
    };
    /** The cookie box of a first visit stands at the lower edge on wide screens: the service controls move above it. */
    const lift = () => {
      const box = document.querySelector('[data-cookie-banner]')?.getBoundingClientRect();
      const up = box && box.top > window.innerHeight * 0.4 ? Math.round(window.innerHeight - box.top) : 0;
      root.style.setProperty('--lift', `${up}px`);
      root.toggleAttribute('data-lift', up > 0);
    };
    const measure = () => {
      vw = document.documentElement.clientWidth;
      vh = q('.st-hero .st-pin').offsetHeight;
      tall = vw < 768 || vh > vw;
      total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      titles.forEach((one) => fit(one, Array.from(one.children).map((row) => [row as HTMLElement]), vw * (tall ? 0.9 : 0.88), vh * (tall ? 0.2 : 0.33)));
      fit(big, [bigChars], vw - 2 * (tall ? 16 : 36), vh * 0.6);
      [cw, ch] = [cards[0].offsetWidth, cards[0].offsetHeight];
      arcTop = arcHead.offsetTop + arcHead.offsetHeight;
      const box = deckBox.getBoundingClientRect();
      const pin = svcPin.getBoundingClientRect();
      origin = `${Math.round(box.left - pin.left + box.width / 2)}px ${Math.round(box.top - pin.top + box.height / 2)}px`;
      for (const one of [hero, say, svc, call, end, coverBox]) {
        const r = one.getBoundingClientRect();
        at.set(one, { top: r.top + window.scrollY, h: r.height });
      }
      lift();
      last = -1;
    };

    // ── Scene 1 ─────────────────────────────────────────────────────
    // On phones the arc is a row with one service in the middle: its full name stands below, the neighbours only show an edge.
    let centre = 0, shift = 0;
    const order = cards.map((card) => Number(card.dataset.j));
    const choose = (to: number) => {
      centre = clamp(to, 0, cards.length - 1);
      const card = cards[order.indexOf(centre)];
      const link = card.querySelector('a')!;
      arcName.href = link.getAttribute('href')!;
      arcName.firstElementChild!.textContent = link.textContent;
      cards.forEach((one) => one.toggleAttribute('data-mid', one === card));
      last = -1;
    };
    const drawHero = (p: number, a: number) => {
      const [w0, h0] = tall ? [vw * 0.62, vh * 0.44] : [vw * 0.25, vh * 0.62];
      const [s0, s1] = tall ? [0.8, 0.62] : [0.72, 0.6];
      const cy1 = tall ? arcTop + 18 + ch / 2 : vh * 0.53;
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
      over.style.clipPath = lens.style.clipPath;
      photo.style.transform = `translate3d(${tall ? 0 : -vw * 0.065 * small * scale}px, ${cy - vh / 2}px, 0) scale(${scale})`;
      lime.style.opacity = String(1 - range(a, 0.38, 0.8));
      lens.style.setProperty('--shade', String(0.34 * (1 - e1) * (closing ? 0 : 1)));
      lines.forEach((one) => { one.style.transform = `translate3d(${(one.classList.contains('st-l1') ? -1 : 1) * e1 * vw * 0.6}px, 0, 0)`; });
      titles.forEach((one) => { one.style.opacity = String(1 - range(e1, 0.5, 1)); });
      const shown = Math.max(1 - range(p, 0.03, 0.12), range(p, 0.74, 0.86));
      bar.style.opacity = String(shown);
      bar.style.transform = `translate3d(0, ${(1 - shown) * 24}px, 0)`;
      bar.style.pointerEvents = shown > 0.6 ? '' : 'none';
      cue.style.opacity = String(1 - range(p, 0.01, 0.06));
      if (tall) {
        if (p < 0.7 && centre) choose(0);
        // The opening photograph hands its place to the first service.
        const swap = range(p, 0.76, 0.84);
        lens.style.opacity = String(1 - swap);
        const pitch = cw + 12;
        cards.forEach((card, i) => {
          const d = order[i] - shift;
          const u = out(range(p, 0.5, 0.8));
          const mid = Math.abs(d) < 0.5 && Math.abs(shift - Math.round(shift)) < 0.01 && shift === 0;
          card.style.transform = `translate3d(${d * pitch + (mid ? 0 : Math.sign(d || 1) * vw * 0.8 * (1 - u))}px, ${cy1 - ch / 2}px, 0) scale(${1 - 0.06 * Math.min(1, Math.abs(d))})`;
          card.style.opacity = mid ? String(swap) : u > 0.001 ? '1' : '0';
        });
        arcName.style.opacity = String(range(p, 0.8, 0.88));
        arcName.style.top = `${cy1 + ch / 2 + 12}px`;
      } else {
        lens.style.opacity = '';
        const pitch = cw + 22;
        cards.forEach((card) => {
          const k = Number(card.style.getPropertyValue('--k'));
          const near = Math.abs(k);
          const u = out(range(p, 0.46 + 0.035 * near, 0.76 + 0.035 * near));
          const to = k * pitch * (1 + (0.07 * k * k) / 9);
          card.style.transform = `translate3d(${mix(to + Math.sign(k) * vw * 0.7, to, u)}px, ${cy1 - ch / 2}px, 0) rotateY(${mix(-Math.sign(k) * 78, -k * 11, u)}deg) scale(${1 + 0.05 * k * k})`;
          card.style.opacity = u > 0.001 ? '1' : '0';
        });
      }
      arc.toggleAttribute('data-on', p > 0.66);
      arc.style.pointerEvents = p > 0.8 ? 'auto' : 'none';
    };
    // A touch gives the focus before the click: what counts is which service stood in the middle when the finger came down.
    let atDown = -1, downX = 0;
    const cardOf = (event: Event) => { const card = (event.target as HTMLElement).closest('li'); return card ? order[cards.indexOf(card as HTMLElement)] : centre; };
    const pick = (event: Event) => {
      if (!tall) return;
      const j = cardOf(event);
      if (event.type === 'click') { if (atDown === -2 || (atDown >= 0 && j !== atDown)) event.preventDefault(); atDown = -1; }
      if (j !== centre) choose(j);
    };
    const arrows = (event: KeyboardEvent) => {
      atDown = -1;
      if (!tall || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
      event.preventDefault();
      choose(centre + (event.key === 'ArrowRight' ? 1 : -1));
      cards[order.indexOf(centre)].querySelector('a')?.focus({ preventScroll: true });
    };
    const down = (event: PointerEvent) => { downX = event.clientX; atDown = centre; };
    const up = (event: PointerEvent) => { if (tall && Math.abs(event.clientX - downX) > 44) { choose(centre + (event.clientX < downX ? 1 : -1)); atDown = -2; } };
    arcList.addEventListener('click', pick);
    arcList.addEventListener('focusin', pick);
    arcList.addEventListener('keydown', arrows);
    arcList.addEventListener('pointerdown', down);
    arcList.addEventListener('pointerup', up);

    // ── Scene 2 ─────────────────────────────────────────────────────
    const drawSay = () => {
      const { top, h } = at.get(say)!;
      const lit = range(s + vh, top + vh * 0.35, top + h + vh * 0.1) * (sayWords.length + 1);
      sayWords.forEach((one, i) => { one.style.opacity = (0.14 + 0.86 * clamp(lit - i)).toFixed(2); });
    };

    // ── Scene 3 ─────────────────────────────────────────────────────
    // One number says which service is on: the place of the scroll, rounded. The circle opens colour only. The words
    // are one layer at a time and are never cut: they leave, the colour and the photograph change, the words of the
    // new service arrive on their own colour. A quick turn has nothing left over to play: every frame chases the
    // number as it is now.
    const rest = [-3, 2.4, -1.6, 3, -2.2, 1.4];
    const open: number[] = layers.map((_, i) => (i ? 0 : 1));
    let shown = -1, alpha = 1;
    const drawServices = (dt: number, jump: boolean) => {
      const { top } = at.get(svc)!;
      const n = layers.length;
      const f = clamp((s - top) / (vh * STEP), 0, n - 1);
      const now = Math.round(clamp((window.scrollY - top) / (vh * STEP), 0, n - 1));
      const whole = jump || shown < 0;
      if (whole) { shown = now; alpha = 1; }
      else if (shown !== now) { alpha = Math.max(0, alpha - dt * 9); if (alpha === 0) shown = now; }
      let apart = 0;
      open.forEach((value, i) => {
        const to = i <= shown ? 1 : 0;
        open[i] = whole || Math.abs(to - value) < 0.004 ? to : value + (to - value) * (1 - Math.exp(-dt * 7.5));
        apart = Math.max(apart, Math.abs(to - open[i]));
      });
      if (shown === now && alpha < 1 && apart < 0.22) alpha = Math.min(1, alpha + dt * 6);
      const pw = svcPin.clientWidth;
      const hyp = Math.hypot(pw, vh);
      floods.forEach((flood, i) => {
        const seenNow = open[i] > 0 && (i === n - 1 || open[i + 1] < 1);
        if (i) flood.style.clipPath = open[i] >= 1 ? 'none' : `circle(${io(open[i]) * hyp}px at ${origin})`;
        flood.style.visibility = seenNow ? 'visible' : 'hidden';
        if (seenNow) ghosts[i].style.transform = `translate3d(${mix(pw * 0.6, -ghosts[i].offsetWidth * 0.6, range(f, i - 1, i + 1))}px, 0, 0)`;
      });
      layers.forEach((layer, i) => {
        const mine = i === shown && alpha > 0;
        layer.style.opacity = mine ? String(alpha) : '0';
        layer.style.visibility = mine ? 'visible' : 'hidden';
        layer.inert = !(mine && alpha > 0.5);
      });
      deck.forEach((card, i) => {
        const u = out(open[i]);
        const under = clamp(open.slice(i + 1).reduce((sum, one) => sum + one, 0), 0, 2);
        card.style.transform = `translate3d(0, ${(1 - u) * deckBox.clientHeight * 1.25}px, 0) rotate(${mix(i % 2 ? 14 : -14, rest[i % 6], u) + (i === now ? (f - now) * 5 : 0)}deg) scale(${1 - 0.045 * under})`;
        card.style.filter = under > 0.02 ? `brightness(${1 - 0.22 * Math.min(1, under)})` : '';
        card.style.visibility = open[i] > 0 && under < 2 ? 'visible' : 'hidden';
      });
      if (shown !== now || alpha < 1 || apart > 0) last = -1;
    };

    // ── Scene 4 ─────────────────────────────────────────────────────
    const drawCall = () => {
      const { top } = at.get(coverBox)!;
      const u = io(range(s + vh, top + vh * 0.12, top + vh * 0.78));
      cover.style.transform = `perspective(1600px) rotateY(${mix(rtl ? 16 : -16, 0, u)}deg) rotate(${mix(rtl ? 4 : -4, 0, u)}deg) scale(${mix(0.94, 1, u)})`;
      cover.style.setProperty('--lay', String(1 - u));
      strip.style.clipPath = `inset(0 ${rtl ? 0 : (1 - range(u, 0.6, 1)) * 100}% 0 ${rtl ? (1 - range(u, 0.6, 1)) * 100 : 0}%)`;
    };

    // ── Scene 5 ─────────────────────────────────────────────────────
    let run = 0;
    const drawEnd = (dt: number) => {
      const half = marq.scrollWidth / 2;
      run = (run + (70 + Math.abs(speed) * 26) * dt * (speed < -0.5 ? -1 : 1) + half) % half;
      marq.style.transform = `translate3d(${-run}px, 0, 0) skewX(${clamp(speed * -0.35, -9, 9)}deg)`;
      const { top, h } = at.get(end)!;
      const u = range(s + vh, top + h - big.offsetHeight * 0.9, top + h + 4);
      bigChars.forEach((one, i) => { one.style.transform = `translate3d(0, ${(1 - out(clamp(u * 1.9 - i * 0.11))) * 105}%, 0)`; });
    };

    // ── The loop ────────────────────────────────────────────────────
    const started = back || window.scrollY > 8 ? -INTRO * 2 : performance.now();
    const seen = (one: HTMLElement) => { const b = at.get(one)!; return s + vh > b.top - vh * 0.3 && s < b.top + b.h + vh * 0.3; };
    const frame = (time: number) => {
      const dt = Math.min(0.05, Math.max(0, (time - before) / 1000));
      before = time;
      const target = window.scrollY;
      // A jump (the way back, an address with a service, the end key) arrives at once; only real scrolling is followed softly.
      const far = Math.abs(target - s) > vh * 1.2;
      const jump = far || Math.abs(target - s) < 0.3;
      const next = jump ? target : s + (target - s) * (1 - Math.exp(-dt * 11));
      speed = jump ? speed * 0.8 : mix(speed, (next - s) / Math.max(dt, 0.001) / 60, 0.2);
      s = next;
      if (Math.abs(centre - shift) > 0.002) { shift = Math.abs(centre - shift) < 0.01 ? centre : shift + (centre - shift) * (1 - Math.exp(-dt * 13)); last = -1; }
      const a = clamp((time - started) / INTRO);
      if (seen(end)) drawEnd(dt);
      if (s === last && time - started > INTRO + 100) return;
      last = s;
      progress.style.transform = `scaleX(${clamp(target / total)})`;
      if (seen(hero)) { const b = at.get(hero)!; drawHero(clamp((s - b.top) / (b.h - vh)), a); }
      if (seen(say)) drawSay();
      if (seen(svc)) drawServices(dt, far);
      if (seen(call)) drawCall();
    };
    const loop = (time: number) => { raf = requestAnimationFrame(loop); frame(time); };

    // Titles outside the pinned scenes arrive once; found already on the screen, they simply stand there.
    const arrive = new IntersectionObserver((all) => all.forEach((one) => { if (one.isIntersecting) { one.target.setAttribute('data-in', '1'); arrive.unobserve(one.target); } }), { rootMargin: '0px 0px -14% 0px' });
    qa('[data-in]').forEach((one) => arrive.observe(one));

    // The buttons lean towards the pointer, the arc turns a little towards it.
    const lean = (event: PointerEvent) => {
      const b = (event.currentTarget as HTMLElement).getBoundingClientRect();
      (event.currentTarget as HTMLElement).style.translate = `${(event.clientX - b.left - b.width / 2) * 0.22}px ${(event.clientY - b.top - b.height / 2) * 0.3}px`;
    };
    const straight = (event: PointerEvent) => { (event.currentTarget as HTMLElement).style.translate = ''; };
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const magnets = fine ? qa('.cr-button') : [];
    magnets.forEach((one) => { one.addEventListener('pointermove', lean); one.addEventListener('pointerleave', straight); });
    const sway = (event: PointerEvent) => { if (!tall) arcList.style.transform = `rotateY(${(event.clientX / vw - 0.5) * 7}deg) rotateX(${(0.5 - event.clientY / vh) * 4}deg)`; };
    if (fine) hero.addEventListener('pointermove', sway);

    // The way back from an application lands where the visitor left, whatever height the page in between had.
    const keep = () => window.history.replaceState({ ...window.history.state, crY: window.scrollY }, '');
    const ways = qa('a[href*="/creators/"]');
    ways.forEach((one) => one.addEventListener('click', keep, true));
    // The browser may still put its own remembered place; until the visitor moves, ours stays.
    let mine = back;
    const free = () => { mine = false; };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((name) => window.addEventListener(name, free, { passive: true, once: true }));
    const hold = () => { if (mine && Math.abs(window.scrollY - left) > 2) { window.scrollTo({ top: left, behavior: 'instant' }); s = left; last = -1; } };
    window.addEventListener('scroll', hold, { passive: true });
    const release = window.setTimeout(free, 700);

    // The photographs of the scenes are asked for right after the first screen, so that none opens on an empty frame.
    let fetchAll = 0;
    const later = () => { fetchAll = window.setTimeout(() => qa<HTMLImageElement>('.st-arc img, .st-card img, .st-face-one[data-on] img').forEach((one) => { one.loading = 'eager'; }), back ? 0 : 400); };
    // Not before the title font and the cover are there: they are the first screen.
    Promise.all([document.fonts?.ready, document.readyState === 'complete' ? null : new Promise((done) => window.addEventListener('load', done, { once: true }))]).then(later);

    choose(0);
    measure();
    s = window.scrollY;
    frame(performance.now());
    const watch = new ResizeObserver(measure);
    watch.observe(root);
    const cookie = new MutationObserver(() => { lift(); });
    cookie.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fetchAll);
      window.clearTimeout(release);
      watch.disconnect();
      cookie.disconnect();
      arrive.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', hold);
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((name) => window.removeEventListener(name, free));
      hero.removeEventListener('pointermove', sway);
      arcList.removeEventListener('click', pick);
      arcList.removeEventListener('focusin', pick);
      arcList.removeEventListener('keydown', arrows);
      arcList.removeEventListener('pointerdown', down);
      arcList.removeEventListener('pointerup', up);
      ways.forEach((one) => one.removeEventListener('click', keep, true));
      magnets.forEach((one) => { one.removeEventListener('pointermove', lean); one.removeEventListener('pointerleave', straight); });
      root.classList.remove('st-on', 'st-back');
    };
  }, []);
  return null;
}
