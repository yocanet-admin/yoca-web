import { FILM_GROUND, type FilmKey } from '@/lib/creators/films';

/**
 * The passage between the two worlds, drawn above the page while the router
 * changes it. To Creators: the page steps back, the Y flies to the middle and
 * comes apart, films close over the screen, the new lockup lands, the films
 * leave. Back to Yoca: three slanted lime panels close and open, faster.
 * Whatever happens, the layer is gone after five seconds.
 */
const SVG = 'http://www.w3.org/2000/svg';
const MARK: Array<[string, string]> = [
  ['#A2FF00', 'M0,16.71L1.36.62h16.18l-1.36,16.09H0Z'],
  ['#40C401', 'M25.49,16.71l-1.36,16.09H7.95l1.36-16.09h16.18Z'],
  ['#FFFFFF', 'M42.59,69.04h-16.41s7.31-20.13,7.31-20.13h-9.96v-.02h-8.1l1.23-16.09h14.66v.06s8.24,0,8.24,0L50.92.62h16.51l-24.83,68.42Z'],
];
const EASE = 'cubic-bezier(.7,0,.2,1)';
const OUT = 'cubic-bezier(.16,1,.3,1)';
const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));
const make = (tag: string, css: string, parent: HTMLElement) => {
  const el = document.createElement(tag);
  el.style.cssText = css;
  parent.appendChild(el);
  return el;
};

/** Resolves when the page of the other world stands (or after `limit`). */
async function arrived(toCreators: boolean, limit: number) {
  const end = performance.now() + limit;
  while (performance.now() < end) {
    if (Boolean(document.querySelector('[data-creators]')) === toCreators) return true;
    await wait(30);
  }
  return false;
}

let busy = false;
export const isPassing = () => busy;

export async function pass(toCreators: boolean, go: () => void, hard: () => void) {
  if (busy) return;
  busy = true;
  const layer = make('div', 'position:fixed;inset:0;z-index:2147483000;overflow:hidden;pointer-events:auto;contain:strict', document.body);
  layer.setAttribute('aria-hidden', 'true');
  layer.dataset.gate = '';
  const clear = () => {
    layer.remove();
    busy = false;
  };
  const guard = window.setTimeout(clear, 5000);
  const phone = window.innerWidth < 768;
  const main = document.getElementById('main');
  main?.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.94)', opacity: 0.35 }], { duration: 420, easing: EASE, fill: 'forwards' });
  try {
    if (toCreators) {
      const films: FilmKey[] = phone ? ['fashion', 'creator', 'beauty'] : ['fashion', 'gaming', 'creator', 'food', 'beauty'];
      const size = Math.min(window.innerWidth, window.innerHeight) * 0.34;
      const veil = make('div', 'position:absolute;inset:0;background:#0D0E12;opacity:0', layer);
      veil.animate([{ opacity: 0 }, { opacity: 0.88 }], { duration: 300, fill: 'forwards' });
      const svg = document.createElementNS(SVG, 'svg');
      svg.setAttribute('viewBox', '0 0 67.43 69.05');
      svg.style.cssText = `position:absolute;left:50%;top:50%;width:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;overflow:visible;z-index:2`;
      const pieces = MARK.map(([fill, d]) => {
        const path = document.createElementNS(SVG, 'path');
        path.setAttribute('fill', fill);
        path.setAttribute('d', d);
        svg.appendChild(path);
        return path;
      });
      layer.appendChild(svg);
      const from = document.querySelector('header img')?.getBoundingClientRect();
      const dx = from ? from.left + from.height / 2 - window.innerWidth / 2 : 0;
      const dy = from ? from.top + from.height / 2 - window.innerHeight / 2 : 0;
      svg.animate([{ transform: `translate(${dx}px,${dy}px) scale(${from ? from.height / size : 0.2})` }, { transform: 'none' }], { duration: 430, easing: OUT, fill: 'both' });
      await wait(330);
      [[-34, -40], [-52, 26], [46, 22]].forEach(([x, y], i) => pieces[i].animate([{ transform: 'none' }, { transform: `translate(${x}px,${y}px)` }], { duration: 480, easing: EASE, fill: 'forwards' }));
      const width = 100 / films.length;
      const panels = films.map((film, i) => {
        const panel = make('div', `position:absolute;top:-1px;bottom:-1px;left:${i * width - 0.1}%;width:${width + 0.2}%;overflow:hidden;background:${FILM_GROUND[film]} url(/creators/films/${film}.jpg) center/cover`, layer);
        panel.animate([{ transform: `translateY(${i % 2 ? '' : '-'}101%)` }, { transform: 'none' }], { duration: 430, delay: 50 + Math.abs(i - (films.length - 1) / 2) * 55, easing: OUT, fill: 'both' });
        return panel;
      });
      await wait(500);
      svg.remove();
      veil.remove();
      const lock = make('img', `position:absolute;left:50%;top:50%;width:min(720px,82vw);z-index:3;transform:translate(-50%,-50%)`, layer) as HTMLImageElement;
      lock.src = '/creators/brand/creators-horizontal-dark-ground.svg';
      const plate = make('div', 'position:absolute;left:-2%;right:-2%;top:50%;height:min(190px,34vw);background:#0A0A0A;z-index:2;transform:translateY(-50%) rotate(-3deg)', layer);
      plate.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 300, easing: OUT, fill: 'both' });
      lock.animate([{ transform: 'translate(-50%,-50%) scale(.7) rotate(-3deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(-3deg)', opacity: 1 }], { duration: 300, delay: 90, easing: OUT, fill: 'both' });
      // The page changes only now, when nothing of it can be seen.
      await wait(60);
      go();
      const [ok] = await Promise.all([arrived(true, 3200), wait(320)]);
      if (!ok) hard();
      [plate, lock].forEach((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }));
      const last = panels.map((panel, i) => panel.animate([{ transform: 'none' }, { transform: `translateY(${i % 2 ? '-' : ''}101%)` }], { duration: 400, delay: 30 + i * 28, easing: EASE, fill: 'forwards' }));
      await Promise.all(last.map((a) => a.finished));
    } else {
      const panels = [0, 1, 2].map((i) => {
        const panel = make('div', `position:absolute;top:-1px;bottom:-1px;left:${i * 33.34 - 6}%;width:46%;background:${['#A2FF00', '#40C401', '#0D0E12'][i]};clip-path:polygon(14% 0,100% 0,86% 100%,0 100%)`, layer);
        if (i === 0) panel.style.left = '-16%', (panel.style.width = '58%');
        if (i === 2) panel.style.width = '60%';
        panel.animate([{ transform: 'translateX(130vw)' }, { transform: 'none' }], { duration: 380, delay: i * 45, easing: OUT, fill: 'both' });
        return panel;
      });
      await wait(430);
      go();
      const ok = await arrived(false, 3200);
      await wait(60);
      if (!ok) hard();
      await Promise.all(panels.map((panel, i) => panel.animate([{ transform: 'none' }, { transform: 'translateX(-160vw)' }], { duration: 400, delay: i * 40, easing: EASE, fill: 'forwards' }).finished));
    }
  } catch {
    // An unsupported animation must never keep a visitor from the page.
    hard();
  } finally {
    window.clearTimeout(guard);
    main?.getAnimations().forEach((animation) => animation.cancel());
    clear();
  }
}
