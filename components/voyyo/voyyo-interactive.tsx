'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { voyyoArm, voyyoTrack, voyyoWord } from '@/lib/voyyo-marks';

type Word = { line: number; box: number[]; d: string };
const TURNS = [0, 90, 180, 270];
/** The wheel looks the same every quarter turn, so it always comes to rest on one. */
const settle = (angle: number) => Math.round(angle / 90) * 90;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (value: number, low = 0, high = 1) => Math.max(low, Math.min(high, value));

export function Wheel({ className = '' }: { className?: string }) {
  return <svg className={`vy-wheel ${className}`} viewBox="-71.2 -71.2 142.4 142.4" aria-hidden="true"><g data-wheel="">{TURNS.map((turn) => <path key={turn} d={voyyoArm} transform={`rotate(${turn})`} />)}</g></svg>;
}

/** The V fans out into a wheel, and the wheel rolls back to its place, leaving the name behind it. Afterwards it rolls with the pointer. */
export function VoyyoLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const wheel = box.querySelector<SVGGElement>('[data-wheel]')!;
    let angle = 0, speed = 0, last: number | null = null, clock = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const near = event.clientY < box.getBoundingClientRect().bottom + 260;
      if (near && last !== null) speed += (event.clientX - last) * 1.5;
      last = near ? event.clientX : null;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return {
      frame(_, dt) {
        clock += dt;
        if (clock < 3) { speed = 0; return; }
        speed = clamp(speed, -900, 900) * Math.exp(-dt * 2.4);
        speed += (settle(angle) - angle) * dt * (Math.abs(speed) < 160 ? 26 : 0);
        angle += speed * dt;
        wheel.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      },
      stop() { window.removeEventListener('pointermove', move); },
    };
  });
  return (
    <div ref={ref} className="vy-logo">
      <svg viewBox="-71.2 -71.2 614 142.4" role="img" aria-label="Voyyo">
        <defs><clipPath id="vy-behind"><rect className="vy-behind" x="78" y="-80" width="540" height="170" /></clipPath></defs>
        <g clipPath="url(#vy-behind)">{voyyoWord.map((d) => <path key={d.slice(0, 30)} d={d} />)}</g>
        <g className="vy-roll-home"><g className="vy-roll-turn"><g data-wheel="">{TURNS.map((turn) => <path key={turn} className="vy-fan" d={voyyoArm} style={{ '--turn': `${turn}deg` } as CSSProperties} />)}</g></g></g>
      </svg>
    </div>
  );
}

/** A line of type. The wheel rolls across one word and lays the highlight behind it. The pointer can roll it back and forth. */
export function Highlight({ words, mark, label, colour, ink, className = '', delay = 0.2 }: { words: Word[]; mark: number; label: string; colour: string; ink: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = `vy-${label.replace(/\W/g, '')}`;
  const [left, , right] = words[mark].box, line = words[mark].line;
  const lines = words.filter((word) => word.line === line);
  const top = Math.min(...lines.map((word) => word.box[1])), tall = Math.max(...words.map((word) => word.box[3])) / (words.at(-1)!.line + 1);
  const size = tall * 0.98, y = top - tall * 0.17, start = left - tall * 0.2, wide = right - left + tall * 0.4, r = size / 2;
  const width = Math.max(...words.map((word) => word.box[2])), height = Math.max(...words.map((word) => word.box[3]));
  const at = (p: number) => `translate(${(start + p * wide + r * p).toFixed(2)} ${(y + r).toFixed(2)}) rotate(${(((p * (wide + r)) / r) * 57.2958).toFixed(2)}) scale(${(r / 71.2).toFixed(4)})`;
  useFrames(ref, (box) => {
    const svg = box.querySelector('svg')!, wheel = box.querySelector('[data-roll]')!, bands = box.querySelectorAll('[data-band]');
    let p = 0, v = 0, seen = 0, pointer: number | null = null;
    const draw = () => { wheel.setAttribute('transform', at(p)); bands.forEach((band) => band.setAttribute('width', Math.max(0, p * wide + (p < 1 ? r * p : 0)).toFixed(2))); };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const frame = svg.getBoundingClientRect();
      const x = ((event.clientX - frame.left) / frame.width) * (width + size * 1.6) - size * 0.3;
      pointer = clamp((x - start) / (wide + r));
    };
    const leave = () => { pointer = null; };
    box.addEventListener('pointermove', move); box.addEventListener('pointerleave', leave);
    draw();
    box.dataset.run = '';
    return {
      frame(_, dt) {
        const place = box.getBoundingClientRect();
        if (!seen && (place.top > window.innerHeight * 0.82 || place.bottom < 0)) return;
        seen += dt;
        if (seen < delay) return;
        const goal = pointer ?? 1;
        for (let k = 0; k < 4; k += 1) { v += ((26 * (goal - p) - 9.6 * v) * dt) / 4; p += (v * dt) / 4; }
        p = clamp(p);
        draw();
      },
      stop() { box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave); },
    };
  });
  return (
    <div ref={ref} className={`vy-highlight ${className}`}>
      <svg viewBox={`${-size * 0.3} ${-size * 0.3} ${width + size * 1.6} ${height + size * 0.5}`} role="img" aria-label={label}>
        <defs><clipPath id={id}><rect data-band="" x={start} y={y} width={wide} height={size} /></clipPath></defs>
        <rect data-band="" x={start} y={y} width={wide} height={size} fill={colour} />
        {words.map((word) => <path key={word.box.join()} d={word.d} fill="currentColor" />)}
        <path d={words[mark].d} fill={ink} clipPath={`url(#${id})`} />
        <g data-roll="" fill="currentColor" transform={at(1)}>{TURNS.map((turn) => <path key={turn} d={voyyoArm} transform={`rotate(${turn})`} />)}</g>
      </svg>
    </div>
  );
}

