'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { Original } from '@/components/show/original';
import { road } from '@/lib/originals/voyyo';
import { voyyoArm, voyyoWord } from '@/lib/voyyo-marks';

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

/** A block of colour behind some words: left, right, then the top and bottom edge at each end. */
type Block = { words: number[]; x: [number, number]; top: [number, number]; bottom: [number, number] };

/** The part of a block between two points along it, following its own slope. */
const cut = ({ x, top, bottom }: Block, from: number, to: number) => {
  if (to - from < 0.001) return '';
  const at = (pair: [number, number], p: number) => (pair[0] + (pair[1] - pair[0]) * p).toFixed(2);
  return `M${at(x, from)} ${at(top, from)}L${at(x, to)} ${at(top, to)}L${at(x, to)} ${at(bottom, to)}L${at(x, from)} ${at(bottom, from)}Z`;
};
/** Quick off the mark, soft to stop. */
const swipe = (t: number) => { const s = t * t * (3 - 2 * t); return s + (1 - (1 - t) ** 3 - s) * t; };

/** A line of type with one block of colour, swiped on like a marker. It goes to whichever words the pointer is on, then back to its own. */
export function Highlight({ words, block, label, colour, ink, className = '', delay = 0.35 }: { words: Word[]; block: Block; label: string; colour: string; ink: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = `vy-${label.replace(/\W/g, '')}`;
  const own = words[block.words[0]].line, gap = words.at(-1)!.line ? (words.at(-1)!.box[1] - words[0].box[1]) / words.at(-1)!.line : 0;
  const left = Math.min(...block.words.map((index) => words[index].box[0])) - block.x[0];
  const blocks = words.map((word, index): Block => {
    if (block.words.includes(index)) return block;
    const up = (own - word.line) * gap;
    return { words: [index], x: [word.box[0] - left, word.box[2] + left], top: [block.top[0] - up, block.top[1] - up], bottom: [block.bottom[0] - up, block.bottom[1] - up] };
  }).filter((one, index, all) => all.indexOf(one) === index);
  const width = Math.max(...words.map((word) => word.box[2])), height = Math.max(...words.map((word) => word.box[3]));
  useFrames(ref, (box) => {
    const svg = box.querySelector('svg')!, parts = blocks.map((_, index) => [...box.querySelectorAll(`[data-block="${index}"]`)]);
    const home = blocks.indexOf(block), state = blocks.map(() => ({ head: 0, tail: 0 }));
    let seen = 0, away = 0, on: number | null = null;
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      const found = blocks.findIndex((one) => x >= one.x[0] && x <= one.x[1] && y >= one.top[0] && y <= one.bottom[0]);
      on = found < 0 ? null : found;
    };
    const leave = () => { on = null; };
    box.addEventListener('pointermove', move); box.addEventListener('pointerleave', leave);
    parts.flat().forEach((part) => part.setAttribute('d', ''));
    box.dataset.run = '';
    let goal = home;
    return {
      frame(_, dt) {
        const place = box.getBoundingClientRect();
        if (!seen && (place.top > window.innerHeight * 0.86 || place.bottom < 0)) return;
        seen += dt;
        if (seen < delay) return;
        away = on === null ? away + dt : 0;
        if (on !== null) goal = on; else if (away > 0.45) goal = home;
        state.forEach((one, index) => {
          const before = one.head + one.tail * 2, step = dt / 0.5;
          if (index === goal) { if (one.tail) one.tail = Math.max(0, one.tail - step); one.head = Math.min(1, one.head + step); }
          else if (one.head) { one.tail = Math.min(1, one.tail + step); one.head = Math.min(1, one.head + step); if (one.tail === 1) { one.tail = 0; one.head = 0; } }
          if (before === one.head + one.tail * 2) return;
          const d = cut(blocks[index], swipe(one.tail), swipe(one.head));
          parts[index].forEach((part) => part.setAttribute('d', d));
        });
      },
      stop() { box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave); },
    };
  });
  const rest = (one: Block) => (one === block ? cut(one, 0, 1) : '');
  return (
    <div ref={ref} className={`vy-highlight ${className}`}>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
        <defs>{blocks.map((one, index) => <clipPath key={one.words[0]} id={`${id}-${index}`}><path data-block={index} d={rest(one)} /></clipPath>)}</defs>
        {blocks.map((one, index) => <path key={one.words[0]} data-block={index} d={rest(one)} fill={colour} />)}
        {words.map((word) => <path key={word.box.join()} d={word.d} fill="currentColor" />)}
        {blocks.map((one, index) => <g key={one.words[0]} clipPath={`url(#${id}-${index})`} fill={ink}>{one.words.map((word) => <path key={word} d={words[word].d} />)}</g>)}
      </svg>
    </div>
  );
}

