/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Layered posters and drawings are each one labelled image. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode, RefObject } from 'react';
import { posters } from '@/lib/tiva-posters';
import { tivaLetters, tivaLogo } from '@/lib/tiva-vectors';

/*
 * The motion follows the brand's own order: the striped band arrives first, parts settle, the accent lands last.
 * Pinned scenes are scrubbed by scroll through one small timeline: any element with data-t="in0 in1 out0 out1"
 * receives --i (0 to 1 while it arrives) and --o (0 to 1 while it leaves). Reduced motion keeps the same steps
 * but each one simply appears.
 */

const ROOT = '/projects/tiva';
const APP = `${ROOT}/app`;
const clamp = (value: number, low = 0, high = 1) => Math.max(low, Math.min(high, value));
const span = (value: number, from: number, to: number) => clamp((value - from) / Math.max(.0001, to - from));
const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSmall = () => window.matchMedia('(max-width: 760px)').matches;

/** Calls `tick` every frame while the element is near the screen. */
function useTick(ref: RefObject<HTMLElement | null>, tick: (element: HTMLElement) => void) {
  const latest = useRef(tick);
  useEffect(() => { latest.current = tick; });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const loop = () => { latest.current(element); frame = requestAnimationFrame(loop); };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    }, { rootMargin: '20% 0px' });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [ref]);
}

/** True once the element has come into view. Parts then settle once and stay. */
function useSeen<T extends HTMLElement>(threshold = .3) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current!;
    if (isStill()) return;
    const box = element.getBoundingClientRect();
    if (box.bottom < 0) return;
    element.dataset.seen = 'no';
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) { observer.disconnect(); element.dataset.seen = 'yes'; }
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
}

/* ---------- Text ---------- */

/** Splits a line into words that rise from behind an edge. Text between asterisks takes the accent colour. */
export function Words({ children, count, from = 0 }: { children: string; count?: number; from?: number }) {
  // Every second part sits between asterisks.
  const words = children.split('*').flatMap((part, index) => part.split(/[ \n]+/).filter(Boolean).map(text => ({ text, accent: index % 2 === 1 })));
  return <>{words.map((word, index) => <span key={`${index}${word.text}`}><span className="tv-w" data-accent={word.accent || undefined} style={{ '--n': index + from, '--c': count ?? words.length } as CSSProperties}><span>{word.text}</span></span>{' '}</span>)}</>;
}

/** A headline or note in the normal flow, revealed word by word once. */
export function Rise({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useSeen<HTMLDivElement>(.4);
  return <div ref={ref} className={`tv-rise ${className}`}>{children}</div>;
}

/* ---------- The striped band ---------- */

/** One parallelogram of the supplied pattern, on its own 145 by 145 field, repeated 133.5 apart. */
const CELL = 145.22; const STEP = 133.53; const SHIFT = 11;
export const bar = (column: number, row: number, dx = 0, dy = 0) => {
  const x = column * CELL + dx; const y = column * SHIFT + row * STEP + dy;
  return `M${x.toFixed(1)} ${y.toFixed(1)}l${CELL} 77.86v67.36l${-CELL} -77.86z`;
};
const bandPath = Array.from({ length: 24 }, (_, column) => {
  const lift = Math.floor((column * SHIFT + 90) / STEP);
  return [-1, 0, 1].map(row => bar(column, row - lift, 0, -53)).join('');
}).join('');

export function Logo({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox={tivaLogo.viewBox} role="img" aria-label="Tiva" fill="currentColor">{tivaLogo.paths.map(path => <path key={path.slice(0, 24)} d={path} />)}</svg>;
}

const Band = ({ tone }: { tone: 'b' | 'o' }) => <svg className="tv-band" data-tone={tone} viewBox="0 0 3400 83" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><path d={bandPath} /></svg>;

/**
 * Stays at the foot of the screen. The section behind it chooses the colouring with data-rail,
 * and it slides away where the work already carries its own band.
 */
export function Rail() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current!; const main = element.parentElement!;
    const marks = [...main.querySelectorAll<HTMLElement>('[data-rail]')];
    let frame = 0; let tone = '';
    const read = () => {
      frame = 0;
      const line = window.innerHeight - element.offsetHeight * 1.2;
      let next = 'off';
      for (const mark of marks) { const box = mark.getBoundingClientRect(); if (box.top <= line && box.bottom > line) next = mark.dataset.rail!; }
      if (next === tone) return;
      // It always enters from the left and leaves to the right.
      if (next !== 'off' && (tone === 'off' || !tone)) { element.dataset.state = 'before'; void element.offsetWidth; element.dataset.tone = next; }
      if (next !== 'off') element.dataset.tone = next;
      element.dataset.state = next === 'off' ? 'after' : 'on';
      tone = next;
    };
    const ask = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, []);
  return <div ref={ref} className="tv-rail" data-state="before" data-tone="b" aria-hidden="true"><div><Band tone="b" /><Band tone="o" /><Logo /><span>tivafinance.com</span></div></div>;
}

