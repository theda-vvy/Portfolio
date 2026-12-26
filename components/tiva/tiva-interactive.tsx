/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Canvases, drawings and groups are each one labelled image. */
/* oxlint-disable jsx-a11y/media-has-caption -- Silent, decorative motion with labels. */
'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode, RefObject } from 'react';
import { tivaLogo, tivaObjects } from '@/lib/tiva-vectors';

/*
 * One coin travels down the page and something in the identity holds it up in every section.
 * The 3D pieces are frame sequences rendered from the original Blender scenes: scroll builds them,
 * and pointer or time turns them. Nothing runs while it is off screen, and reduced motion gets chosen stills.
 */

const ROOT = '/projects/tiva';
const clamp = (value: number, low = 0, high = 1) => Math.max(low, Math.min(high, value));
const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
const span = (value: number, from: number, to: number) => clamp((value - from) / (to - from));
const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSmall = () => window.matchMedia('(max-width: 760px)').matches;

/** Calls `tick` every frame while the element is near the screen. */
function useTick(ref: RefObject<HTMLElement | null>, tick: (time: number, element: HTMLElement) => void, margin = '20%') {
  const latest = useRef(tick);
  useEffect(() => { latest.current = tick; });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const loop = (time: number) => { latest.current(time, element); frame = requestAnimationFrame(loop); };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    }, { rootMargin: `${margin} 0px` });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [ref, margin]);
}

/** 0 when a tall section reaches the top of the screen, 1 when it is about to let go. */
const pinned = (element: HTMLElement) => {
  const box = element.getBoundingClientRect();
  return clamp(-box.top / Math.max(1, box.height - window.innerHeight));
};
/** 0 as the element enters from below, 1 as it leaves above. */
const passing = (element: HTMLElement) => {
  const box = element.getBoundingClientRect();
  return clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
};

/* ---------- Frame sequences ---------- */

type Sequence = { name: string; count: number; width: number; height: number };

type Player = { draw: (position: number) => void; progress: () => number };

/** Loads a rendered sequence coarse to fine once it is near, and draws the closest frame it has. */
function playSequence(element: HTMLCanvasElement, name: string, count: number, eager: boolean): Player & { stop: () => void } {
  const frames: (HTMLImageElement | undefined)[] = [];
  let wanted = -1; let shown = -1; let loaded = 0; let alive = true;
  const small = isSmall();

  const paint = () => {
    if (wanted < 0) return;
    let best = -1;
    for (let away = 0; away < count && best < 0; away++) {
      if (frames[wanted - away]) best = wanted - away;
      else if (frames[wanted + away]) best = wanted + away;
    }
    if (best < 0 || best === shown) return;
    const image = frames[best]!;
    if (element.width !== image.naturalWidth) { element.width = image.naturalWidth; element.height = image.naturalHeight; }
    const context = element.getContext('2d')!;
    context.clearRect(0, 0, element.width, element.height);
    context.drawImage(image, 0, 0);
    shown = best;
    element.dataset.ready = '';
  };

  // Every sixteenth frame first, then the gaps, so the move works before it is complete.
  const order = [...new Set((small ? [16, 8, 4, 2] : [16, 8, 4, 2, 1]).flatMap(step => Array.from({ length: Math.ceil(count / step) }, (_, index) => index * step)))];
  if (!order.includes(count - 1)) order.splice(1, 0, count - 1);
  const start = () => {
    let next = 0;
    const lane = async () => {
      while (alive && next < order.length) {
        const index = order[next++];
        const image = new Image();
        image.src = `${ROOT}/seq/${name}${small ? '-s' : ''}/${String(index).padStart(3, '0')}.webp`;
        try { await image.decode(); } catch { continue; }
        if (!alive) return;
        frames[index] = image; loaded++;
        paint();
      }
    };
    for (let lanes = 0; lanes < 6; lanes++) void lane();
  };
  const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { observer.disconnect(); start(); } }, { rootMargin: '150% 0px' });
  if (eager) start(); else observer.observe(element);

  return {
    draw: position => { wanted = Math.round(clamp(position) * (count - 1)); paint(); },
    progress: () => loaded / order.length,
    stop: () => { alive = false; observer.disconnect(); },
  };
}

