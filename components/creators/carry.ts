/**
 * From a choice into its application (Way.tsx). The page is changed by the
 * router as always; this only keeps one thing in sight while it happens:
 *
 *   the photograph   when the picture of the next page is on the screen: it moves
 *                    to its place there, scaled as a whole, inside the lime corners
 *   the button       otherwise: its colour grows into a band and lands as the
 *                    line of the first field
 *
 * Nothing waits for it. A page that needs longer than PATIENCE simply opens.
 */
const PATIENCE = 600;
const FLIGHT = 420;
const EASE = 'cubic-bezier(0.3, 0.75, 0.15, 1)';
const LIME = '#a2ff00';

interface Look { box: DOMRect; at: [number, number] }
const lookOf = (image: HTMLImageElement, box: DOMRect): Look => ({ box, at: getComputedStyle(image).objectPosition.split(' ').map((one) => parseFloat(one) / 100) as [number, number] });

/** The share of the picture that is really to be seen below the header. */
function seen(node: HTMLElement) {
  const b = node.getBoundingClientRect();
  if (!b.width || getComputedStyle(node).visibility === 'hidden') return 0;
  const head = document.querySelector('.cr-head')?.getBoundingClientRect().bottom ?? 0;
  return Math.max(0, Math.min(b.bottom, window.innerHeight) - Math.max(b.top, head)) / Math.min(b.height, window.innerHeight - head);
}

let stop: (() => void) | null = null;

export function carry(link: HTMLElement, photo: string, go: () => void) {
  stop?.();
  const layer = document.createElement('div');
  layer.className = 'cr-carry';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);

  const source = Array.from(document.querySelectorAll<HTMLElement>(`[data-way="${photo}"]`)).find((one) => seen(one) > 0.4);
  const old = source?.querySelector('img');
  let copy: HTMLImageElement | null = null;
  let from: Look | null = null;
  let band: HTMLElement | null = null;
  if (old?.complete && old.naturalWidth) {
    from = lookOf(old, old.getBoundingClientRect());
    copy = new Image();
    copy.src = old.currentSrc;
    copy.decode().catch(() => undefined);
  } else {
    const start = (link.querySelector<HTMLElement>('[data-band]') ?? link).getBoundingClientRect();
    const colour = getComputedStyle(link).backgroundColor;
    band = document.createElement('i');
    band.style.cssText = `top:${start.top}px;height:${start.height}px;background:${colour === 'rgba(0, 0, 0, 0)' || colour === 'rgb(10, 10, 10)' ? LIME : colour}`;
    layer.append(band);
    band.animate([{ clipPath: `inset(0 ${window.innerWidth - start.right}px 0 ${start.left}px)` }, { clipPath: 'inset(0)' }], { duration: 170, easing: EASE, fill: 'both' });
  }

  let hidden: HTMLElement | null = null;
  const end = () => {
    watch.disconnect();
    window.clearTimeout(timer);
    window.removeEventListener('popstate', end);
    if (hidden) hidden.style.visibility = '';
    delete document.documentElement.dataset.crCarry;
    layer.remove();
    if (stop === end) stop = null;
  };
  stop = end;

  const land = async (page: HTMLElement) => {
    window.clearTimeout(timer);
    document.documentElement.dataset.crCarry = '';
    // The next page starts at its top, whatever the scroll position says in this very moment.
    const place = (node: Element) => { const b = node.getBoundingClientRect(); return new DOMRect(b.x, b.y + window.scrollY, b.width, b.height); };
    if (copy && from) {
      const figure = page.querySelector<HTMLElement>('.cr-intake-photo');
      // Of several portraits in the place (the covers of the application page) the one that is shown.
      const target = figure?.querySelector<HTMLImageElement>('[data-on] img') ?? figure?.querySelector('img');
      if (!figure || !target) return end();
      const to = lookOf(target, place(target));
      hidden = figure;
      figure.style.visibility = 'hidden';
      const cover = (l: Look) => Math.max(l.box.width / copy!.naturalWidth, l.box.height / copy!.naturalHeight);
      const [w, h] = [copy.naturalWidth * cover(to), copy.naturalHeight * cover(to)];
      copy.style.cssText = `width:${w}px;height:${h}px`;
      const frame = (l: Look) => {
        const k = cover(l) / cover(to);
        const x = l.box.x + (l.box.width - w * k) * l.at[0];
        const y = l.box.y + (l.box.height - h * k) * l.at[1];
        return { transform: `translate(${x}px, ${y}px) scale(${k})`, clipPath: `inset(${(l.box.y - y) / k}px ${w - (l.box.right - x) / k}px ${h - (l.box.bottom - y) / k}px ${(l.box.x - x) / k}px)` };
      };
      layer.append(copy);
      const flight = copy.animate([frame(from), frame(to)], { duration: FLIGHT, easing: EASE, fill: 'both' });
      ([['left', 'top'], ['right', 'top'], ['left', 'bottom'], ['right', 'bottom']] as const).forEach(([side, edge]) => {
        const mark = document.createElement('b');
        mark.dataset.at = `${side} ${edge}`;
        layer.append(mark);
        const spot = ({ box }: Look) => `translate(${box[side] - (side === 'right' ? 22 : 0)}px, ${box[edge] - (edge === 'bottom' ? 22 : 0)}px)`;
        mark.animate([{ transform: spot(from!) }, { transform: spot(to) }], { duration: FLIGHT, easing: EASE, fill: 'both' });
        mark.animate([{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: FLIGHT, fill: 'both' });
      });
      await flight.finished.catch(() => undefined);
      // Its own copy of the picture may still be on the way; the travelled one stays a moment longer.
      await Promise.race([target.decode().catch(() => undefined), new Promise((done) => { window.setTimeout(done, 1500); })]);
      return end();
    }
    if (!band) return end();
    const now = band.getBoundingClientRect();
    const field = Array.from(page.querySelectorAll<HTMLElement>('#in-company, #in-name')).map(place).find((b) => b.bottom < window.innerHeight);
    const goal = field ?? (() => { const b = place(page.querySelector('h1') ?? page); return new DOMRect(b.x, b.y, b.width, Math.min(b.height, 200)); })();
    const k = 3 / now.height;
    await band.animate([
      { transform: 'none', clipPath: 'inset(0)' },
      { transform: `translateY(${goal.bottom - 3 - now.top}px) scaleY(${k})`, clipPath: `inset(0 ${window.innerWidth - goal.right}px 0 ${goal.x}px)`, background: LIME, offset: 0.78 },
      { transform: `translateY(${goal.bottom - 3 - now.top}px) scaleY(${k})`, clipPath: document.dir === 'rtl' || document.documentElement.dir === 'rtl' ? `inset(0 ${window.innerWidth - goal.right}px 0 ${goal.right}px)` : `inset(0 ${window.innerWidth - goal.x}px 0 ${goal.x}px)`, background: LIME },
    ], { duration: FLIGHT + 60, easing: EASE, fill: 'both' }).finished.catch(() => undefined);
    end();
  };

  // Seen between the change of the page and the next painted frame, so both stand in the same picture.
  const watch = new MutationObserver(() => {
    const page = document.querySelector<HTMLElement>('[data-intake]');
    if (!page) return;
    watch.disconnect();
    void land(page);
  });
  watch.observe(document.body, { childList: true, subtree: true });
  const timer = window.setTimeout(end, PATIENCE);
  window.addEventListener('popstate', end);
  go();
}
