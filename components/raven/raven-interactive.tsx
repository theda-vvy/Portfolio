'use client';
/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { ravenPath } from '@/lib/raven-marks';
import { ravenPose } from '@/lib/raven-pose';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const paused = (node: Element) => node.closest('main')?.hasAttribute('data-paused') ?? false;

/** Runs a frame loop only while the element is on screen and the page is not paused. */
function useFrames(ref: RefObject<HTMLElement | null>, start: (node: HTMLElement) => { frame: (time: number, dt: number) => void; stop?: () => void }) {
  const make = useRef(start);
  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion()) return;
    const run = make.current(node);
    let frame = 0, last = 0, time = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      if (paused(node)) return;
      time += dt;
      run.frame(time, dt);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame); last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(node);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); run.stop?.(); };
  }, [ref]);
}

/** Stops and starts everything that moves by itself. */
export function PauseMotion() {
  const [off, setOff] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const toggle = () => {
    const main = button.current?.closest('main');
    if (!main) return;
    main.toggleAttribute('data-paused', !off);
    main.querySelectorAll('video').forEach((video) => { if (off) void video.play().catch(() => {}); else video.pause(); });
    setOff(!off);
  };
  return <button ref={button} type="button" className="rv-pause" onClick={toggle}>{off ? 'Play motion' : 'Pause motion'}</button>;
}

/** One raven. Stir bends its outline to turn the head. */
export function Bird() {
  return <svg className="rv-bird" viewBox="0 0 87 82" aria-hidden="true"><path d={ravenPath} /></svg>;
}

/**
 * Everything on the page that answers the pointer.
 * [data-watch] holds ravens: their heads follow the pointer, and they look back once it has gone.
 * [data-stir] leans towards the pointer through --px and --py (-1 to 1), and sways a little when left alone.
 */
export function Stir() {
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const main = mark.current?.closest('main');
    if (!main || reduceMotion()) return;
    const visible = new Set<Element>();
    const flocks = [...main.querySelectorAll<HTMLElement>('[data-watch]')].map((area) => ({
      area, next: 0,
      birds: [...area.querySelectorAll<SVGElement>('.rv-bird')].map((node, index) => ({
        node, path: node.querySelector('path')!, pace: 4.6 + ((index * 7) % 5) * 0.7, turn: 0, vt: 0, nod: 0, vn: 0, lean: 0, vl: 0, until: 0, drawn: '',
      })),
    }));
    const stirred = [...main.querySelectorAll<HTMLElement>('[data-stir]')].map((node, index) => ({ node, index, own: Number(node.dataset.stir || 0.5), x: 0, y: 0, vx: 0, vy: 0 }));
    let pointer: { x: number; y: number } | null = null, frame = 0, last = 0, time = 0;
    const inside = (box: DOMRect) => pointer && pointer.x > box.left && pointer.x < box.right && pointer.y > box.top && pointer.y < box.bottom;
    const tick = (now: number) => {
      frame = visible.size ? requestAnimationFrame(tick) : 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      if (main.hasAttribute('data-paused')) return;
      time += dt;
      const steps = Math.ceil(dt / 0.012), part = dt / steps;
      stirred.forEach((one) => {
        if (!visible.has(one.node)) return;
        const box = one.node.getBoundingClientRect(), near = inside(box);
        const tx = near && pointer ? ((pointer.x - box.left) / box.width) * 2 - 1 : Math.sin(time * 0.7 + one.index * 1.7) * one.own;
        const ty = near && pointer ? ((pointer.y - box.top) / box.height) * 2 - 1 : Math.cos(time * 0.55 + one.index * 2.3) * one.own;
        for (let k = 0; k < steps; k += 1) {
          one.vx += (42 * (tx - one.x) - 8.5 * one.vx) * part; one.x += one.vx * part;
          one.vy += (42 * (ty - one.y) - 8.5 * one.vy) * part; one.y += one.vy * part;
        }
        one.node.style.setProperty('--px', one.x.toFixed(4));
        one.node.style.setProperty('--py', one.y.toFixed(4));
      });
      flocks.forEach((flock) => {
        if (!visible.has(flock.area)) return;
        const near = inside(flock.area.getBoundingClientRect()), alone = flock.birds.length === 1;
        if (!near && time > flock.next) {
          // Left alone, one or two of them glance ahead for a moment.
          flock.next = time + (alone ? 4 + Math.random() * 3 : 0.7);
          flock.birds[Math.floor(Math.random() * flock.birds.length)].until = time + 1.3 + Math.random();
        }
        flock.birds.forEach((bird, index) => {
          let turn = time < bird.until ? 1 : 0, nod = 0, lean = 0;
          if (near && pointer) {
            const box = bird.node.getBoundingClientRect(), dx = (pointer.x - box.left) / box.width - 0.68, dy = (pointer.y - box.top) / box.height - 0.22;
            const part = Math.max(0, Math.min(1, (dx + 0.2) / 0.75));
            turn = part * part * (3 - 2 * part);
            nod = Math.max(-8, Math.min(8, (dy / (Math.abs(dx) + 0.9)) * 8));
            lean = Math.max(-1.8, Math.min(1.8, dx * 0.8));
            bird.until = 0;
          }
          for (let k = 0; k < steps; k += 1) {
            bird.vt += (bird.pace ** 2 * (turn - bird.turn) - 2 * bird.pace * bird.vt) * part; bird.turn += bird.vt * part;
            bird.vn += (30 * (nod - bird.nod) - 11 * bird.vn) * part; bird.nod += bird.vn * part;
            bird.vl += (16 * (lean - bird.lean) - 8 * bird.vl) * part; bird.lean += bird.vl * part;
          }
          const state = `${bird.turn.toFixed(3)} ${bird.nod.toFixed(1)} ${bird.lean.toFixed(2)}`;
          if (!alone && state === bird.drawn) return;
          bird.drawn = state;
          bird.path.setAttribute('d', ravenPose({ turn: bird.turn, nod: bird.nod, lean: bird.lean, breath: alone ? 0.5 - 0.5 * Math.cos(time * 1.5 + index) : 0 }));
        });
      });
    };
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target); });
      if (visible.size && !frame) { last = 0; frame = requestAnimationFrame(tick); }
    });
    [...flocks.map(({ area }) => area), ...stirred.map(({ node }) => node)].forEach((node) => seen.observe(node));
    const move = (event: PointerEvent) => { if (event.pointerType !== 'touch') pointer = { x: event.clientX, y: event.clientY }; };
    const leave = () => { pointer = null; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame); seen.disconnect();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);
  return <span ref={mark} hidden />;
}