/* ---------- Pinned scenes ---------- */

type Part = { node: HTMLElement; range: number[]; i: number; o: number };

/** Writes --i and --o on every timed part, only where they changed. */
function play(parts: Part[], at: number, still: boolean) {
  for (const part of parts) {
    const [a, b, c, d] = part.range;
    let i = span(at, a, b); let o = c === undefined ? 0 : span(at, c, d);
    if (still) { i = i >= .5 || a < 0 ? 1 : 0; o = o >= .5 ? 1 : 0; }
    if (i !== part.i) { part.i = i; part.node.style.setProperty('--i', i.toFixed(4)); part.node.toggleAttribute('data-on', i > .35); }
    if (o !== part.o) { part.o = o; part.node.style.setProperty('--o', o.toFixed(4)); part.node.toggleAttribute('data-gone', o >= 1); }
  }
}

/** Holds the screen for `length` screens and scrubs everything inside that carries data-t. */
export function Scene({ length, children, className = '', rail, label, onProgress }: { length: number; children: ReactNode; className?: string; rail?: 'b' | 'o' | 'off'; label?: string; onProgress?: (p: number, element: HTMLElement) => void }) {
  const ref = useRef<HTMLElement>(null);
  const last = useRef(-1);
  const parts = useRef<Part[]>([]);
  useEffect(() => {
    parts.current = [...ref.current!.querySelectorAll<HTMLElement>('[data-t]')].map(node => ({ node, range: node.dataset.t!.split(' ').map(Number), i: -1, o: -1 }));
    last.current = -1;
  });
  useTick(ref, element => {
    const from = last.current; const still = isStill();
    const box = element.getBoundingClientRect();
    const goal = clamp(-box.top / Math.max(1, box.height - window.innerHeight));
    const at = still || from < 0 ? goal : Math.abs(goal - from) < .0002 ? goal : from + (goal - from) * .14;
    if (at === from) return;
    last.current = at;
    play(parts.current, at, still);
    element.style.setProperty('--p', at.toFixed(4));
    onProgress?.(at, element);
  });
  return <section ref={ref} className={`tv-scene ${className}`} style={{ '--len': length } as CSSProperties} data-rail={rail} aria-label={label}><div className="tv-stage">{children}</div></section>;
}

/* ---------- Posters, built from their own layers ---------- */

const POSTER_W = 677; const POSTER_H = 846;
const STRIP = { left: 48 / POSTER_W, width: 580.7 / POSTER_W, height: 82.7 / POSTER_H };
const pct = (value: number) => `${(value * 100).toFixed(3)}%`;

