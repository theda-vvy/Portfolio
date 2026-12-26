/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Layered loops are each one labelled image. */
'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { Band, HIGH, LEFT, MOTION, REDUCED, RIGHT, ROOT, clamp, ease, mix, useLive } from '@/components/tiva/tiva-motion';
import { posters, wall } from '@/lib/tiva-posters';

/*
 * The pieces made for this page out of Tiva's own parts: the symbol as a window, the band as a floor, the pattern as
 * a surface that answers the pointer, and a wall of every poster. Nothing here is drawn from scratch.
 */

const moving = () => document.documentElement.dataset.tivaMotion !== 'off' && !window.matchMedia(REDUCED).matches;
const mod = (value: number, size: number) => ((value % size) + size) % size;

/** Follows the pointer over an element, from -1 to 1 on each axis, and returns to the middle when it leaves. */
function usePointer(ref: RefObject<HTMLElement | null>) {
  const point = useRef({ x: 0, y: 0, inside: false });
  useEffect(() => {
    const element = ref.current!;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = element.getBoundingClientRect();
      point.current = { x: (event.clientX - box.left) / box.width * 2 - 1, y: (event.clientY - box.top) / box.height * 2 - 1, inside: true };
    };
    const leave = () => { point.current = { x: 0, y: 0, inside: false }; };
    element.addEventListener('pointermove', move); element.addEventListener('pointerleave', leave);
    return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); };
  }, [ref]);
  return point;
}

const read = <T,>(ref: RefObject<T>) => ref.current;