const BOXES = 14;

/** Fourteen archive boxes whose spines draw the raven. The pointer lifts the ones it passes, and left alone a wave runs along the shelf. */
export function Shelf() {
  const node = useRef<HTMLDivElement>(null);
  useFrames(node, (shelf) => {
    const boxes = [...shelf.querySelectorAll<HTMLElement>('.rv-spine')], row = boxes[0].parentElement!;
    const all = boxes.map(() => ({ up: 0, v: 0 }));
    let at: number | null = null, calm = 0;
    const move = (event: PointerEvent) => { const box = row.getBoundingClientRect(); at = ((event.clientX - box.left) / box.width) * BOXES - 0.5; };
    const leave = () => { at = null; calm = 0; };
    shelf.addEventListener('pointermove', move);
    shelf.addEventListener('pointerleave', leave);
    return {
      frame(_, dt) {
        calm += dt;
        const wave = ((calm * 3.4) % (BOXES + 12)) - 3;
        all.forEach((one, index) => {
          const target = at === null ? 0.42 * Math.exp(-(((index - wave) / 1.1) ** 2)) : Math.exp(-(((index - at) / 0.95) ** 2));
          for (let k = 0; k < 4; k += 1) { one.v += ((120 * (target - one.up) - 13 * one.v) * dt) / 4; one.up += (one.v * dt) / 4; }
          boxes[index].style.transform = `translateY(${(-15 * one.up).toFixed(3)}%)`;
        });
      },
      stop() { shelf.removeEventListener('pointermove', move); shelf.removeEventListener('pointerleave', leave); },
    };
  });
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Fourteen slices form one labelled picture.
    <div ref={node} className="rv-shelf" role="img" aria-label="Fourteen oxblood archive boxes on a shelf. Together their spines form one large pink raven.">
      <div className="rv-shelf-row">{Array.from({ length: BOXES }, (_, index) => <span key={index} className="rv-spine" style={{ backgroundPosition: `${(index / (BOXES - 1)) * 100}% 0` }} />)}</div>
    </div>
  );
}

export type RavenRecord = { src: string; srcSet?: string; width: number; height: number; alt: string; sheet: string };

/** Records laid one on another. Each new picture covers the last, which turns into the coloured sheet behind it. */
export function RecordStack({ records }: { records: RavenRecord[] }) {
  const node = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useFrames(node, () => {
    let next = 2.6;
    return { frame(time) { if (time > next) { next = time + 2.6; setStep((value) => value + 1); } } };
  });
  const count = records.length;
  return (
    <div ref={node} className="rv-stack" data-stir="0.5">
      <div className="rv-stack-pile" data-moved={step > 0 || undefined}>
        {records.map((record, index) => {
          const depth = (((step - index) % count) + count) % count;
          return (
            <div key={record.src} className="rv-sheet" data-depth={depth} aria-hidden={depth > 0 || undefined} style={{ background: record.sheet, '--d': depth } as CSSProperties}>
              <img src={record.src} srcSet={record.srcSet} sizes="(max-width: 700px) 72vw, 34vw" width={record.width} height={record.height} alt={record.alt} loading="lazy" decoding="async" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
