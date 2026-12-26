/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Drawn SVGs and layered loops are each one labelled image. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, RefObject } from 'react';
import { tivaLetters, tivaLogo } from '@/lib/tiva-vectors';

/*
 * Everything that moves here is a loop. It plays by itself while it is on screen, stops when it is not,
 * and never waits for the scroll. Reduced motion, or the pause button, leaves each piece in a finished state.
 */

export const ROOT = '/projects/tiva';
export const clamp = (value: number, low = 0, high = 1) => Math.max(low, Math.min(high, value));
export const REDUCED = '(prefers-reduced-motion: reduce)';
export const MOTION = 'tiva-motion';

/** Tells a loop when to play: on screen, not paused, and motion is welcome. Also written to the element as data-live. */
export function useLive<T extends HTMLElement>(ref: RefObject<T | null>) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const element = ref.current!; const reduced = window.matchMedia(REDUCED); let near = false;
    const decide = () => {
      const next = near && !reduced.matches && document.documentElement.dataset.tivaMotion !== 'off';
      element.toggleAttribute('data-live', next); setLive(next);
    };
    const observer = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; decide(); }, { rootMargin: '10% 0px' });
    observer.observe(element);
    window.addEventListener(MOTION, decide); reduced.addEventListener('change', decide);
    return () => { observer.disconnect(); window.removeEventListener(MOTION, decide); reduced.removeEventListener('change', decide); };
  }, [ref]);
  return live;
}

/** One quiet control for every loop on the page. */
export function MotionToggle() {
  const [off, setOff] = useState(false);
  useEffect(() => () => { delete document.documentElement.dataset.tivaMotion; }, []);
  const flip = () => {
    if (off) delete document.documentElement.dataset.tivaMotion; else document.documentElement.dataset.tivaMotion = 'off';
    setOff(!off); window.dispatchEvent(new Event(MOTION));
  };
  return <button type="button" className="tv-toggle" onClick={flip}>{off ? 'Play motion' : 'Pause motion'}</button>;
}