/** The wheel turns a quarter at a time, and at every stop another V has grown out of the hub. Once it is whole it runs free, and the pointer can spin it. */
export function Turning() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const hub = box.querySelector<SVGGElement>('[data-hub]')!, arms = [...box.querySelectorAll<SVGGElement>('[data-arm]')];
    let clock = 0, extra = 0, speed = 0, last: { x: number; y: number } | null = null;
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const area = box.getBoundingClientRect(), x = event.clientX - area.left - area.width / 2, y = event.clientY - area.top - area.height / 2;
      if (last) { const reach = Math.max(x * x + y * y, (area.width * 0.12) ** 2); speed = clamp(speed + ((x * (y - last.y) - y * (x - last.x)) / reach) * 57.3 * 5, -900, 900); }
      last = { x, y };
    };
    const leave = () => { last = null; };
    box.addEventListener('pointermove', move); box.addEventListener('pointerleave', leave);
    return {
      frame(_, dt) {
        clock += dt;
        const beat = clock % 11.4;
        // Three quarter turns, each with a pause; then two free turns; then the arms go back in.
        let turn = 0, grown = 1;
        for (let k = 0; k < 3; k += 1) { const p = clamp((beat - 0.7 - k * 1.05) / 0.85); turn += ease(p) * 90; grown += ease(clamp(p * 1.15)); }
        const run = clamp((beat - 4.1) / 3.4); turn += swipe(run) * 720;
        const back = clamp((beat - 9.4) / 1.6); turn += ease(back) * 90; grown -= ease(back) * 3;
        speed *= Math.exp(-dt * 1.5);
        if (Math.abs(speed) < 140) speed += ((settle(extra) - extra) * 26 - speed * 5) * dt;
        extra += speed * dt;
        hub.style.transform = `rotate(${(turn + extra).toFixed(2)}deg)`;
        arms.forEach((arm, index) => { const size = clamp(grown - index); arm.style.transform = `rotate(${90 - index * 90}deg) scale(${size.toFixed(4)})`; });
      },
      stop() { box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave); },
    };
  });
  return (
    <div ref={ref} className="vy-turning">
      <svg viewBox="-100 -100 200 200" role="img" aria-label="The letter V turned four times about its centre, making a wheel.">
        <g data-hub="">
          <g className="vy-ghost">{TURNS.map((turn) => <path key={turn} d={voyyoArm} transform={`rotate(${turn})`} />)}</g>
          {TURNS.map((turn) => <g key={turn} data-arm="" style={{ transform: `rotate(${90 - turn}deg)` }}><path d={voyyoArm} /></g>)}
        </g>
      </svg>
    </div>
  );
}

/** The pattern file drives past. It gathers speed with the pointer. */
export function Track({ ground, colour, lit, span, small, className = '', children }: { ground: string; colour: string; lit: string; span: number; small?: number; className?: string; children?: ReactNode }) {
  return <div className={`vy-track ${className}`}><Original art={road} label="The road pattern: the arms of the wheel, one after another in two rows." span={span} small={small} from={[60, 0.5]} ground={ground} ink={colour} lit={lit} light="glow" drift={[22, 0]} push={900} />{children}</div>;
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
