'use client';
/* oxlint-disable next/no-img-element -- Pre-sized cut-outs on a coloured ground. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Groups of shapes are labelled as one picture. */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';

const clamp = (value: number, low = 0, high = 1) => Math.max(low, Math.min(high, value));

/** Follows the pointer over one element, in fractions of its size. Touch only counts while a finger is down, so pages still scroll. */
export function watchPointer(box: HTMLElement) {
  const at = { x: 0.5, y: 0.5, near: false, dx: 0, dy: 0 };
  const move = (event: PointerEvent) => {
    const area = box.getBoundingClientRect();
    const x = (event.clientX - area.left) / area.width, y = (event.clientY - area.top) / area.height;
    if (at.near) { at.dx += x - at.x; at.dy += y - at.y; }
    at.x = x; at.y = y; at.near = true;
  };
  const leave = () => { at.near = false; };
  box.addEventListener('pointermove', move); box.addEventListener('pointerdown', move);
  for (const name of ['pointerleave', 'pointercancel']) box.addEventListener(name, leave);
  return { at, stop() { box.removeEventListener('pointermove', move); box.removeEventListener('pointerdown', move); for (const name of ['pointerleave', 'pointercancel']) box.removeEventListener(name, leave); } };
}

/**
 * A field of repeated shapes. Every [data-cell] gets --a, from 0 to 1: how close the pointer is, or, when it is away, a slow wave passing through.
 * What a cell does with it belongs to the brand, in CSS.
 */
export function Field({ className = '', label, reach = 0.16, pace = 0.2, slant = 0.25, children, style }: { className?: string; label: string; reach?: number; pace?: number; slant?: number; children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const cells = [...box.querySelectorAll<HTMLElement>('[data-cell]')].map((node) => ({ node, x: 0, y: 0, a: 0, v: 0, drawn: '' }));
    const measure = () => {
      const area = box.getBoundingClientRect();
      cells.forEach((cell) => { const own = cell.node.getBoundingClientRect(); cell.x = (own.left + own.width / 2 - area.left) / area.width; cell.y = (own.top + own.height / 2 - area.top) / area.width; });
    };
    measure();
    const size = new ResizeObserver(measure); size.observe(box);
    const pointer = watchPointer(box);
    let rest = 1;
    return {
      frame(time, dt) {
        const { at } = pointer, tall = box.clientHeight / box.clientWidth;
        rest += ((at.near ? 0 : 1) - rest) * (1 - Math.exp(-dt * 3));
        const wave = ((time * pace) % (1.7 + slant)) - 0.35;
        cells.forEach((cell) => {
          const idle = Math.exp(-(((cell.x + cell.y * slant - wave) / 0.15) ** 2)) * rest;
          const goal = Math.max(idle, at.near ? Math.exp(-(((cell.x - at.x) ** 2 + (cell.y - at.y * tall) ** 2) / reach ** 2)) : 0);
          cell.v += (90 * (goal - cell.a) - 15 * cell.v) * dt; cell.a += cell.v * dt;
          const drawn = cell.a.toFixed(3);
          if (drawn === cell.drawn) return;
          cell.drawn = drawn; cell.node.style.setProperty('--a', drawn);
        });
      },
      stop() { size.disconnect(); pointer.stop(); },
    };
  });
  return <div ref={ref} className={`sh-field ${className}`} role="img" aria-label={label} style={style}>{children}</div>;
}