/** Runs a draw function every frame while live. It receives the seconds since the last frame. */
function useFrames(live: boolean, draw: (step: number) => void) {
  useEffect(() => {
    if (!live) return;
    let frame = 0; let before = performance.now();
    const loop = (now: number) => { draw(Math.min(.1, (now - before) / 1000)); before = now; frame = requestAnimationFrame(loop); };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [live, draw]);
}

/** Matches a canvas to the size it is shown at. */
function fit(canvas: HTMLCanvasElement) {
  const scale = Math.min(window.devicePixelRatio, 1.75); const width = Math.round(canvas.clientWidth * scale); const height = Math.round(canvas.clientHeight * scale);
  if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
  return canvas.getContext('2d')!;
}

/* ---------- The opening ---------- */

const SCENES = ['o1', 'o2', 'o3', 'o4']; const SLIDE = 5.8; const GROW = 2.6; const OPEN = 4.5;

function cover(context: CanvasRenderingContext2D, image: HTMLImageElement, scale: number, dx: number, dy: number) {
  const { width, height } = context.canvas; const size = Math.max(width / image.naturalWidth, height / image.naturalHeight) * scale;
  const w = image.naturalWidth * size; const h = image.naturalHeight * size;
  context.drawImage(image, (width - w) / 2 + dx * (w - width) / 2, (height - h) / 2 + dy * (h - height) / 2, w, h);
}

/** The next picture arrives through the six bars of the symbol, which then open until they fill the frame. */
function drawOpening(context: CanvasRenderingContext2D, images: HTMLImageElement[], time: number, lean: { x: number; y: number }) {
  const { width, height } = context.canvas; const index = Math.floor(time / SLIDE) % images.length; const at = time % SLIDE;
  const now = images[index]; const next = images[(index + 1) % images.length];
  const zoom = (age: number) => 1.12 - age * .008;
  if (now.naturalWidth) cover(context, now, zoom(at + SLIDE - GROW), lean.x, lean.y);
  if (at < GROW || !next.naturalWidth) return;
  const open = ease((at - OPEN) / (SLIDE - OPEN - .05)); const unit = Math.min(height * .74 / 43.07, width * .84 / 61.53);
  const left = width / 2 - 30.77 * unit; const top = height / 2 - 31.4 * unit;
  context.save(); context.beginPath();
  for (let row = 0; row < 3; row++) {
    // The lowest step is laid first, and the two sides take turns.
    const [lx, ly, lw] = LEFT[row]; const [rx, ry, rw] = RIGHT[row];
    const a = ease((at - GROW - (2 - row) * .16) / .75); const b = ease((at - GROW - .08 - (2 - row) * .16) / .75);
    const tall = mix(HIGH * unit, height / 3 + 1, open); const y = row * height / 3; const seam = (1 - open) * unit * .04;
    const lfull = mix(lw * unit, width / 2, open) * a; const lend = mix(left + (lx + lw) * unit, width / 2, open);
    if (a) context.rect(lend - lfull - seam, mix(top + ly * unit, y, open), lfull + 1, tall);
    if (b) context.rect(mix(left + rx * unit, width / 2, open) - 1, mix(top + ry * unit, y, open), mix(rw * unit, width / 2 + 1, open) * b, tall);
  }
  context.clip(); cover(context, next, zoom(at - GROW), lean.x, lean.y); context.restore();
}

export function Opening({ alt }: { alt: string }) {
  const ref = useRef<HTMLElement>(null); const canvas = useRef<HTMLCanvasElement>(null);
  const live = useLive(ref); const point = usePointer(ref);
  const state = useRef({ time: .4, x: 0, y: 0, images: [] as HTMLImageElement[] });
  const draw = useCallback((step: number) => {
    const s = state.current;
    if (!s.images.length) s.images = SCENES.map(name => { const image = new Image(); image.src = `${ROOT}/app/${name}${window.innerWidth <= 760 ? '-s' : ''}.webp`; return image; });
    if (!s.images[0].complete) return;
    // Wait at the change if the next picture is still on its way.
    const next = s.images[(Math.floor(s.time / SLIDE) + 1) % SCENES.length];
    if (next.complete || s.time % SLIDE < GROW - .1) s.time += step;
    const settle = 1 - Math.exp(-step * 3.5); s.x += (-point.current.x * .5 - s.x) * settle; s.y += (-point.current.y * .5 - s.y) * settle;
    drawOpening(fit(canvas.current!), s.images, s.time, s); canvas.current!.dataset.on = '';
  }, [point]);
  useFrames(live, draw);
  return (
    <figure ref={ref} className="tv-opening" role="img" aria-label={alt}>
      <img src={`${ROOT}/app/o1.webp`} srcSet={`${ROOT}/app/o1-s.webp 1000w, ${ROOT}/app/o1.webp 1920w`} sizes="100vw" alt="" width={1920} height={1080} fetchPriority="high" />
      <canvas ref={canvas} aria-hidden="true" />
    </figure>
  );
}

/* ---------- The idea ---------- */

/** Three cards rise and stand on the band. The band never stops. */
export function Underneath() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);
  return (
    <div ref={ref} className="tv-under" data-lean="" role="img" aria-label="Three payment cards rise one after another and stand on the striped Tiva band, which keeps moving underneath them.">
      {[0, 1, 2].map(card => <div key={card} aria-hidden="true"><img src={`${ROOT}/app/up-${card}.webp`} alt="" loading="lazy" decoding="async" /></div>)}
      <div aria-hidden="true"><Band /></div>
    </div>
  );
}

/* ---------- The close ---------- */

const PERI = [137, 145, 244]; const SKY = [115, 187, 255]; const CREAM = [255, 253, 244]; const YELLOW = [247, 213, 60];
const blend = (from: number[], to: number[], t: number) => `rgb(${from.map((value, channel) => Math.round(mix(value, to[channel], t))).join(' ')})`;

/** A field of steps. A slow wave passes through it, and the steps near the pointer light up. */
function drawField(context: CanvasRenderingContext2D, time: number, glow: { x: number; y: number; on: number }) {
  const { width, height } = context.canvas; const cell = Math.max(width / 11, height / 6); const drop = cell * .536; const tall = cell * .464; const repeat = cell * .9195; const shift = cell * .0757;
  context.fillStyle = blend(PERI, SKY, 0); context.fillRect(0, 0, width, height);
  const columns = Math.ceil(width / cell) + 1; const rows = Math.ceil(height / repeat) + 3;
  for (let column = 0; column < columns; column++) for (let row = -2; row < rows; row++) {
    const x = column * cell; const y = row * repeat + column * shift - drop;
    const wave = Math.sin(x / width * 4.2 - y / height * 2.6 - time * .75) * .5 + .5;
    const near = glow.on * clamp(1 - Math.hypot(x + cell / 2 - glow.x * width, y + cell / 2 - glow.y * height) / (cell * 2.1));
    // Blue to yellow directly turns grey on the way, so it warms through cream.
    context.fillStyle = near > .5 ? blend(CREAM, YELLOW, ease(near * 2 - 1)) : blend(PERI.map((value, channel) => mix(value, SKY[channel], wave ** 1.6)), CREAM, ease(near * 2));
    context.beginPath(); context.moveTo(x, y); context.lineTo(x + cell + .6, y + drop); context.lineTo(x + cell + .6, y + drop + tall); context.lineTo(x, y + tall); context.fill();
  }
}

