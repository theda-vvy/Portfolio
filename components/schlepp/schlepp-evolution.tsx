'use client';
import { useEffect, useRef, useState } from 'react';
import { evolutionLetters, evolutionRegistered, evolutionRoof } from '@/lib/schlepp-evolution';

/** Flat x, y in the old logo then x, y in the new one, point after point, on a 1000 by 300 stage. */
const numbers = (list: string) => Float32Array.from(list.split(','), Number);
const roof = evolutionRoof.map(numbers);
const letters = evolutionLetters.map(contours => contours.map(numbers));

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);
/** Where a part has got to when the whole change is at `t`, given when that part starts and stops moving. */
const phase = (t: number, start: number, end: number) => ease(clamp((t - start) / (end - start)));

/** The middle of the roof, before and after, so it can travel first and grow second. */
const middle = [0, 2].map(offset => {
  const xs = roof.flatMap(shape => Array.from(shape).filter((_, i) => i % 4 === offset));
  return (Math.min(...xs) + Math.max(...xs)) / 2;
});

type Pen = { moveTo: (x: number, y: number) => void; lineTo: (x: number, y: number) => void; closePath: () => void };

function trace(pen: Pen, shape: Float32Array, k: number, dx = 0, dy = 0) {
  for (let i = 0; i < shape.length; i += 4) {
    const x = shape[i] + (shape[i + 2] - shape[i]) * k + dx;
    const y = shape[i + 1] + (shape[i + 3] - shape[i + 1]) * k + dy;
    if (i) pen.lineTo(x, y); else pen.moveTo(x, y);
  }
  pen.closePath();
}

const white = '#FFFFFF';
const black = '#000000';
const oldOrange = '#FF9233';
const evergreen = '#013E28';
const cream = '#FFFAF3';

/** Milliseconds: rest on the old logo, change, rest on the new one, change back. */
const beats = { old: 1200, forward: 3400, fresh: 2200, back: 2800 };
const round = beats.old + beats.forward + beats.fresh + beats.back;

/** How far through the change a moment in the loop is: 0 is the old logo, 1 is the new one. */
function progressAt(time: number) {
  let left = time % round;
  if (left < beats.old) return 0;
  left -= beats.old;
  if (left < beats.forward) return left / beats.forward;
  left -= beats.forward;
  if (left < beats.fresh) return 1;
  return 1 - (left - beats.fresh) / beats.back;
}

function paint(context: CanvasRenderingContext2D, registered: Path2D, width: number, height: number, t: number) {
  const scale = (width * (width < height * 1.5 ? 0.82 : 0.72)) / 920;
  const edge = Math.round(width * (0.5 + Math.cos(Math.PI * t) / 2));
  const place = () => context.setTransform(scale, 0, 0, scale, width / 2 - 500 * scale, height / 2 - 150 * scale);

  // The letters make room, the roof crosses above them, then it comes down and opens into the mountain.
  const across = phase(t, 0.3, 0.7);
  const k = phase(t, 0.52, 0.9);
  const dx = (middle[1] - middle[0]) * (across - k);
  const dy = -12 * Math.sin(Math.PI * clamp(t / 0.7));
  const word = letters.map((contours, i) => {
    const path = new Path2D();
    const l = phase(t, 0.02 + (6 - i) * 0.02, 0.4 + (6 - i) * 0.02);
    contours.forEach(shape => trace(path, shape, l));
    return path;
  });
  const slopes = roof.map(shape => { const path = new Path2D(); trace(path, shape, k, dx, dy); return path; });
  const whole = new Path2D();
  roof.forEach(shape => trace(whole, shape, k, dx, dy));

  const side = (from: number, to: number, ground: string, draw: () => void) => {
    if (to <= from) return;
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.beginPath();
    context.rect(from, 0, to - from, height);
    context.clip();
    context.fillStyle = ground;
    context.fillRect(from, 0, to - from, height);
    place();
    draw();
    context.restore();
  };
  side(edge, width, evergreen, () => {
    context.fillStyle = cream;
    word.forEach(path => context.fill(path, 'evenodd'));
    context.fill(whole);
  });
  side(0, edge, white, () => {
    context.fillStyle = black;
    word.forEach(path => context.fill(path, 'evenodd'));
    context.fill(slopes[0]);
    context.fillStyle = oldOrange;
    context.fill(slopes[1]);
    context.globalAlpha = clamp(1 - t / 0.12);
    context.fillStyle = black;
    context.fill(registered, 'evenodd');
  });
}

function outline(shape: Float32Array, k: number) {
  let d = '';
  trace({ moveTo: (x, y) => { d += `M${x.toFixed(1)} ${y.toFixed(1)}`; }, lineTo: (x, y) => { d += `L${x.toFixed(1)} ${y.toFixed(1)}`; }, closePath: () => { d += 'Z'; } }, shape, k);
  return d;
}

/** One logo at rest, for before the animation starts and for anyone who prefers no motion. */
function Still({ k }: { k: 0 | 1 }) {
  return (
    <svg viewBox="40 0 920 300" aria-hidden="true">
      {letters.map((contours, i) => <path key={i} d={contours.map(shape => outline(shape, k)).join('')} fillRule="evenodd" />)}
      {k ? <path d={roof.map(shape => outline(shape, 1)).join('')} /> : <><path d={outline(roof[0], 0)} /><path d={outline(roof[1], 0)} fill={oldOrange} /><path d={evolutionRegistered} fillRule="evenodd" /></>}
    </svg>
  );
}

/**
 * The old logo turning into the new one and back, for as long as it is on screen. Clicking it pauses it.
 * With reduced motion, the two logos stand side by side instead.
 */
export function SchleppEvolution() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const element = stage.current;
    const surface = canvas.current;
    const context = surface?.getContext('2d');
    if (!element || !surface || !context) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const registered = new Path2D(evolutionRegistered);
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let shown = false;
    let drawn = -1;
    const draw = () => {
      const t = progressAt(elapsed);
      if (t === drawn) return;
      drawn = t;
      paint(context, registered, surface.width, surface.height, t);
    };
    const tick = (time: number) => {
      // A long gap means the tab was asleep, so carry on from where it stopped.
      if (last && !paused.current) elapsed += Math.min(time - last, 50);
      last = time;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      element.toggleAttribute('data-moving', !still.matches);
      if (shown && !still.matches) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(([entry]) => {
      const density = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(entry.contentRect.width * density);
      surface.height = Math.round(entry.contentRect.height * density);
      drawn = -1;
      draw();
    });
    const seen = new IntersectionObserver(([entry]) => { shown = entry.isIntersecting; sync(); }, { threshold: 0.2 });
    resize.observe(element);
    seen.observe(element);
    still.addEventListener('change', sync);
    sync();
    return () => { cancelAnimationFrame(frame); resize.disconnect(); seen.disconnect(); still.removeEventListener('change', sync); };
  }, []);

  return (
    <div className="grid-12 sc-evolve">
      <div ref={stage} className="sc-evolve-stage">
        <p className="sr-only">The 2023 Schlepp logo, a lowercase name with a small roof over the e, turns into the 2026 logo, where the roof has become a mountain beside the name.</p>
        <div className="sc-evolve-old"><Still k={0} /></div>
        <div className="sc-evolve-new"><Still k={1} /></div>
        <canvas ref={canvas} aria-hidden="true" />
        <button type="button" aria-label={isPaused ? 'Play the logo animation' : 'Pause the logo animation'} onClick={() => { paused.current = !paused.current; setIsPaused(paused.current); }} />
      </div>
    </div>
  );
}