export type Thing = { src: string; w: number; h: number; x: number; y: number; size: number; turn?: number; deep?: number };
/** Cut-out objects floating in a space. They drift, get out of the pointer's way, and find their place again. x, y and size are percentages of the width. */
export function Float({ things, label, className = '', children }: { things: Thing[]; label: string; className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const nodes = [...box.querySelectorAll<HTMLElement>('[data-thing]')];
    const now = things.map((_, index) => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, seed: index * 2.4 }));
    const pointer = watchPointer(box);
    return {
      frame(time, dt) {
        const { at } = pointer, tall = box.clientHeight / box.clientWidth, wide = box.clientWidth, steps = Math.ceil(dt / 0.009), part = dt / steps;
        things.forEach((thing, index) => {
          const one = now[index], deep = thing.deep ?? 1;
          const driftX = Math.sin(time * 0.42 + one.seed) * 0.008 * deep, driftY = Math.cos(time * 0.55 + one.seed * 1.3) * 0.013 * deep;
          let pushX = 0, pushY = 0, spin = 0;
          if (at.near) {
            const dx = thing.x / 100 + one.x - at.x, dy = (thing.y / 100) * tall + one.y - at.y * tall, far = Math.hypot(dx, dy) || 0.001;
            const force = Math.exp(-((far / (thing.size / 100 * 0.62 + 0.05)) ** 2)) * 0.11;
            pushX = (dx / far) * force; pushY = (dy / far) * force; spin = (dx / far) * force * 150;
          }
          for (let k = 0; k < steps; k += 1) {
            one.vx += (34 * (driftX + pushX - one.x) - 7 * one.vx) * part; one.x += one.vx * part;
            one.vy += (34 * (driftY + pushY - one.y) - 7 * one.vy) * part; one.y += one.vy * part;
            one.vr += (30 * (spin + Math.sin(time * 0.36 + one.seed) * 3 * deep - one.r) - 6.4 * one.vr) * part; one.r += one.vr * part;
          }
          nodes[index].style.transform = `translate3d(${(one.x * wide).toFixed(2)}px,${(one.y * wide).toFixed(2)}px,0) rotate(${one.r.toFixed(2)}deg)`;
        });
      },
      stop() { pointer.stop(); },
    };
  });
  return (
    <div ref={ref} className={`sh-float ${className}`} role="img" aria-label={label}>
      {children}
      {things.map((thing) => (
        <div key={thing.src + thing.x} data-thing="" className="sh-thing" style={{ left: `${thing.x}%`, top: `${thing.y}%`, width: `${thing.size}%`, zIndex: Math.round((thing.deep ?? 1) * 10) }}>
          <img src={thing.src} width={thing.w} height={thing.h} alt="" loading="lazy" decoding="async" style={{ transform: `translate(-50%,-50%) rotate(${thing.turn ?? 0}deg)` }} />
        </div>
      ))}
    </div>
  );
}

/** Runs `add` on a canvas at the screen's own sharpness. Sizes given to draw are in CSS pixels. */
export function Sketch({ className = '', label, start }: { className?: string; label: string; start: (box: HTMLElement) => (paint: CanvasRenderingContext2D, wide: number, high: number, time: number, dt: number, at: ReturnType<typeof watchPointer>['at']) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const canvas = box.querySelector('canvas')!, paint = canvas.getContext('2d')!;
    const pointer = watchPointer(box), draw = start(box);
    let wide = 0, high = 0;
    const fit = () => {
      const sharp = Math.min(window.devicePixelRatio || 1, 2);
      wide = box.clientWidth; high = box.clientHeight;
      canvas.width = Math.round(wide * sharp); canvas.height = Math.round(high * sharp);
      paint.setTransform(sharp, 0, 0, sharp, 0, 0);
      draw(paint, wide, high, 0, 0, pointer.at);
    };
    fit();
    const size = new ResizeObserver(fit); size.observe(box);
    return { frame(time, dt) { draw(paint, wide, high, time, dt, pointer.at); }, stop() { size.disconnect(); pointer.stop(); } };
  });
  const still = useRef(start);
  useEffect(() => {
    const box = ref.current, canvas = box?.querySelector('canvas');
    if (!box || !canvas || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const paint = canvas.getContext('2d')!, draw = still.current(box);
    canvas.width = box.clientWidth * 2; canvas.height = box.clientHeight * 2;
    paint.setTransform(2, 0, 0, 2, 0, 0);
    draw(paint, box.clientWidth, box.clientHeight, 60, 0, { x: 0.5, y: 0.5, near: false, dx: 0, dy: 0 });
  }, []);
  return <div ref={ref} className={`sh-sketch ${className}`} role="img" aria-label={label}><canvas /></div>;
}
export { clamp };