export function Logo({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox={tivaLogo.viewBox} role="img" aria-label="Tiva" fill="currentColor">{tivaLogo.paths.map(path => <path key={path.slice(0, 24)} d={path} />)}</svg>;
}

/** A seamless 60 frames a second film with a still first frame. */
export function Film({ name, alt, width, height, eager }: { name: string; alt: string; width: number; height: number; eager?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const live = useLive(ref);
  useEffect(() => {
    const film = video.current!;
    if (!live) { film.pause(); return; }
    if (!film.src) film.src = `${ROOT}/film/${name}${window.innerWidth * Math.min(2, window.devicePixelRatio) <= 1200 ? '-s' : ''}.mp4`;
    film.play().catch(() => {});
  }, [live, name]);
  return (
    <figure ref={ref} className="tv-film" style={{ aspectRatio: `${width}/${height}` }}>
      <img src={`${ROOT}/film/${name}.webp`} srcSet={`${ROOT}/film/${name}-s.webp 1000w, ${ROOT}/film/${name}.webp 2560w`} sizes="100vw" alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
      <video ref={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
    </figure>
  );
}

/* ---------- Stairs into the logo ---------- */

/* The six bars of the symbol: x, y, width. Each is 7.82 high, on the logo's own 186 by 54 field. */
export const LEFT = [[16.36, 9.86, 14.49], [6.75, 24.03, 24.1], [0, 38.2, 30.85]];
export const RIGHT = [[30.7, 16.77, 30.83], [30.7, 30.94, 24.08], [30.7, 45.11, 14.47]];
export const HIGH = 7.82; const MID = 30.77; const LOOP = 13;
export const ease = (value: number) => { const t = clamp(value); return t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2; };
export const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const box = (x: number, y: number, width: number, height: number) => {
  const r = .45;
  return `M${x + r} ${y}h${width - r * 2}q${r} 0 ${r} ${r}v${height - r * 2}q0 ${r} ${-r} ${r}h${-(width - r * 2)}q${-r} 0 ${-r} ${-r}v${-(height - r * 2)}q0 ${-r} ${r} ${-r}z`;
};

/** Sets the drawing to one moment of the loop, in seconds. */
function pose(element: HTMLElement, time: number) {
  const part = (from: number, to: number) => clamp((time - from) / (to - from));
  const build = part(.3, 1.9); const flat = ease(part(2.7, 3.7)); const turn = ease(part(4.4, 5.8)); const lock = ease(part(6.1, 6.8)); const name = ease(part(7.4, 8.6));
  const faces = element.querySelectorAll<SVGPathElement>('[data-face]'); const treads = element.querySelectorAll<SVGPathElement>('[data-tread]');
  const swing = Math.sin(turn * Math.PI);
  for (let tier = 0; tier < 3; tier++) {
    // The bottom step is laid first.
    const laid = ease(clamp(build * 3 - (2 - tier)));
    const [lx, ly, half] = LEFT[tier]; const [, ry, rw] = RIGHT[2 - tier];
    const depth = (1 - flat) * 5.4; const y = mix(ly + (tier - 1) * 1.4, ly, flat); const high = mix(HIGH + 1.6, HIGH, flat);
    faces[tier].setAttribute('d', box(lx, y, half + (swing < .02 && lock < .02 ? .9 : 0), high));
    // The right half starts as the mirror of the left, turns over about its own middle, then drops half a step.
    const top = mix(mix(y, LEFT[2 - tier][1], turn), ry, lock);
    faces[tier + 3].setAttribute('d', box(mix(MID + swing * 9, 30.7, lock), top, mix(half, rw, lock), high));
    const inset = 2.6 * (1 - flat);
    treads[tier].setAttribute('d', depth < .05 ? '' : `M${lx} ${y}L${lx + inset} ${y - depth}H${MID * 2 - lx - inset}L${MID * 2 - lx} ${y}Z`);
    for (const node of [faces[tier], faces[tier + 3], treads[tier]]) { node.style.opacity = String(clamp(laid * 1.6)); node.style.transform = `translateY(${(1 - laid) * 7}px)`; }
  }
  element.style.setProperty('--name', name.toFixed(4));
  element.style.setProperty('--shift', mix(62, 0, name).toFixed(3));
  element.style.opacity = String(1 - part(LOOP - .7, LOOP - .1));
}

/** The logo's own reasoning, on a loop: a staircase from the front, flattened to lines, half of it turned over, then named. */
export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);
  const time = useRef(0);
  useEffect(() => {
    const element = ref.current!;
    if (window.matchMedia(REDUCED).matches) { pose(element, 10); return; }
    if (!live) { if (!time.current) pose(element, 2.3); return; }
    let frame = 0; let before = performance.now();
    const loop = (now: number) => {
      time.current = (time.current + Math.min(100, now - before) / 1000) % LOOP; before = now;
      pose(element, time.current); frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [live]);
  return (
    <div ref={ref} className="tv-steps" role="img" aria-label="A staircase seen from the front loses its depth and becomes three lines. Half of them turn over to make the Tiva symbol, and the name slides out beside it.">
      <svg viewBox="-8 -4 202 66" aria-hidden="true">
        <g className="tv-steps-all">
          {[0, 1, 2].map(tier => <path key={tier} data-tread="" className="tv-tread" />)}
          {[0, 1, 2, 3, 4, 5].map(face => <path key={face} data-face="" />)}
        </g>
        <g className="tv-name">{tivaLetters.map(path => <path key={path.slice(0, 20)} d={path} />)}</g>
      </svg>
    </div>
  );
}

/* ---------- The pattern ---------- */

/* One parallelogram of the pattern on its own field, repeated. Ten columns wide, so one tenth of the width is one full repeat. */
const CELL = 145.22; const REPEAT = 133.53; const SHIFT = 11;
const bar = (column: number, row: number, dy = 0) => `M${(column * CELL).toFixed(1)} ${(column * SHIFT + row * REPEAT + dy).toFixed(1)}l${CELL} 77.86v67.36l${-CELL} -77.86z`;
const FIELD = Array.from({ length: 10 }, (_, column) => Array.from({ length: 13 }, (_row, row) => bar(column, row - 2)).join('')).join('');
const BAND = Array.from({ length: 25 }, (_, column) => [-2, -1, 0, 1].map(row => bar(column, row - Math.floor((column * SHIFT + 90) / REPEAT), -53)).join('')).join('');

/** The pattern moving forward by exactly one step, over and over. */
export function Pattern() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);
  return <div ref={ref} className="tv-pattern" role="img" aria-label="The Tiva pattern in yellow on orange, stepping slowly forward."><svg viewBox="0 0 1452.2 1452.2" aria-hidden="true"><path d={FIELD} /></svg></div>;
}

/** The striped band that sits at the foot of a layout. It moves along by one step, over and over. */
export function Band() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);
  return <div ref={ref} className="tv-band"><svg viewBox="0 0 3400 83" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><path d={BAND} /></svg><Logo /><span>tivafinance.com</span></div>;
}

