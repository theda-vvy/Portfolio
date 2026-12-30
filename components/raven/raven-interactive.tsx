'use client';
/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { ravenPath } from '@/lib/raven-marks';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const paused = (node: Element) => node.closest('main')?.hasAttribute('data-paused') ?? false;

/** Runs a frame loop only while the element is on screen and the page is not paused. */
export function useFrames(ref: RefObject<HTMLElement | null>, start: (node: HTMLElement) => { frame: (time: number, dt: number) => void; stop?: () => void }) {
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

/** One raven, drawn as a line. Stir fills and empties it. */
export function Bird({ index = 0 }: { index?: number }) {
  return <svg className="rv-bird" viewBox="0 0 87 82" aria-hidden="true" style={{ '--i': index } as CSSProperties}><path d={ravenPath} pathLength={1} /></svg>;
}

/**
 * Everything on the page that answers the pointer.
 * [data-watch] holds ravens. They are drawn when they come into view. In a flock the pointer fills the ones around it,
 * and a slow wave does so when it is away. A raven by itself is solid, and opens into its outline while the pointer is there.
 * [data-stir] leans towards the pointer through --px and --py (-1 to 1), and sways a little when left alone.
 */
export function Stir() {
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const main = mark.current?.closest('main');
    if (!main || reduceMotion()) return;
    const visible = new Set<Element>();
    const flocks = [...main.querySelectorAll<HTMLElement>('[data-watch]')].map((area) => ({
      area, since: 0,
      birds: [...area.querySelectorAll<SVGElement>('.rv-bird')].map((node) => ({ node, ink: 0, drawn: '' })),
    }));
    const stirred = [...main.querySelectorAll<HTMLElement>('[data-stir]')].map((node, index) => ({ node, index, own: Number(node.dataset.stir || 0.5), x: 0, y: 0, vx: 0, vy: 0, on: 0, drawn: '' }));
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
        one.on += ((near ? 1 : 0) - one.on) * (1 - Math.exp(-dt * 4.5));
        const drawn = `${one.x.toFixed(4)} ${one.y.toFixed(4)} ${one.on.toFixed(4)}`;
        if (drawn === one.drawn) return;
        one.drawn = drawn;
        one.node.style.setProperty('--px', one.x.toFixed(4));
        one.node.style.setProperty('--py', one.y.toFixed(4));
        one.node.style.setProperty('--on', one.on < 0.0005 ? '0' : one.on.toFixed(4));
      });
      flocks.forEach((flock) => {
        if (!visible.has(flock.area)) return;
        const area = flock.area.getBoundingClientRect(), alone = flock.birds.length === 1;
        if (!flock.since) {
          if (Math.min(area.bottom, window.innerHeight) - Math.max(area.top, 0) < Math.min(area.height, window.innerHeight) * 0.35) return;
          flock.since = time;
          flock.area.dataset.drawn = '';
        }
        const near = inside(area), age = time - flock.since;
        const wave = ((age - 2.6) * 0.24) % 1.9 - 0.4;
        flock.birds.forEach((bird) => {
          let goal = 0;
          if (alone) goal = age < 1.9 || near ? 0 : 1;
          else if (age > 2.6) {
            const box = bird.node.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
            goal = near && pointer
              ? Math.exp(-(((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / (box.width * 1.7) ** 2))
              : Math.exp(-(((((x - area.left) / area.width) * 0.75 + ((y - area.top) / area.height) * 0.25 - wave) / 0.13) ** 2));
          }
          bird.ink += (goal - bird.ink) * (1 - Math.exp(-dt * (goal > bird.ink ? 7 : 3)));
          const drawn = bird.ink.toFixed(3);
          if (drawn === bird.drawn) return;
          bird.drawn = drawn;
          bird.node.style.setProperty('--filled', drawn);
        });
      });
    };
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target); });
      if (visible.size && !frame) { last = 0; frame = requestAnimationFrame(tick); }
    });
    [...flocks.map(({ area }) => area), ...stirred.map(({ node }) => node)].forEach((node) => seen.observe(node));
    // Pictures that open once, the first time they are properly in view.
    const opening = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { (entry.target as HTMLElement).dataset.seen = ''; opening.unobserve(entry.target); } });
    }, { threshold: 0.25 });
    main.querySelectorAll('[data-reveal]').forEach((node) => opening.observe(node));
    const move = (event: PointerEvent) => { if (event.pointerType !== 'touch') pointer = { x: event.clientX, y: event.clientY }; };
    const leave = () => { pointer = null; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame); seen.disconnect(); opening.disconnect();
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

/** Records laid one on another. One line travels up the pile: below it the new picture is already in place, and the last one has become a coloured sheet. Nothing fades. */
export function RecordStack({ records }: { records: RavenRecord[] }) {
  const node = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useFrames(node, () => {
    let next = 2.2;
    return { frame(time) { if (time > next) { next = time + 3.4; setStep((value) => value + 1); } } };
  });
  const count = records.length;
  return (
    <div ref={node} className="rv-stack" data-stir="0">
      <div className="rv-stack-pile">
        {records.map((record, index) => {
          const depth = (((step - index) % count) + count) % count;
          return (
            <div key={record.src} className="rv-sheet" data-depth={depth} aria-hidden={depth > 0 || undefined} style={{ background: record.sheet, '--d': Math.min(depth, 2) } as CSSProperties}>
              <img src={record.src} srcSet={record.srcSet} sizes="(max-width: 700px) 72vw, 36vw" width={record.width} height={record.height} alt={record.alt} loading="lazy" decoding="async" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
