/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Layered loops are each one labelled image. */
'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, RefObject } from 'react';
import { flushSync } from 'react-dom';
import { Band, HIGH, LEFT, MOTION, REDUCED, RIGHT, ROOT, clamp, ease, mix, useLive } from '@/components/tiva/tiva-motion';
import { posterOrder, posters } from '@/lib/tiva-posters';

/*
 * The pieces made for this page out of Tiva's own parts: the symbol as a window, the band as a floor, the pattern as
 * a surface that answers the pointer, films with nothing behind them, and posters that come apart. Nothing here is drawn from scratch.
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
  const scale = Math.min(window.devicePixelRatio, 2); const width = Math.round(canvas.clientWidth * scale); const height = Math.round(canvas.clientHeight * scale);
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
    if (!s.images.length) s.images = SCENES.map(name => { const image = new Image(); image.src = `${ROOT}/app/${name}${window.innerWidth * Math.min(2, window.devicePixelRatio) <= 1000 ? '-s' : window.innerWidth * Math.min(2, window.devicePixelRatio) <= 1920 ? '' : '-l'}.webp`; return image; });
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
      <img src={`${ROOT}/app/o1.webp`} srcSet={`${ROOT}/app/o1-s.webp 1000w, ${ROOT}/app/o1.webp 1920w, ${ROOT}/app/o1-l.webp 2880w`} sizes="100vw" alt="" width={1920} height={1080} fetchPriority="high" />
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

/* ---------- Films with nothing behind them ---------- */

const VERTEX = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
/* The colour is the top half of each frame and its transparency is the bottom half. */
const FRAGMENT = 'precision highp float;varying vec2 v;uniform sampler2D t;void main(){float y=clamp(v.y*.5,.001,.499);float a=texture2D(t,vec2(v.x,y+.5)).r;a=clamp((a-.012)/.976,0.,1.);gl_FragColor=vec4(min(texture2D(t,vec2(v.x,y)).rgb,vec3(a)),a);}';

function painter(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const shader = gl.createShader(type)!; gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader); }
  gl.linkProgram(program); gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(program, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [name, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
  return (video: HTMLVideoElement) => {
    const scale = Math.min(window.devicePixelRatio, 2); const width = Math.min(video.videoWidth, Math.round(canvas.clientWidth * scale)); const height = Math.round(width * video.videoHeight / 2 / video.videoWidth);
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; gl.viewport(0, 0, width, height); }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video); gl.drawArrays(gl.TRIANGLES, 0, 3); canvas.dataset.on = '';
  };
}

/** Coins or cards on their own, straight on the page. */
export function Cutout({ name, alt, width, height, className = '', style }: { name: string; alt: string; width: number; height: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null); const canvas = useRef<HTMLCanvasElement>(null);
  const live = useLive(ref);
  const kit = useRef<{ video: HTMLVideoElement; paint: (video: HTMLVideoElement) => void } | null>(null);
  useEffect(() => {
    if (!live) { kit.current?.video.pause(); return; }
    if (!kit.current) {
      const paint = painter(canvas.current!); if (!paint) return;
      const video = document.createElement('video'); video.muted = true; video.loop = true; video.playsInline = true; video.preload = 'auto';
      video.src = `${ROOT}/film/a-${name}${canvas.current!.clientWidth * Math.min(2, window.devicePixelRatio) <= 1100 ? '-s' : ''}.mp4`;
      kit.current = { video, paint };
    }
    const { video, paint } = kit.current; let frame = 0; let shown = -1;
    // If this machine cannot keep up with the large film, carry on with the small one.
    let drawn = 0;
    const check = window.setInterval(() => {
      const slow = drawn > 0 && drawn < 90; drawn = 0;
      if (!slow || document.hidden || video.src.endsWith('-s.mp4')) return;
      video.src = `${ROOT}/film/a-${name}-s.mp4`; video.play().catch(() => {});
    }, 2000);
    const loop = () => { drawn++; if (video.readyState > 1 && video.currentTime !== shown) { shown = video.currentTime; paint(video); } frame = requestAnimationFrame(loop); };
    video.play().catch(() => {}); frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); clearInterval(check); };
  }, [live, name]);
  return (
    <figure ref={ref} className={`tv-cut ${className}`} style={{ aspectRatio: `${width}/${height}`, ...style }}>
      <img src={`${ROOT}/film/a-${name}.webp`} srcSet={`${ROOT}/film/a-${name}-s.webp 900w, ${ROOT}/film/a-${name}.webp 1600w`} sizes="(max-width: 760px) 100vw, 70vw" alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <canvas ref={canvas} aria-hidden="true" />
    </figure>
  );
}