export function PosterArt({ id, sizes = '(max-width: 760px) 86vw, 30vw' }: { id: string; sizes?: string }) {
  const data = posters[id];
  const layer = (part: string) => <img className={`tv-p-${part}`} src={`${APP}/${id}-${part}-s.webp`} srcSet={`${APP}/${id}-${part}-s.webp 600w, ${APP}/${id}-${part}.webp 1083w`} sizes={sizes} alt="" width={1083} height={1354} loading="lazy" decoding="async" />;
  const total = data.l?.flatMap(line => line[2].flatMap(run => run[0].split(' '))).length ?? 0;
  let count = 0;
  const own = id === '5l' || id === '5r';
  return (
    <div className="tv-p" role="img" aria-label={data.a} data-front={data.v} style={{ '--g0': data.c[0], '--g1': data.c[1] } as CSSProperties}>
      {layer('g')}
      {data.o && layer('o')}
      {data.s && (own
        ? <span className="tv-p-strip tv-p-strip-own"><img src={`${APP}/${id}-s1.webp`} alt="" loading="lazy" style={{ left: 0, top: pct(698 / POSTER_H), width: pct(564 / POSTER_W) }} /><img src={`${APP}/${id}-s2.webp`} alt="" loading="lazy" style={{ left: pct(564 / POSTER_W), top: pct(645.3 / POSTER_H), width: pct(113 / POSTER_W) }} /></span>
        : <span className="tv-p-strip" style={{ left: pct(STRIP.left), width: pct(STRIP.width), top: pct(data.s[1] / POSTER_H), height: pct(STRIP.height) }}><img src={`${APP}/strip-${data.s[0]}.webp`} alt="" loading="lazy" /></span>)}
      {data.l && <span className="tv-p-text" aria-hidden="true">{data.l.map(([x, y, runs]) => (
        <span key={y} style={{ left: pct(x / POSTER_W), top: pct(y / POSTER_H) }}>{runs.map(([text, colour]) => text.split(' ').map(word => <span key={word} className="tv-w" style={{ color: colour, '--n': count++, '--c': total } as CSSProperties}><span>{word}</span></span>))}</span>
      ))}</span>}
    </div>
  );
}

export function Poster({ id, sizes, delay = 0 }: { id: string; sizes?: string; delay?: number }) {
  const ref = useSeen<HTMLElement>(.35);
  return <figure ref={ref} className="tv-poster" style={{ '--d': `${delay}ms` } as CSSProperties}><PosterArt id={id} sizes={sizes} /></figure>;
}

/** A full-width mockup that settles into place. */
export function Shot({ name, alt, width = 1920, height = 1080, className = '', position }: { name: string; alt: string; width?: number; height?: number; className?: string; position?: string }) {
  const ref = useSeen<HTMLElement>(.2);
  return <figure ref={ref} className={`tv-shot ${className}`}><img src={`${APP}/${name}.webp`} srcSet={`${APP}/${name}-s.webp 900w, ${APP}/${name}.webp ${width}w`} sizes="100vw" alt={alt} width={width} height={height} style={position ? { objectPosition: position } : undefined} loading="lazy" decoding="async" /></figure>;
}

/** Hangs from its top edge and swings a little when it arrives, then settles. */
export function Settle({ children, className = '', threshold }: { children: ReactNode; className?: string; threshold?: number }) {
  const ref = useSeen<HTMLDivElement>(threshold);
  return <div ref={ref} className={`tv-settle ${className}`}>{children}</div>;
}

/* ---------- Drawings that make themselves ---------- */

type Drawing = { w: number; h: number; d: string; c: string };
let drawingFile: Promise<Record<string, Drawing>> | undefined;

/** Lays a drawing down stroke by stroke, following --i of the nearest timed ancestor. */
export function Draw({ id, className = '' }: { id: string; className?: string }) {
  const [drawing, setDrawing] = useState<Drawing>();
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef(-1);
  useEffect(() => {
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      drawingFile ??= fetch(`${APP}/drawings.json`).then(response => response.json() as Promise<Record<string, Drawing>>);
      drawingFile.then(file => setDrawing(file[id]), () => {});
    }, { rootMargin: '150% 0px' });
    near.observe(ref.current!);
    return () => near.disconnect();
  }, [id]);
  useTick(ref, element => {
    const shown = Number(getComputedStyle(element).getPropertyValue('--i') || 1);
    const strokes = element.querySelectorAll('path');
    if (!strokes.length || shown === last.current) return;
    last.current = shown;
    strokes.forEach((stroke, index) => { stroke.style.opacity = String(clamp(shown * (strokes.length + 6) - index, 0, 6) / 6); });
  });
  useEffect(() => { last.current = -1; }, [drawing]);
  const strokes = drawing?.d.split('M').filter(Boolean) ?? [];
  const size = Math.max(1, Math.ceil(strokes.length / 90));
  return (
    <div ref={ref} className={`tv-draw ${className}`} aria-hidden="true">
      {drawing && <svg viewBox={`0 0 ${drawing.w} ${drawing.h}`} fill={drawing.c}>{Array.from({ length: Math.ceil(strokes.length / size) }, (_, index) => <path key={index} d={strokes.slice(index * size, (index + 1) * size).map(part => `M${part}`).join('')} style={{ opacity: 0 }} />)}</svg>}
    </div>
  );
}

