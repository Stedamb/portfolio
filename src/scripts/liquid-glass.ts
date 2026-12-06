/**
 * Liquid glass: elements marked `data-glass` get an SVG filter as their
 * backdrop-filter, which blurs the page behind them and bends it at their rim,
 * like the curved edge of a lens.
 *
 * Only Chromium renders SVG backdrop filters. Safari accepts the syntax and
 * draws nothing, so @supports can't tell; userAgentData is Chromium-only.
 * Elsewhere the elements keep their own CSS blur.
 *
 * `data-glass="name"` gives the filter a fixed id (`glass-name`), for CSS that
 * needs to point at it. `data-glass-blur` sets the blur radius (default 2).
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
export const liquidGlassSupported =
  typeof navigator !== 'undefined' && 'userAgentData' in navigator;

let nextId = 0;
const filters = new WeakMap<Element, SVGFilterElement>();

/**
 * The displacement map for a w × h box with corner radius r. Red pushes
 * sideways and green vertically: 0 one way, 255 the other, 128 not at all.
 * Both ramp across the box, and a blurred neutral core keeps the middle still,
 * so only the rim bends.
 *
 * Drawn once on a canvas and handed over as a PNG: as an SVG image, the filter
 * re-rasterized it on every frame the page repainted.
 */
function displacementMap(w: number, h: number, r: number, rim: number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const x = ctx.createLinearGradient(0, 0, w, 0);
  x.addColorStop(0, '#000');
  x.addColorStop(1, '#f00');
  ctx.fillStyle = x;
  ctx.fillRect(0, 0, w, h);

  const y = ctx.createLinearGradient(0, 0, 0, h);
  y.addColorStop(0, '#000');
  y.addColorStop(1, '#0f0');
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = y;
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = 'source-over';
  ctx.filter = `blur(${rim / 2}px)`;
  ctx.fillStyle = 'rgb(128, 128, 0)';
  ctx.beginPath();
  ctx.roundRect(rim, rim, w - 2 * rim, h - 2 * rim, Math.max(0, r - rim));
  ctx.fill();

  return canvas.toDataURL();
}

// One observer for every glass element: the map is drawn for one size, so it's
// redrawn whenever the element resizes (the navbar grows on hover).
const resizes =
  typeof ResizeObserver === 'undefined'
    ? undefined
    : new ResizeObserver((entries) => {
        for (const entry of entries) {
          const filter = filters.get(entry.target);
          if (!filter) continue;
          const w = Math.round(entry.borderBoxSize[0].inlineSize);
          const h = Math.round(entry.borderBoxSize[0].blockSize);
          if (!w || !h) continue;
          const radius = Math.min(
            parseFloat(getComputedStyle(entry.target).borderRadius) || 0,
            w / 2,
            h / 2
          );
          // Small buttons get a thinner, gentler rim than the navbar.
          const rim = Math.min(10, h / 3);
          const scale = -Math.min(28, h * 0.5);

          filter.setAttribute('width', String(w));
          filter.setAttribute('height', String(h));
          const image = filter.querySelector('feImage')!;
          image.setAttribute('width', String(w));
          image.setAttribute('height', String(h));
          image.setAttribute('href', displacementMap(w, h, radius, rim));
          // Negative: each rim pixel shows the page from further inside.
          filter.querySelector('feDisplacementMap')!.setAttribute('scale', String(scale));
        }
      });

function attach(el: HTMLElement) {
  if (filters.has(el)) return;
  const id = el.dataset.glass ? `glass-${el.dataset.glass}` : `glass-${nextId++}`;
  // Surfaces that carry text ask for a stronger blur, so the page behind
  // doesn't read through them.
  const blur = Number(el.dataset.glassBlur) || 2;

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  svg.innerHTML = `<filter id="${id}" x="0" y="0" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="blur"/>
    <feImage x="0" y="0" preserveAspectRatio="none" result="map"/>
    <feDisplacementMap in="blur" in2="map" xChannelSelector="R" yChannelSelector="G" result="bent"/>
    <feColorMatrix in="bent" type="saturate" values="1.6"/>
  </filter>`;
  el.append(svg);

  filters.set(el, svg.querySelector('filter')!);
  resizes?.observe(el);
  el.style.backdropFilter = `url(#${id})`;
  el.dataset.glassReady = '';
}

/** Turn every `data-glass` element on the page into liquid glass. */
export function initLiquidGlass() {
  if (!liquidGlassSupported || !resizes) return;
  document.documentElement.dataset.liquidGlass = '';
  document.querySelectorAll<HTMLElement>('[data-glass]').forEach(attach);
}

/** Stop watching the elements a page change is about to throw away. */
export function releaseLiquidGlass(keep: (el: Element) => boolean) {
  document.querySelectorAll('[data-glass-ready]').forEach((el) => {
    if (!keep(el)) resizes?.unobserve(el);
  });
}