/** The three structures, whole, with their coins in the air. The coins hover, and answer the pointer at different depths. */
export function Terrace() {
  const ref = useRef<HTMLElement>(null);
  useLive(ref);
  return (
    <figure ref={ref} className="tv-terrace" data-lean="" role="img" aria-label="Three steel frames rise like steps. The second is half filled with clear gel and the third is full, with a Tiva coin set into the top. Naira, dollar and bitcoin coins hang in the air above them.">
      <img src={`${ROOT}/app/terrace.webp`} srcSet={`${ROOT}/app/terrace-s.webp 1000w, ${ROOT}/app/terrace.webp 2200w`} sizes="(max-width: 760px) 100vw, 75vw" alt="" width={2200} height={2200} loading="lazy" decoding="async" />
      {['Naira', 'Dollar', 'Bitcoin'].map((coin, index) => <img key={coin} style={{ '--k': index + 1 } as CSSProperties} src={`${ROOT}/app/terrace-${coin.toLowerCase()}.webp`} alt="" width={2200} height={2200} loading="lazy" decoding="async" />)}
    </figure>
  );
}

/* ---------- Posters ---------- */

const OPEN_POSTER = 'tiva-poster';
const file = (id: string, part = '') => `${ROOT}/posters/${id}${part}.webp`;
/** Height over width of each poster. Most are the 4 by 5 of the guide, four are taller. */
const tallness = (id: string) => id === 'n1' ? 1.639 : id.startsWith('n') ? 1.4146 : 1.25;
const DRAWN = new Set(['14l', '1l', '33r', '17l', '5l', '16r']);
const flatOnly = (id: string) => id.startsWith('n') || id === '3l' || id === '3r';

/** A poster that comes apart under the pointer: the ground stays, the object lifts towards you and the words hold their place. */
export function Poster({ id, col, drop = 0 }: { id: string; col?: string; drop?: number }) {
  const ref = useRef<HTMLButtonElement>(null); const [layers, setLayers] = useState(false); const [ready, setReady] = useState(false);
  const near = () => { if (!flatOnly(id) && window.matchMedia('(hover:hover)').matches && moving()) setLayers(true); };
  useEffect(() => {
    if (!layers) return;
    let gone = false;
    Promise.all([...ref.current!.querySelectorAll<HTMLImageElement>('span img')].map(image => image.decode())).then(() => { if (!gone) setReady(true); }, () => {});
    return () => { gone = true; };
  }, [layers]);
  return (
    <button ref={ref} type="button" className="tv-poster" data-lean="" data-id={id} data-ready={ready ? '' : undefined} data-drawn={DRAWN.has(id) ? '' : undefined} style={{ '--col': col, '--drop': drop } as CSSProperties} aria-label={`Open poster. ${posters[id]}`} onPointerEnter={near} onFocus={near} onClick={event => window.dispatchEvent(new CustomEvent(OPEN_POSTER, { detail: { id, from: event.currentTarget } }))}>
      <span className="tv-sheet">
        <img src={file(id)} srcSet={`${file(id, '-s')} 800w, ${file(id)} 1600w`} sizes="(max-width: 760px) 48vw, 38vw" alt="" width={1600} height={Math.round(1600 * tallness(id))} loading="lazy" decoding="async" />
        {layers && <span aria-hidden="true">{['-g', '-o', '-t'].map(part => <img key={part} src={file(id, part)} alt="" width={1200} height={1500} />)}</span>}
      </span>
    </button>
  );
}

