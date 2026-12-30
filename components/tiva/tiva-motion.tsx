/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Drawn SVGs and layered loops are each one labelled image. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, RefObject } from 'react';
import { tivaLogo } from '@/lib/tiva-vectors';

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

const [symbol, t, i, v, a] = tivaLogo.paths;
const [dot, stem] = i.split(/(?=M)/);
/** The top of each bar, from the ground up on the left and from the top down on the right. */
const STAIRS = [21.16, 13.31, 5.46];
const TURNED = [9.29, 17.14, 25];

/**
 * The logo at the top of the page, put together the way it was designed: a staircase, its right half turned
 * over, then the letters and the dot. After that the half turns back to stairs for a moment, now and then.
 */
export function LogoBuild() {
  return (
    <svg className="tv-build" viewBox={tivaLogo.viewBox} role="img" aria-label="Tiva" fill="currentColor">
      <defs>
        {STAIRS.map((y, step) => <clipPath key={y} id={`tv-stair-${step}`}><rect x="-1" y={y - .05} width="18.08" height="4.44" /></clipPath>)}
        <clipPath id="tv-half">{TURNED.map(y => <rect key={y} x="17.08" y={y - .05} width="18" height="4.44" />)}</clipPath>
        <clipPath id="tv-letters"><rect x="38" y="-1" width="67" height="31" /></clipPath>
      </defs>
      {STAIRS.map((y, step) => <g key={y} className="tv-stair" style={{ '--n': step } as CSSProperties}><path d={symbol} clipPath={`url(#tv-stair-${step})`} /></g>)}
      <g className="tv-half"><path d={symbol} clipPath="url(#tv-half)" /></g>
      <g clipPath="url(#tv-letters)">{[t, stem, v, a].map((path, letter) => <path key={path.slice(0, 24)} className="tv-letter" style={{ '--n': letter } as CSSProperties} d={path} />)}</g>
      <path className="tv-dot" d={dot} />
    </svg>
  );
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

export const ease = (value: number) => { const t = clamp(value); return t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2; };
export const mix = (from: number, to: number, t: number) => from + (to - from) * t;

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