/* ---------- Rendered sequences ---------- */

/** Loads frames coarse to fine once near, and draws the closest frame it has to the scene's --i. */
export function Frames({ name, count, width, height, className = '' }: { name: string; count: number; width: number; height: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const store = useRef({ frames: [] as (HTMLImageElement | undefined)[], shown: -1 });
  useEffect(() => {
    const element = ref.current!; const small = isSmall(); let alive = true;
    const order = [...new Set([count - 1, ...(small ? [16, 8, 4, 2] : [16, 8, 4, 2, 1]).flatMap(step => Array.from({ length: Math.ceil(count / step) }, (_, index) => index * step))])];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let next = 0;
      const lane = async () => {
        while (alive && next < order.length) {
          const index = order[next++]; const image = new Image();
          image.src = `${ROOT}/seq/${name}${small ? '-s' : ''}/${String(index).padStart(3, '0')}.webp`;
          try { await image.decode(); } catch { continue; }
          if (alive) store.current.frames[index] = image;
        }
      };
      for (let lanes = 0; lanes < 6; lanes++) void lane();
    }, { rootMargin: '150% 0px' });
    observer.observe(element);
    return () => { alive = false; observer.disconnect(); };
  }, [name, count]);
  useTick(ref, element => {
    const { frames, shown } = store.current;
    const wanted = Math.round(clamp(Number(getComputedStyle(element).getPropertyValue('--i') || 1)) * (count - 1));
    let best = -1;
    for (let away = 0; away < count && best < 0; away++) { if (frames[wanted - away]) best = wanted - away; else if (frames[wanted + away]) best = wanted + away; }
    if (best < 0 || best === shown) return;
    const canvas = element as HTMLCanvasElement; const image = frames[best]!;
    if (canvas.width !== image.naturalWidth) { canvas.width = image.naturalWidth; canvas.height = image.naturalHeight; }
    const context = canvas.getContext('2d')!;
    context.clearRect(0, 0, canvas.width, canvas.height); context.drawImage(image, 0, 0);
    store.current.shown = best;
  });
  return <canvas ref={ref} className={className} width={width} height={height} aria-hidden="true" />;
}

/* ---------- Stairs into the symbol ---------- */

/* The six bars of the supplied symbol: x, y, width. Each is 7.82 high, on the logo's own 186 by 54 field. */
const LEFT = [[16.36, 9.86, 14.49], [6.75, 24.03, 24.1], [0, 38.2, 30.85]];
const RIGHT = [[30.7, 16.77, 30.83], [30.7, 30.94, 24.08], [30.7, 45.11, 14.47]];
const HIGH = 7.82; const MID = 30.77;
const ease = (value: number) => { const t = clamp(value); return t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2; };
const mix = (from: number, to: number, t: number) => from + (to - from) * t;