type Morph = Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } };

/** Shows one poster at full height. It grows out of its place on the page and goes back to it. */
export function Viewer() {
  const dialog = useRef<HTMLDialogElement>(null); const [shown, setShown] = useState<number | null>(null);
  const change = useCallback((from: HTMLElement | null, update: () => void, opening: boolean) => {
    const doc = document as Morph; const box = from?.getBoundingClientRect(); const seen = box && box.bottom > 0 && box.top < window.innerHeight;
    if (!doc.startViewTransition || !moving() || !from || !seen) { update(); return; }
    if (opening) from.style.viewTransitionName = 'tv-poster';
    void doc.startViewTransition(() => { from.style.viewTransitionName = opening ? '' : 'tv-poster'; flushSync(update); }).finished.finally(() => { from.style.viewTransitionName = ''; });
  }, []);
  useEffect(() => {
    const open = (event: Event) => {
      const { id, from } = (event as CustomEvent<{ id: string; from: HTMLElement }>).detail; const large = new Image(); large.src = file(id);
      void large.decode().catch(() => {}).then(() => change(from, () => { setShown(posterOrder.indexOf(id)); dialog.current!.showModal(); }, true));
    };
    window.addEventListener(OPEN_POSTER, open);
    return () => window.removeEventListener(OPEN_POSTER, open);
  }, [change]);
  const id = shown === null ? null : posterOrder[shown];
  const turn = (by: number) => setShown(value => mod((value ?? 0) + by, posterOrder.length));
  const close = () => change(document.querySelector<HTMLElement>(`.tv-poster[data-id="${id}"]`), () => { dialog.current!.close(); setShown(null); }, false);
  return (
    <dialog ref={dialog} className="tv-view" aria-label="Poster" onCancel={event => { event.preventDefault(); close(); }} onClose={() => setShown(null)} onKeyDown={event => { if (event.key === 'ArrowRight') turn(1); if (event.key === 'ArrowLeft') turn(-1); }}>
      {id && <>
        <img src={file(id)} alt={posters[id]} width={1600} height={Math.round(1600 * tallness(id))} />
        <div>
          <p aria-live="polite">{(shown ?? 0) + 1} of {posterOrder.length}</p>
          <button type="button" onClick={() => turn(-1)}>Previous</button>
          <button type="button" onClick={() => turn(1)}>Next</button>
          <button type="button" onClick={close}>Close</button>
        </div>
      </>}
    </dialog>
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
      {[0, 1].map(copy => BANNERS.map(banner => <img key={`${copy}${banner.name}`} src={`${ROOT}/app/${banner.name}.webp`} srcSet={`${ROOT}/app/${banner.name}-s.webp 1000w, ${ROOT}/app/${banner.name}.webp 1600w, ${ROOT}/app/${banner.name}-l.webp 2400w`} sizes="(max-width: 760px) 110vw, 72vw" alt={copy ? '' : banner.alt} aria-hidden={copy ? true : undefined} style={{ aspectRatio: banner.ratio }} loading="lazy" decoding="async" />))}
    </div></div>
  );
}

/* ---------- Small responses ---------- */

const ARRIVE = '.tv-note h2,.tv-note>div>*:not(h2),.tv-note>p,.tv-caption,.tv-say,.tv-cut,.tv-terrace,.tv-poster,.tv-pic,.tv-film,.tv-panel,.tv-pattern,.tv-vault,.tv-cards,.tv-under,.tv-steps,.tv-stickers,.tv-reel,.tv-paper,.tv-colours';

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