/** One V, turned about its centre until it is a wheel. The pointer sets how far. */
export function Turning() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const arms = [...box.querySelectorAll<SVGGElement>('[data-arm]')];
    let open = 0, pointer: number | null = null, clock = 0;
    const move = (event: PointerEvent) => { if (event.pointerType === 'touch') return; const area = box.getBoundingClientRect(); pointer = clamp(((event.clientX - area.left) / area.width - 0.2) / 0.6) * 3; };
    const leave = () => { pointer = null; clock = open > 1.5 ? 3.4 : 0; };
    box.addEventListener('pointermove', move); box.addEventListener('pointerleave', leave);
    return {
      frame(_, dt) {
        clock += dt;
        const beat = clock % 8;
        const goal = pointer ?? (beat < 0.8 ? 0 : beat < 3.4 ? ease((beat - 0.8) / 2.6) * 3 : beat < 6.2 ? 3 : (1 - ease((beat - 6.2) / 1.8)) * 3);
        open += (goal - open) * (1 - Math.exp(-dt * 9));
        arms.forEach((arm, index) => { arm.style.transform = `rotate(${(Math.min(index, open) * 90).toFixed(2)}deg)`; });
      },
      stop() { box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave); },
    };
  });
  return (
    <div ref={ref} className="vy-turning">
      <svg viewBox="-100 -100 200 200" role="img" aria-label="The letter V turned four times about its centre, making a wheel.">
        <g className="vy-ghost">{TURNS.map((turn) => <path key={turn} d={voyyoArm} transform={`rotate(${turn})`} />)}</g>
        {TURNS.map((turn) => <g key={turn} data-arm="" style={{ transform: `rotate(${turn}deg)` }}><path d={voyyoArm} /></g>)}
      </svg>
    </div>
  );
}

const TILE = { w: 776, h: 596.1 };
const track = (colour: string) => {
  const shapes = [-1, 0, 1].flatMap((x) => [-1, 0, 1].flatMap((y) => voyyoTrack.map((d) => `<path transform="translate(${x * TILE.w} ${y * TILE.h})" d="${d}"/>`))).join('');
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${TILE.w}" height="${TILE.h}" viewBox="0 0 ${TILE.w} ${TILE.h}" fill="${colour}">${shapes}</svg>`)}")`;
};

/** The pattern drives past. It gathers speed with the pointer. */
export function Track({ ground, colour, size = 0.36, className = '', children }: { ground: string; colour: string; size?: number; className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const road = box.querySelector<HTMLElement>('.vy-road')!;
    let x = 0, speed = 0.03, last: number | null = null;
    const move = (event: PointerEvent) => { if (event.pointerType === 'touch') return; if (last !== null) speed = clamp(speed + ((event.clientX - last) / box.clientWidth) * 1.6, -0.9, 0.9); last = event.clientX; };
    const leave = () => { last = null; };
    box.addEventListener('pointermove', move); box.addEventListener('pointerleave', leave);
    return {
      frame(_, dt) {
        speed += (0.03 - speed) * (1 - Math.exp(-dt * 1.3));
        const tile = box.clientWidth * size;
        x = (((x + speed * box.clientWidth * dt) % tile) + tile) % tile;
        road.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      },
      stop() { box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave); },
    };
  });
  return <div ref={ref} className={`vy-track ${className}`} style={{ background: ground, '--tile': `${size * 100}cqw`, '--high': `${((size * TILE.h) / TILE.w) * 100}cqw` } as CSSProperties}><div className="vy-road" aria-hidden="true" style={{ backgroundImage: track(colour) }} />{children}</div>;
}

/** Wheels set in colour. Passing the pointer over one gives it a push, and it rolls to a stop. */
export function Spinning() {
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const main = mark.current?.closest('main');
    if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stops = [...main.querySelectorAll<HTMLElement>('[data-spin]')].map((area) => {
      const wheel = area.querySelector<SVGGElement>('[data-wheel]')!;
      let angle = 0, speed = 0, last = 0, frame = 0, x: number | null = null;
      const tick = (now: number) => {
        const dt = Math.min(0.034, last ? (now - last) / 1000 : 0.016); last = now;
        speed = clamp(speed, -1100, 1100) * Math.exp(-dt * 1.7);
        if (Math.abs(speed) < 150) speed += (settle(angle) - angle) * dt * 24;
        angle += speed * dt;
        wheel.style.transform = `rotate(${angle.toFixed(2)}deg)`;
        frame = Math.abs(speed) > 0.3 || Math.abs(settle(angle) - angle) > 0.05 ? requestAnimationFrame(tick) : 0;
        if (!frame) last = 0;
      };
      const move = (event: PointerEvent) => {
        if (x !== null) speed += (event.clientX - x) * 2.4;
        x = event.clientX;
        if (!frame && !main.hasAttribute('data-paused')) frame = requestAnimationFrame(tick);
      };
      const leave = () => { x = null; };
      area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave);
      return () => { cancelAnimationFrame(frame); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave); };
    });
    return () => stops.forEach((stop) => stop());
  }, []);
  return <span ref={mark} hidden />;
}