export function Field() {
  const ref = useRef<HTMLDivElement>(null); const canvas = useRef<HTMLCanvasElement>(null);
  const live = useLive(ref); const point = usePointer(ref);
  const state = useRef({ time: 2, x: .5, y: .5, on: 0 });
  const draw = useCallback((step: number) => {
    const s = state.current; const { x, y, inside } = read(point); const settle = 1 - Math.exp(-step * 5);
    s.time += step; s.on += ((inside ? 1 : 0) - s.on) * settle * .6;
    if (inside) { const follow = s.on < .05 ? 1 : settle; s.x += ((x + 1) / 2 - s.x) * follow; s.y += ((y + 1) / 2 - s.y) * follow; }
    drawField(fit(canvas.current!), s.time, s);
  }, [point]);
  useFrames(live, draw);
  useEffect(() => {
    const still = () => { if (!moving()) drawField(fit(canvas.current!), state.current.time, { x: 0, y: 0, on: 0 }); };
    still(); window.addEventListener('resize', still);
    return () => window.removeEventListener('resize', still);
  }, []);
  return <div ref={ref} className="tv-field"><canvas ref={canvas} aria-hidden="true" /><h2>Enable More.</h2></div>;
}

/* ---------- Every poster ---------- */

const ALL = wall.flat();
const file = (id: string, small = false) => `${ROOT}/posters/${id}${small ? '-s' : ''}.webp`;
/** Height over width of each poster. Most are the 4 by 5 of the guide, four are taller. */
const tallness = (id: string) => id === 'n1' ? 1.639 : id.startsWith('n') ? 1.4146 : 1.25;

type WallState = { x: number; y: number; vx: number; vy: number; scroll: number; drag: { id: number; x: number; y: number; on: boolean } | null };

/** Places every tile for one moment. Rows and columns wrap, so the wall has no edge. */
function layTiles(element: HTMLElement, s: WallState) {
  const gap = parseFloat(getComputedStyle(element).columnGap); const width = element.clientWidth;
  const tile = (element.firstElementChild as HTMLElement).offsetWidth; const pitch = tile + gap; const span = pitch * wall.length;
  let at = 0;
  wall.forEach((ids, column) => {
    const total = ids.reduce((sum, id) => sum + tile * tallness(id) + gap, 0); const x = mod(column * pitch + s.x, span) - pitch;
    let y = s.y * (column % 2 ? 1 : .8) + (column % 3) * tile * .34 + s.scroll * (column % 2 ? 1 : -1);
    for (const id of ids) {
      const node = element.children[at++] as HTMLElement;
      node.style.transform = `translate3d(${x.toFixed(2)}px,${(mod(y, total) - tile * 1.64 - gap).toFixed(2)}px,0)`;
      node.style.visibility = x > width ? 'hidden' : 'visible';
      y += tile * tallness(id) + gap;
    }
  });
}