/** Draws the logo's own reasoning: a staircase from the front, flattened to lines, half of it turned over, then locked. */
export function Stairs({ parts }: { parts: { build: [number, number]; flat: [number, number]; turn: [number, number]; lock: [number, number]; name: [number, number] } }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef(-1);
  useTick(ref, element => {
    const scene = element.closest<HTMLElement>('.tv-scene')!;
    const p = Number(scene.style.getPropertyValue('--p') || 0);
    if (p === last.current) return;
    last.current = p;
    const still = isStill();
    const at = (range: [number, number]) => { const t = span(p, ...range); return still ? Number(t >= .5) : t; };
    const flat = ease(at(parts.flat)); const turn = ease(at(parts.turn)); const lock = ease(at(parts.lock)); const name = ease(at(parts.name));
    const faces = element.querySelectorAll<SVGPathElement>('[data-face]'); const treads = element.querySelectorAll<SVGPathElement>('[data-tread]');
    const build = at(parts.build);
    const swing = Math.sin(turn * Math.PI);
    for (let tier = 0; tier < 3; tier++) {
      // The bottom step is laid first.
      const laid = ease(clamp(build * 3 - (2 - tier)));
      const [lx, ly, lw] = LEFT[tier]; const half = lw;
      const depth = (1 - flat) * 5.4; const y = mix(ly + (tier - 1) * 1.4, ly, flat); const high = mix(HIGH + 1.6, HIGH, flat);
      const drop = (1 - laid) * 16; const radius = .45;
      const box = (x: number, top: number, width: number, height: number) => `M${x + radius} ${top}h${width - radius * 2}q${radius} 0 ${radius} ${radius}v${height - radius * 2}q0 ${radius} ${-radius} ${radius}h${-(width - radius * 2)}q${-radius} 0 ${-radius} ${-radius}v${-(height - radius * 2)}q0 ${-radius} ${radius} ${-radius}z`;
      faces[tier].setAttribute('d', box(lx, y, half + (swing < .02 && lock < .02 ? .9 : 0), high));
      // The right half starts as the mirror of the left, turns over about its own middle, then drops half a step.
      const [, ry, rw] = RIGHT[2 - tier];
      const start = y; const over = LEFT[2 - tier][1];
      const rx = MID + swing * 9; const top = mix(mix(start, over, turn), ry, lock);
      faces[tier + 3].setAttribute('d', box(mix(rx, 30.7, lock), top, mix(half, rw, lock), high));
      const inset = 2.6 * (1 - flat);
      treads[tier].setAttribute('d', depth < .05 ? '' : `M${lx} ${y}L${lx + inset} ${y - depth}H${MID * 2 - lx - inset}L${MID * 2 - lx} ${y}Z`);
      for (const node of [faces[tier], faces[tier + 3], treads[tier]]) { node.style.opacity = String(clamp(laid * 1.6)); node.style.transform = `translateY(${drop}px)`; }
    }
    const small = isSmall();
    element.style.setProperty('--name', String(name));
    element.querySelector('svg')!.setAttribute('viewBox', `${mix(small ? -8 : -24, -8, name)} ${mix(-4, -46, name)} ${mix(small ? 78 : 110, 202, name)} ${mix(66, 146, name)}`);
  });
  return (
    <div ref={ref} className="tv-stairs" role="img" aria-label="A staircase seen from the front loses its depth, becomes three lines, and half of it turns over to make the Tiva symbol. The name then slides out beside it.">
      <svg viewBox="-24 -4 110 66" aria-hidden="true">
        {[0, 1, 2].map(tier => <path key={tier} data-tread="" className="tv-tread" />)}
        {[0, 1, 2, 3, 4, 5].map(face => <path key={face} data-face="" className="tv-face" />)}
        <g className="tv-name">{tivaLetters.map(path => <path key={path.slice(0, 20)} d={path} />)}</g>
      </svg>
    </div>
  );
}

/* ---------- The pattern ---------- */

const ORIGIN = [0, 1, 2, 3].flatMap(column => [0, 1].map(row => [column, row] as const));
const FIELD = Array.from({ length: 16 }, (_, column) => Array.from({ length: 15 }, (_row, row) => bar(column - 6, row - 7))).flat().join('');

/** The supplied pattern, one shape at a time, then as a field that shrinks into the band and grows into a crop. */
export function PatternField() {
  return (
    <svg className="tv-field" viewBox="0 0 581 312" aria-hidden="true">
      <g className="tv-field-all"><path d={FIELD} /></g>
      <g className="tv-field-origin">{ORIGIN.map(([column, row], index) => <path key={index} d={bar(column, row)} style={{ '--n': index } as CSSProperties} />)}</g>
    </svg>
  );
}