function useSequence(canvas: RefObject<HTMLCanvasElement | null>, { name, count }: Sequence, still: number, eager = false) {
  const player = useRef<Player>(undefined);
  useEffect(() => {
    if (!canvas.current) return;
    const made = playSequence(canvas.current, name, count, eager);
    player.current = made;
    if (isStill()) made.draw(still);
    return () => made.stop();
  }, [canvas, count, eager, name, still]);
  return player;
}

/** A small sprite of one coin turning once around its own axis. */
type Sprite = { image: HTMLImageElement; count: number; columns: number; size: number };
const sprites = new Map<string, Promise<Sprite>>();
const spriteOf = (name: string) => {
  let sprite = sprites.get(name);
  if (!sprite) {
    const image = new Image();
    image.src = `${ROOT}/seq/coin-${name}.webp`;
    const count = name === 'tiva' ? 72 : 48;
    sprite = image.decode().then(() => ({ image, count, columns: 8, size: image.naturalWidth / 8 }));
    sprites.set(name, sprite);
  }
  return sprite;
};
const drawSprite = (canvas: HTMLCanvasElement, sprite: Sprite, turn: number) => {
  const index = ((Math.round(turn * sprite.count) % sprite.count) + sprite.count) % sprite.count;
  if (canvas.dataset.frame === String(index)) return;
  if (canvas.width !== sprite.size) { canvas.width = sprite.size; canvas.height = sprite.size; }
  const context = canvas.getContext('2d')!;
  context.clearRect(0, 0, sprite.size, sprite.size);
  context.drawImage(sprite.image, (index % sprite.columns) * sprite.size, Math.floor(index / sprite.columns) * sprite.size, sprite.size, sprite.size, 0, 0, sprite.size, sprite.size);
  canvas.dataset.frame = String(index);
};

/* ---------- The travelling coin ---------- */

/**
 * Sits above the page and carries the coin between sections. Each leg runs from a [data-leg="n-from"]
 * marker to a [data-leg="n-to"] marker; the markers' own size is the size of the coin.
 */
export function Traveller() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    if (isStill()) { element.parentElement!.querySelectorAll('[data-leg$="-to"]').forEach(node => node.setAttribute('data-landed', '')); return; }
    let frame = 0; let alive = true; let sprite: Sprite | undefined;
    spriteOf('tiva').then(value => { sprite = value; }, () => {});
    const main = element.parentElement!;
    const legs = [...main.querySelectorAll<HTMLElement>('[data-leg$="-from"]')].map(from => ({ from, to: main.querySelector<HTMLElement>(`[data-leg="${from.dataset.leg!.replace('-from', '-to')}"]`)! })).filter(leg => leg.to);
    let eased = -1; let current: (typeof legs)[number] | undefined;
    const loop = () => {
      if (!alive) return;
      frame = requestAnimationFrame(loop);
      const top = main.getBoundingClientRect().top;
      const height = window.innerHeight;
      let active: { leg: (typeof legs)[number]; t: number; a: DOMRect; b: DOMRect } | undefined;
      for (const leg of legs) {
        const a = leg.from.getBoundingClientRect(); const b = leg.to.getBoundingClientRect();
        // Leaves when the start is high on the screen, lands when the end is past the middle.
        const lead = a.top + a.height / 2 - height * .62;
        const trail = b.top + b.height / 2 - height * .56;
        const t = lead / (lead - trail);
        // Anything drawn by the section itself waits until the coin has arrived.
        leg.to.toggleAttribute('data-landed', trail <= 0);
        if (leg.from.dataset.after !== undefined && !leg.from.parentElement!.querySelector('[data-done]')) continue;
        if ((lead < 0 || (leg.from.dataset.wait !== undefined && a.top < height)) && (trail > 0 || leg.to.dataset.keep !== undefined) && b.bottom > -200) active = { leg, t: clamp(t), a, b };
      }
      if (!active || !sprite) { element.style.opacity = '0'; current = undefined; return; }
      if (current !== active.leg) { current = active.leg; eased = active.t; }
      eased += (active.t - eased) * .22;
      const { a, b } = active; const t = eased;
      const ax = a.left + a.width / 2; const ay = a.top - top + a.height / 2;
      const bx = b.left + b.width / 2; const by = b.top - top + b.height / 2;
      const drop = t < .9 ? (t / .9) ** 1.25 : 1 - Math.sin((t - .9) / .1 * Math.PI) * .022;
      const x = mix(ax, bx, smooth(t)); const y = mix(ay, by, drop);
      const size = mix(a.width, b.width, smooth(t));
      const roll = Number(active.leg.to.dataset.roll ?? 0) * (main.clientWidth * .6);
      drawSprite(element, sprite, smooth(t) * 2 + Number(active.leg.to.dataset.turn ?? 0));
      element.style.opacity = '1';
      element.style.width = element.style.height = `${size}px`;
      element.style.transform = `translate3d(${x + roll - size / 2}px, ${y - size / 2}px, 0) rotate(${(1 - smooth(t)) * (ax < bx ? -300 : 300) + roll / size * 115}deg)`;
    };
    frame = requestAnimationFrame(loop);
    return () => { alive = false; cancelAnimationFrame(frame); };
  }, []);
  return <canvas ref={canvas} className="tv-traveller" aria-hidden="true" />;
}