export function Wall() {
  const frame = useRef<HTMLDivElement>(null); const dialog = useRef<HTMLDialogElement>(null);
  const live = useLive(frame); const point = usePointer(frame);
  const [flat, setFlat] = useState(false); const [shown, setShown] = useState<number | null>(null);
  const state = useRef<WallState>({ x: 0, y: 0, vx: 0, vy: 0, scroll: 0, drag: null }); const moved = useRef(false);

  const draw = useCallback((step: number) => {
    const s = state.current; const { x, y, inside } = read(point);
    if (!s.drag?.on) {
      // A slow drift by itself. The pointer steers it, and is left alone in the middle so a poster can be picked.
      const steer = (value: number) => Math.sign(value) * Math.max(0, Math.abs(value) - .35) * 130;
      const pull = 1 - Math.exp(-step * 2.2);
      s.vx += ((inside ? -steer(x) : -16) - s.vx) * pull; s.vy += ((inside ? -steer(y) : -9) - s.vy) * pull;
      s.x += s.vx * step; s.y += s.vy * step;
    }
    layTiles(frame.current!, s);
  }, [point]);
  useFrames(live && !flat, draw);

  useEffect(() => {
    const element = frame.current!; const s = state.current;
    if (flat) { for (const node of element.children) (node as HTMLElement).removeAttribute('style'); return; }
    if (window.matchMedia(REDUCED).matches) return;
    layTiles(element, s);
    // Scrolling the page slides neighbouring columns a little, in opposite directions.
    let last = window.scrollY;
    const scroll = () => { if (moving()) s.scroll += clamp(window.scrollY - last, -200, 200) * .07; last = window.scrollY; };
    let time = 0;
    const down = (event: PointerEvent) => { moved.current = false; if (!event.button) s.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, on: false }; time = event.timeStamp; };
    const move = (event: PointerEvent) => {
      const drag = s.drag; if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x; const dy = event.pointerType === 'mouse' ? event.clientY - drag.y : 0;
      if (!drag.on) { if (Math.hypot(dx, dy) < 6) return; drag.on = true; moved.current = true; element.setPointerCapture(event.pointerId); element.dataset.drag = ''; }
      const step = Math.max(.008, (event.timeStamp - time) / 1000); time = event.timeStamp;
      s.x += dx; s.y += dy; s.vx = mix(s.vx, dx / step, .35); s.vy = mix(s.vy, dy / step, .35); drag.x = event.clientX; drag.y = event.clientY;
      if (!element.hasAttribute('data-live')) layTiles(element, s);
    };
    const up = () => { s.drag = null; delete element.dataset.drag; };
    const resize = () => layTiles(element, s);
    window.addEventListener('scroll', scroll, { passive: true }); window.addEventListener('resize', resize);
    element.addEventListener('pointerdown', down); element.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    return () => {
      window.removeEventListener('scroll', scroll); window.removeEventListener('resize', resize);
      element.removeEventListener('pointerdown', down); element.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    };
  }, [flat]);

  const open = (index: number) => { if (moved.current) { moved.current = false; return; } setShown(index); dialog.current!.showModal(); };
  const turn = (by: number) => setShown(value => mod((value ?? 0) + by, ALL.length));
  const id = shown === null ? null : ALL[shown];
  return (
    <div className="tv-wall-all">
      <div ref={frame} className="tv-wall" data-flat={flat ? '' : undefined} role="group" aria-label={`All ${ALL.length} posters`}>
        {ALL.map((poster, index) => (
          <button key={poster} type="button" tabIndex={flat ? 0 : -1} onClick={() => open(index)} aria-label={`Open poster ${index + 1}. ${posters[poster]}`}>
            <img src={file(poster)} srcSet={`${file(poster, true)} 520w, ${file(poster)} 960w`} sizes="(max-width: 760px) 48vw, 22vw" alt="" width={960} height={Math.round(960 * tallness(poster))} loading="lazy" decoding="async" draggable={false} />
          </button>
        ))}
      </div>
      <div className="tv-wall-foot">
        <p>{ALL.length} posters. {!flat && <span>Drag the wall, or </span>}{flat ? 'Pick' : 'pick'} one to see it properly.</p>
        <button type="button" className="tv-toggle" aria-pressed={flat} onClick={() => setFlat(value => !value)}>{flat ? 'Back to the wall' : 'Lay them all out'}</button>
      </div>
      <dialog ref={dialog} className="tv-view" aria-label="Poster" onClose={() => setShown(null)} onKeyDown={event => { if (event.key === 'ArrowRight') turn(1); if (event.key === 'ArrowLeft') turn(-1); }}>
        {id && <>
          <img key={id} src={file(id)} alt={posters[id]} width={960} height={Math.round(960 * tallness(id))} />
          <div>
            <p aria-live="polite">{(shown ?? 0) + 1} of {ALL.length}</p>
            <button type="button" onClick={() => turn(-1)}>Previous</button>
            <button type="button" onClick={() => turn(1)}>Next</button>
            <button type="button" onClick={() => dialog.current!.close()}>Close</button>
          </div>
        </>}
      </dialog>
    </div>
  );
}