/* ---------- Drawings that make themselves ---------- */

type Drawing = { w: number; h: number; d: string; c: string };
let drawingFile: Promise<Record<string, Drawing>> | undefined;
const CHUNKS = 28;

/** Fetches one drawing when it is about to be needed, cut into short runs of strokes. */
function useStrokes(id: string, ref: RefObject<HTMLElement | null>) {
  const [drawing, setDrawing] = useState<Drawing>();
  useEffect(() => {
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      drawingFile ??= fetch(`${ROOT}/app/drawings.json`).then(response => response.json() as Promise<Record<string, Drawing>>);
      drawingFile.then(file => setDrawing(file[id]), () => {});
    }, { rootMargin: '100% 0px' });
    near.observe(ref.current!);
    return () => near.disconnect();
  }, [id, ref]);
  if (!drawing) return null;
  const strokes = drawing.d.split('M').filter(Boolean); const size = Math.max(1, Math.ceil(strokes.length / CHUNKS));
  return <svg viewBox={`0 0 ${drawing.w} ${drawing.h}`} aria-hidden="true">{Array.from({ length: Math.ceil(strokes.length / size) }, (_, index) => <path key={index} style={{ '--n': index } as CSSProperties} d={strokes.slice(index * size, (index + 1) * size).map(part => `M${part}`).join('')} />)}</svg>;
}

/** Lays a drawing down stroke by stroke, holds it, clears it and starts again. */
export function Draw({ id, label, delay }: { id: string; label: string; delay: number }) {
  const ref = useRef<HTMLElement>(null);
  useLive(ref);
  const strokes = useStrokes(id, ref);
  return <figure ref={ref} className="tv-draw" style={{ '--d': `${delay}s` } as CSSProperties}><div role="img" aria-label={label}>{strokes}</div></figure>;
}

const STEPS = Array.from({ length: 7 }, (_, column) => [0, 1].map(row => bar(column, row)).join('')).join('');

/** The vault layout from the applications, with its pattern climbing and its drawing being made. */
export function Vault() {
  const ref = useRef<HTMLElement>(null);
  useLive(ref);
  const strokes = useStrokes('15', ref);
  return (
    <figure ref={ref} className="tv-vault tv-draw" role="img" aria-label="Orange layout with a vault door drawn in line above the yellow pattern: Secure enough to forget about." style={{ '--d': '.3s' } as CSSProperties}>
      <svg viewBox="0 0 1920 1080" aria-hidden="true"><g transform="translate(-454.5 678.6) scale(3.949)"><path d={STEPS} /></g></svg>
      <div aria-hidden="true">{strokes}</div>
      <p aria-hidden="true"><span>Secure enough</span>to forget about.</p>
      <Logo />
    </figure>
  );
}