/* ---------- 1. Opening ---------- */

const VAULT: Sequence = { name: 'vault', count: 140, width: 1200, height: 1200 };
const BUILT = 59 / 139;

export function Opening({ label, children }: { label: string; children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sequence = useSequence(canvas, VAULT, BUILT, true);
  const state = useRef({ started: 0, at: 0, done: false });
  useEffect(() => {
    const element = section.current!;
    if (isStill()) { state.current.done = true; element.dataset.phase = 'still'; return; }
    // Arriving from another page, the finished arch is already on screen, so it does not build again.
    if (document.documentElement.dataset.arrive !== undefined || window.scrollY > 40) { state.current.done = true; state.current.at = BUILT; }
    element.dataset.phase = 'live';
  }, []);
  useTick(section, (time, element) => {
    if (isStill()) return;
    const now = state.current;
    const scroll = pinned(element);
    if (!now.done) {
      if ((sequence.current?.progress() ?? 0) < .2 && !now.started) return;
      now.started ||= time;
      const t = (time - now.started) / 2300;
      now.at = clamp(t) * BUILT;
      if (t >= 1 || scroll > .02) now.done = true;
    } else {
      now.at += (BUILT + (1 - BUILT) * clamp(scroll / .94) - now.at) * .16;
    }
    sequence.current?.draw(now.at);
    element.style.setProperty('--first', String(1 - span(scroll, .22, .36)));
    element.style.setProperty('--second', String(span(scroll, .38, .52)));
    element.style.setProperty('--p', String(scroll));
  }, '0%');
  return (
    <section ref={section} className="tv-open" aria-labelledby="tv-title">
      <div className="tv-open-stage">
        <div className="tv-open-art tv-hero-art" role="img" aria-label={label}>
          <img src={`${ROOT}/seq/vault/059.webp`} alt="" width={1200} height={1200} fetchPriority="high" />
          <canvas ref={canvas} aria-hidden="true" />
        </div>
        {children}
      </div>
      <span className="tv-leg tv-leg-open" data-leg="1-from" aria-hidden="true" />
    </section>
  );
}

/* ---------- 2. The turn: sketches that draw themselves ---------- */

type Sketch = { name: string; vb: string; g: [number, string][] };

export function Sketches({ label }: { label: string }) {
  const [sheets, setSheets] = useState<Sketch[]>([]);
  const [drawn, setDrawn] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current!;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      void fetch(`${ROOT}/sketches.json`).then(response => response.json() as Promise<Sketch[]>).then(setSheets).catch(() => {});
    }, { rootMargin: '120% 0px' });
    const seen = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { seen.disconnect(); setDrawn(true); } }, { threshold: .12 });
    near.observe(element); seen.observe(element);
    return () => { near.disconnect(); seen.disconnect(); };
  }, []);
  return (
    <div ref={root} className={`tv-sketches${drawn && sheets.length ? ' is-drawn' : ''}`} role="img" aria-label={label}>
      {sheets.map((sketch, index) => (
        <div key={sketch.name} className="tv-sketch" style={{ '--i': index } as CSSProperties}>
          <svg viewBox={sketch.vb} aria-hidden="true">
            {sketch.g.map(([width, path]) => <path key={path.slice(0, 40)} d={path} strokeWidth={width} pathLength={1} />)}
          </svg>
          <span aria-hidden="true">{sketch.name}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- 3. The structure ---------- */

const GROWTH: Sequence = { name: 'growth', count: 150, width: 1200, height: 900 };

export function Structure({ label, lines, children }: { label: string; lines: string[]; children?: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sequence = useSequence(canvas, GROWTH, .68);
  const at = useRef(0);
  useTick(section, (_, element) => {
    if (isStill()) return;
    at.current += (pinned(element) - at.current) * .14;
    const p = at.current;
    sequence.current?.draw(p / .96);
    [[-1, .33], [.36, .66], [.7, 2]].forEach(([from, to], index) => {
      const on = span(p, from, from + .05) * (1 - span(p, to, to + .04));
      element.style.setProperty(`--l${index}`, String(on));
    });
    element.style.setProperty('--p', String(p));
    element.style.setProperty('--push', String(span(p, .72, .92)));
  });
  return (
    <section ref={section} className="tv-structure" aria-labelledby="tv-structure">
      <div className="tv-structure-stage">
        <div className="tv-structure-art" role="img" aria-label={label}><canvas ref={canvas} aria-hidden="true" /></div>
        <h2 id="tv-structure" className="tv-lines">{lines.map((line, index) => <span key={line} style={{ '--on': `var(--l${index}, ${index ? 0 : 1})` } as CSSProperties}>{line} </span>)}</h2>
      </div>
      {children}
    </section>
  );
}

/** A rendered turntable: turns by itself, and follows the pointer when dragged. */
export function Turntable({ name, count, width, height, label, seconds = 9, swing = false }: Sequence & { label: string; seconds?: number; swing?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sequence = useSequence(canvas, { name, count, width, height }, 0);
  const spin = useRef({ at: 0, speed: 1, last: 0, held: false, x: 0 });
  useTick(root, time => {
    const now = spin.current;
    const step = now.last ? Math.min(60, time - now.last) / 1000 : 0;
    now.last = time;
    if (isStill()) { if (now.held) sequence.current?.draw(now.at); return; }
    if (!now.held) { now.speed += (1 - now.speed) * .03; now.at = (now.at + step * now.speed / seconds + 1) % 1; }
    sequence.current?.draw(now.at * (count - 1) / count);
  });
  return (
    <div ref={root} className="tv-turn" data-swing={swing || undefined} role="img" aria-label={label} style={{ aspectRatio: `${width}/${height}` }}
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); Object.assign(spin.current, { held: true, x: event.clientX }); }}
      onPointerMove={event => {
        const now = spin.current;
        if (!now.held) return;
        const moved = (event.clientX - now.x) / event.currentTarget.clientWidth;
        now.x = event.clientX; now.at = (now.at + moved * .6 + 1) % 1; now.speed = clamp(moved * 60, -6, 6);
      }}
      onPointerUp={() => { spin.current.held = false; }} onPointerCancel={() => { spin.current.held = false; }}>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}

/** A rendered move that follows the scroll as it passes. */
export function Passing({ name, count, width, height, label, from = .12, to = .7, still = .6, className = '', tilt = false }: Sequence & { label: string; from?: number; to?: number; still?: number; className?: string; tilt?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sequence = useSequence(canvas, { name, count, width, height }, still);
  const at = useRef(0);
  useTick(root, (_, element) => {
    if (isStill()) return;
    at.current += (span(passing(element), from, to) - at.current) * .14;
    sequence.current?.draw(at.current);
    element.toggleAttribute('data-done', at.current > .97);
  });
  const body = <div ref={root} className={`tv-passing ${className}`} role="img" aria-label={label} style={{ aspectRatio: `${width}/${height}` }}><canvas ref={canvas} aria-hidden="true" /></div>;
  return tilt ? <Tilt>{body}</Tilt> : body;
}

/* ---------- Films ---------- */

/** A silent loop that plays only while it is on screen. */
export function Film({ name, width, height, label, className = '' }: { name: string; width: number; height: number; label: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current!;
    if (isStill()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { if (!element.src) element.src = `${ROOT}/film/${name}.mp4`; void element.play().catch(() => {}); }
      else element.pause();
    }, { rootMargin: '10% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [name]);
  return <video ref={video} className={`tv-film ${className}`} poster={`${ROOT}/film/${name}.webp`} width={width} height={height} style={{ aspectRatio: `${width}/${height}` }} muted loop playsInline preload="none" aria-label={label} />;
}

/* ---------- 4. The drawings: a working fish-eye ---------- */

type Drawing = { name: string; line: string; wink: string };
type Segment = [string, number[]];

/** Straight lines become curves so that they can bend. */
const segments = (path: string, dx: number, dy: number) => {
  const result: Segment[] = []; let x = 0; let y = 0;
  for (const [, command, rest] of path.matchAll(/([MLCZ])([^MLCZ]*)/g)) {
    const points = (rest.match(/-?[\d.]+/g) ?? []).map((value, index) => Number(value) + (index % 2 ? dy : dx));
    if (command === 'L') {
      const [a, b] = points;
      result.push(['C', [x + (a - x) / 3, y + (b - y) / 3, x + (a - x) * 2 / 3, y + (b - y) * 2 / 3, a, b]]);
    } else result.push([command, points]);
    if (points.length) { x = points.at(-2)!; y = points.at(-1)!; }
  }
  return result;
};
const bend = (parts: Segment[], cx: number, cy: number, radius: number, power: number) => {
  let path = '';
  for (const [command, points] of parts) {
    path += command;
    for (let index = 0; index < points.length; index += 2) {
      const dx = points[index] - cx; const dy = points[index + 1] - cy; const reach = Math.hypot(dx, dy);
      const push = reach < radius && reach > 0 ? (1 + power) / (1 + power * reach / radius) : 1;
      path += `${(cx + dx * push).toFixed(1)} ${(cy + dy * push).toFixed(1)} `;
    }
  }
  return path;
};

export function Drawings({ items, label }: { items: Drawing[]; label: string }) {
  const [columns, setColumns] = useState(4);
  const [active, setActive] = useState<number>();
  const svg = useRef<SVGSVGElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const lens = useRef({ x: 700, y: 600, goal: undefined as undefined | [number, number], until: 0, power: 0 });
  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)');
    const sync = () => setColumns(query.matches ? 2 : 4);
    sync(); query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  const rows = items.length / columns;
  const width = columns * 600; const height = rows * 600;
  const parts = useMemo(() => items.map((item, index) => segments(tivaObjects[item.name], (index % columns) * 600, Math.floor(index / columns) * 600)), [items, columns]);
  const flat = useMemo(() => parts.map(part => part.map(([command, points]) => command + points.join(' ')).join('')), [parts]);
  const centre = (index: number): [number, number] => [(index % columns) * 600 + 300, Math.floor(index / columns) * 600 + 300];
  useTick(root, time => {
    const now = lens.current; const still = isStill();
    const focus = active === undefined ? undefined : centre(active);
    const held = focus ?? (time < now.until ? now.goal : undefined);
    if (still && !held) return;
    const [gx, gy] = held ?? [width / 2 + width * .36 * Math.cos(time / 4200), height / 2 + height * .3 * Math.sin(time / 2700)];
    const ease = still ? 1 : .11;
    now.x += (gx - now.x) * ease; now.y += (gy - now.y) * ease; now.power += (1.7 - now.power) * (still ? 1 : .05);
    svg.current?.querySelectorAll('path').forEach((path, index) => path.setAttribute('d', bend(parts[index], now.x, now.y, 560, now.power)));
  });
  return (
    <div ref={root} className="tv-drawings" data-active={active === undefined ? undefined : ''}>
      <svg ref={svg} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}
        onPointerMove={event => { const box = event.currentTarget.getBoundingClientRect(); lens.current.goal = [(event.clientX - box.left) / box.width * width, (event.clientY - box.top) / box.height * height]; lens.current.until = performance.now() + 1800; }}>
        {flat.map((path, index) => <path key={items[index].name} d={path} data-on={active === index || undefined} />)}
      </svg>
      <ol className="tv-drawing-list">
        {items.map((item, index) => (
          <li key={item.name} data-on={active === index || undefined} onPointerEnter={event => event.pointerType === 'mouse' && setActive(index)} onPointerLeave={() => setActive(undefined)}>
            <button type="button" aria-pressed={active === index} onFocus={event => event.currentTarget.matches(':focus-visible') && setActive(index)} onBlur={() => setActive(undefined)} onClick={() => setActive(value => value === index ? undefined : index)}>{item.name}</button>
            <p>{item.line}</p>
            <p className="tv-wink">{item.wink}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- 5. The mark becomes the pattern ---------- */

export function Logo({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox={tivaLogo.viewBox} role="img" aria-label="Tiva" fill="currentColor">{tivaLogo.paths.map(path => <path key={path.slice(0, 24)} d={path} />)}</svg>;
}

const PAIRS = [['#FFA41B', '#F7D53C'], ['#8991F4', '#73BBFF'], ['#1D1C18', '#8991F4'], ['#FFA41B', '#F7D53C']] as const;

export function Pattern({ children, title }: { children: ReactNode; title: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const at = useRef(0);
  const paint = useCallback((p: number, element: HTMLElement) => {
    const board = canvas.current!; const ratio = Math.min(2, window.devicePixelRatio || 1);
    const width = board.clientWidth; const height = board.clientHeight;
    if (board.width !== Math.round(width * ratio)) { board.width = Math.round(width * ratio); board.height = Math.round(height * ratio); }
    const context = board.getContext('2d')!; context.setTransform(ratio, 0, 0, ratio, 0, 0); context.clearRect(0, 0, width, height);
    const columns = width < 760 ? 5 : 10; const cell = width / columns;
    const squeeze = smooth(span(p, .62, .82));
    const band = width < 760 ? 72 : 120;
    const top = squeeze * (height - band); const depth = mix(cell * .62, band / 2, squeeze);
    const lean = smooth(span(p, .16, .42)) * depth;
    for (let column = 0; column < columns; column++) {
      const order = Math.abs(column - (columns - 1) / 2) / columns;
      const rise = smooth(span(p, .06 + order * .16, .26 + order * .16));
      if (!rise) continue;
      let pair = 0;
      for (let index = 1; index < PAIRS.length; index++) if (p > [.36, .47, .58][index - 1] + column / columns * .07) pair = index;
      const [ground, bar] = PAIRS[pair]; const x = column * cell;
      context.save(); context.beginPath(); context.rect(x - .5, top + (height - top) * (1 - rise), cell + 1, height); context.clip();
      context.fillStyle = ground; context.fillRect(x - .5, top, cell + 1, height);
      context.fillStyle = bar;
      for (let y = top - depth * 2; y < height + depth; y += depth * 2) {
        context.beginPath(); context.moveTo(x - .5, y); context.lineTo(x + cell + .5, y + lean); context.lineTo(x + cell + .5, y + lean + depth); context.lineTo(x - .5, y + depth); context.fill();
      }
      context.restore();
    }
    element.style.setProperty('--logo', String(1 - span(p, .1, .2)));
    // The coin rolls off to the right as the first columns rise.
    element.querySelector<HTMLElement>('[data-leg]')!.dataset.roll = String(span(p, .02, .17) ** 1.6);
    element.style.setProperty('--posters', String(smooth(span(p, .68, .92))));
    element.style.setProperty('--sign', String(span(p, .8, .9)));
  }, []);
  useEffect(() => { if (isStill()) paint(1, section.current!); }, [paint]);
  useTick(section, (_, element) => {
    if (isStill()) { paint(1, element); return; }
    at.current += (pinned(element) - at.current) * .16;
    paint(at.current, element);
  });
  return (
    <section ref={section} className="tv-pattern" aria-labelledby="tv-pattern">
      <div className="tv-pattern-stage">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="tv-pattern-logo"><Logo /><span className="tv-leg" data-leg="2-to" data-keep="" aria-hidden="true" /></div>
        <div className="tv-pattern-posters">{title}<div>{children}</div></div>
        <Logo className="tv-pattern-sign" />
      </div>
    </section>
  );
}

/* ---------- Tilt and swing: flat mockups that behave like objects ---------- */

/** Turns towards the pointer in 3D. */
export function Tilt({ children, className = '', strength = 9 }: { children: ReactNode; className?: string; strength?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const move = (x: number, y: number) => { root.current?.style.setProperty('--rx', `${-y * strength}deg`); root.current?.style.setProperty('--ry', `${x * strength}deg`); };
  return (
    <div ref={root} className={`tv-tilt ${className}`}
      onPointerMove={event => { if (event.pointerType !== 'mouse' || isStill()) return; const box = event.currentTarget.getBoundingClientRect(); move((event.clientX - box.left) / box.width * 2 - 1, (event.clientY - box.top) / box.height * 2 - 1); }}
      onPointerLeave={() => move(0, 0)}>
      <div className="tv-tilt-body">{children}</div>
    </div>
  );
}

/** Hangs from its top edge and swings with the speed of the scroll, then settles. */
export function Swing({ children, className = '', weight = 1 }: { children: ReactNode; className?: string; weight?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const body = useRef({ angle: 0, speed: 0, scroll: 0 });
  useTick(root, (_, element) => {
    if (isStill()) return;
    const now = body.current; const top = window.scrollY;
    if (!now.scroll) now.scroll = top;
    const push = clamp((top - now.scroll) / 60, -1.6, 1.6); now.scroll = top;
    now.speed += (-now.angle * .035 / weight + push * .28 / weight); now.speed *= .955; now.angle = clamp(now.angle + now.speed, -13, 13);
    element.style.setProperty('--swing', `${now.angle.toFixed(2)}deg`);
  });
  return <div ref={root} className={`tv-swing ${className}`}><div>{children}</div></div>;
}

/** Moves its children at a slightly different speed from the page. */
export function Drift({ children, className = '', by = 40 }: { children: ReactNode; className?: string; by?: number }) {
  const root = useRef<HTMLDivElement>(null);
  useTick(root, (_, element) => { if (!isStill()) element.style.setProperty('--drift', `${((.5 - passing(element)) * by).toFixed(1)}px`); });
  return <div ref={root} className={`tv-drift ${className}`}><div>{children}</div></div>;
}

/** Marks itself once it has been seen, for one-time CSS moves such as a light box switching on. */
export function Seen({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'figure' | 'header' }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = root.current!;
    element.classList.add('is-waiting');
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { element.classList.add('is-seen'); observer.disconnect(); } }, { threshold: .25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <Tag ref={root as never} className={`tv-seen ${className}`}>{children}</Tag>;
}

/* ---------- 7. Coins in orbit ---------- */

type Coin = { key: string; name: string };

/** Every coin turns on its own axis while the whole set circles the Tiva coin. Drag anywhere to push the orbit. */
export function Orbit({ coins, label }: { coins: Coin[]; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const centre = useRef<HTMLCanvasElement>(null);
  const nodes = useRef<(HTMLCanvasElement | null)[]>([]);
  const loaded = useRef<Record<string, Sprite>>({});
  const state = useRef({ angle: .3, speed: .05, scroll: 0, last: 0, held: false, x: 0, over: -1, landed: -1 });
  const near = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || near.current) return;
      near.current = true; observer.disconnect();
      for (const key of ['tiva', ...coins.map(coin => coin.key)]) spriteOf(key).then(sprite => { loaded.current[key] = sprite; }, () => {});
    }, { rootMargin: '120% 0px' });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, [coins]);
  useTick(root, (time, element) => {
    const now = state.current; const still = isStill();
    const step = now.last ? Math.min(50, time - now.last) / 1000 : 0; now.last = time;
    const scroll = window.scrollY; const push = now.scroll ? (scroll - now.scroll) / 9000 : 0; now.scroll = scroll;
    if (!still) {
      now.speed += (.05 - now.speed) * .02;
      if (!now.held) now.angle += step * now.speed * (now.over >= 0 ? .15 : 1);
      now.angle += push;
    }
    const open = still ? 1 : smooth(span(passing(element), .16, .46));
    const width = element.clientWidth; const height = element.clientHeight; const small = width < 760;
    const rx = width * (small ? .46 : .4) * open; const ry = height * (small ? .36 : .33) * open;
    const base = Math.min(width * (small ? .2 : .115), height * .24);
    nodes.current.forEach((node, index) => {
      if (!node) return;
      const turn = now.angle + index / coins.length; const a = turn * Math.PI * 2;
      const depth = Math.sin(a); const size = base * mix(.62, 1.18, (depth + 1) / 2) * (now.over === index ? 1.16 : 1) * mix(.3, 1, open);
      const tilt = small ? 0 : Math.cos(a) * height * -.06;
      node.style.width = node.style.height = `${size}px`;
      node.style.transform = `translate3d(${width / 2 + Math.cos(a) * rx - size / 2}px, ${height / 2 + depth * ry + tilt - size / 2}px, 0)`;
      node.style.zIndex = String(depth > 0 ? 6 : 2);
      node.style.opacity = String(clamp(open * 3));
      const sprite = loaded.current[coins[index].key];
      if (sprite) drawSprite(node, sprite, still ? .03 : now.over === index ? .02 : turn * 3 + index * .13);
    });
    if (centre.current && loaded.current.tiva) {
      // Picks up exactly where the travelling coin stopped turning.
      const here = centre.current.parentElement!.hasAttribute('data-landed');
      now.landed = here ? (now.landed < 0 ? now.angle : now.landed) : -1;
      drawSprite(centre.current, loaded.current.tiva, still || !here ? 0 : (now.angle - now.landed) * 1.5);
    }
  });
  return (
      <div ref={root} className="tv-orbit" role="img" aria-label={label}
        onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); Object.assign(state.current, { held: true, x: event.clientX }); }}
        onPointerMove={event => { const now = state.current; if (!now.held) return; const moved = (event.clientX - now.x) / event.currentTarget.clientWidth; now.x = event.clientX; now.angle -= moved * .5; now.speed = clamp(-moved * 22, -1.4, 1.4); }}
        onPointerUp={() => { state.current.held = false; }} onPointerCancel={() => { state.current.held = false; }}>
        <span className="tv-orbit-centre" data-leg="3-to" data-turn="0"><canvas ref={centre} aria-hidden="true" /></span>
        {coins.map((coin, index) => <canvas key={coin.key} ref={node => { nodes.current[index] = node; }} className="tv-orbit-coin" title={coin.name} aria-hidden="true" onPointerEnter={() => { state.current.over = index; }} onPointerLeave={() => { state.current.over = -1; }} />)}
      </div>
  );
}
/** The billboard's row of coins, actually turning. */
export function CoinRow({ count = 8 }: { count?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const sprite = useRef<Sprite>(undefined);
  useEffect(() => { spriteOf('tiva').then(value => { sprite.current = value; }, () => {}); }, []);
  useTick(root, (time, element) => {
    if (!sprite.current) return;
    const at = isStill() ? .1 : passing(element) * 1.4 + time / 14000;
    element.querySelectorAll('canvas').forEach((canvas, index) => drawSprite(canvas, sprite.current!, at + index / count * .5));
  });
  return <div ref={root} className="tv-coinrow" aria-hidden="true">{Array.from({ length: count }, (_, index) => <canvas key={index} />)}</div>;
}

/* ---------- 9. Close ---------- */

const CLOSE: Sequence = { name: 'close', count: 56, width: 960, height: 960 };

export function Close({ label, children }: { label: string; children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sequence = useSequence(canvas, CLOSE, 1);
  const at = useRef(0);
  useTick(section, (_, element) => {
    if (isStill()) return;
    at.current += (span(pinned(element), .12, .82) - at.current) * .12;
    sequence.current?.draw(at.current);
    element.style.setProperty('--p', String(at.current));
  });
  return (
    <section ref={section} className="tv-close" aria-labelledby="tv-close">
      <div className="tv-close-stage">
        <div className="tv-close-art" role="img" aria-label={label}><canvas ref={canvas} aria-hidden="true" /><span className="tv-leg tv-leg-close" data-leg="4-to" aria-hidden="true" /></div>
        {children}
      </div>
    </section>
  );
}