const BANNERS = [
  { name: 'b1', ratio: 3.4254, alt: 'Wide banner with a customer holding up a card in front of the pattern: Issue Verve, Visa and Mastercard cards under your brand.' },
  { name: 'b3', ratio: 2.0697, alt: 'Wide banner with coins falling into rising steel frames: Built for how money moves here.' },
  { name: 'b2', ratio: 3.4254, alt: 'Wide banner with silver coins over the pale blue pattern: Built for how money moves here.' },
  { name: 'b4', ratio: 3.4254, alt: 'Wide banner with silver coins over an enlarged drawing: Built for how money moves here.' },
];

/** The wide banners, passing by slowly. */
export function Reel() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);
  return (
    <div ref={ref} className="tv-reel" role="group" aria-label="Wide banners"><div>
      {[0, 1].map(copy => BANNERS.map(banner => <img key={`${copy}${banner.name}`} src={`${ROOT}/app/${banner.name}.webp`} srcSet={`${ROOT}/app/${banner.name}-s.webp 900w, ${ROOT}/app/${banner.name}.webp 1800w`} sizes="(max-width: 760px) 110vw, 72vw" alt={copy ? '' : banner.alt} aria-hidden={copy ? true : undefined} style={{ aspectRatio: banner.ratio }} loading="lazy" decoding="async" />))}
    </div></div>
  );
}

/* ---------- Small responses ---------- */

const ARRIVE = '.tv-note h2,.tv-note>div>*:not(h2),.tv-note>p,.tv-caption,.tv-pic,.tv-film,.tv-panel,.tv-pattern,.tv-vault,.tv-cards,.tv-under,.tv-steps,.tv-stickers,.tv-reel,.tv-paper,.tv-colours';

/** Things arrive once as they come into view, and a few of them lean towards the pointer. Without this the page is simply all there. */
export function Responses() {
  useEffect(() => {
    if (!moving()) return;
    const page = document.querySelector('.tv')!;
    const waiting = [...page.querySelectorAll<HTMLElement>(ARRIVE)].filter(node => node.getBoundingClientRect().top > window.innerHeight);
    const seen = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting || entry.boundingClientRect.top < 0) { (entry.target as HTMLElement).dataset.come = 'in'; seen.unobserve(entry.target); }
    }, { rootMargin: '0px 0px -9% 0px' });
    for (const node of waiting) { node.dataset.come = 'wait'; seen.observe(node); }
    const show = () => { if (!moving()) for (const node of waiting) delete node.dataset.come; };
    window.addEventListener(MOTION, show);

    const spots = [...page.querySelectorAll<HTMLElement>('[data-lean]')].map(node => ({ node, x: 0, y: 0, tx: 0, ty: 0 }));
    let frame = 0; let before = 0;
    const settle = (now: number) => {
      const pull = 1 - Math.exp(-Math.min(.1, (now - before) / 1000) * 6); before = now; let busy = false;
      for (const spot of spots) {
        if (Math.abs(spot.tx - spot.x) + Math.abs(spot.ty - spot.y) < .002) continue;
        busy = true; spot.x += (spot.tx - spot.x) * pull; spot.y += (spot.ty - spot.y) * pull;
        spot.node.style.setProperty('--mx', spot.x.toFixed(4)); spot.node.style.setProperty('--my', spot.y.toFixed(4));
      }
      frame = busy ? requestAnimationFrame(settle) : 0;
    };
    const wake = () => { if (!frame) { before = performance.now(); frame = requestAnimationFrame(settle); } };
    const undo = spots.map(spot => {
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || !moving()) return;
        const box = spot.node.getBoundingClientRect(); spot.tx = clamp((event.clientX - box.left) / box.width * 2 - 1, -1, 1); spot.ty = clamp((event.clientY - box.top) / box.height * 2 - 1, -1, 1); wake();
      };
      const leave = () => { spot.tx = 0; spot.ty = 0; wake(); };
      spot.node.addEventListener('pointermove', move); spot.node.addEventListener('pointerleave', leave);
      return () => { spot.node.removeEventListener('pointermove', move); spot.node.removeEventListener('pointerleave', leave); };
    });
    return () => { seen.disconnect(); cancelAnimationFrame(frame); window.removeEventListener(MOTION, show); for (const off of undo) off(); };
  }, []);
  return null;
}
