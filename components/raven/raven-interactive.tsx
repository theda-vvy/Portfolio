'use client';
/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { ravenParts } from '@/lib/raven-marks';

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

/** The raven, jointed. CSS turns its head and lifts its legs. */
export function Bird({ index = 0 }: { index?: number }) {
  return (
    <svg className="rv-bird" viewBox="0 0 87 82" aria-hidden="true" style={{ '--i': index } as CSSProperties}>
      <path className="rv-bird-back" d={ravenParts.back} /><path className="rv-bird-front" d={ravenParts.front} />
      <path d={ravenParts.body} /><path className="rv-bird-head" d={ravenParts.head} />
    </svg>
  );
}

/**
 * Everything on the page that answers the pointer.
 * [data-watch] holds ravens: they turn towards the pointer, hop when it comes close, and look back once it has gone.
 * [data-stir] leans towards the pointer through --px and --py (-1 to 1), and sways a little when left alone.
 */
export function Stir() {
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const main = mark.current?.closest('main');
    if (!main || reduceMotion()) return;
    const visible = new Set<Element>();
    const birds = [...main.querySelectorAll<HTMLElement>('[data-watch]')].map((area) => ({ area, birds: [...area.querySelectorAll<SVGElement>('.rv-bird')], busy: 0, next: 0 }));
    const stirred = [...main.querySelectorAll<HTMLElement>('[data-stir]')].map((node, index) => ({ node, index, own: Number(node.dataset.stir || 0.5), x: 0, y: 0, vx: 0, vy: 0 }));
    let pointer: { x: number; y: number } | null = null, moved = false, frame = 0, last = 0, time = 0;
    const hop = (bird: SVGElement) => { bird.dataset.hop = ''; };
    const landed = (event: AnimationEvent) => { if (event.animationName === 'rv-hop') delete (event.target as SVGElement).dataset.hop; };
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
      birds.forEach((group) => {
        if (!visible.has(group.area)) return;
        const near = inside(group.area.getBoundingClientRect());
        if (near && pointer) {
          group.busy = time + 0.7;
          if (!moved) return;
          group.birds.forEach((bird) => {
            const box = bird.getBoundingClientRect(), dx = pointer!.x - (box.left + box.width / 2), dy = pointer!.y - (box.top + box.height / 2);
            bird.toggleAttribute('data-ahead', dx > box.width * 0.18);
            if (Math.abs(dx) < box.width * 0.5 && Math.abs(dy) < box.height * 0.5 && !bird.hasAttribute('data-near')) { hop(bird); bird.setAttribute('data-near', ''); }
            else if (Math.abs(dx) > box.width * 0.6 || Math.abs(dy) > box.height * 0.6) bird.removeAttribute('data-near');
          });
        } else if (group.busy && time > group.busy) {
          group.busy = 0; group.next = time + 1.6;
          group.birds.forEach((bird) => { bird.removeAttribute('data-ahead'); bird.removeAttribute('data-near'); });
        } else if (!group.busy && time > group.next) {
          // Left alone, a few of them glance ahead or shift their feet, and look back again.
          group.next = time + 0.75;
          const some = Math.max(1, Math.round(group.birds.length / 9));
          group.birds.forEach((bird) => { if (bird.hasAttribute('data-ahead') && Math.random() < 0.55) bird.removeAttribute('data-ahead'); });
          for (let k = 0; k < some; k += 1) {
            const bird = group.birds[Math.floor(Math.random() * group.birds.length)];
            if (Math.random() < 0.7) bird.setAttribute('data-ahead', ''); else hop(bird);
          }
        }
      });
      moved = false;
    };
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target); });
      if (visible.size && !frame) { last = 0; frame = requestAnimationFrame(tick); }
    });
    [...birds.map(({ area }) => area), ...stirred.map(({ node }) => node)].forEach((node) => seen.observe(node));
    const move = (event: PointerEvent) => { if (event.pointerType !== 'touch') { pointer = { x: event.clientX, y: event.clientY }; moved = true; } };
    const scroll = () => { moved = true; };
    const leave = () => { pointer = null; };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    main.addEventListener('animationend', landed);
    return () => {
      cancelAnimationFrame(frame); seen.disconnect();
      window.removeEventListener('pointermove', move); window.removeEventListener('scroll', scroll);
      document.documentElement.removeEventListener('pointerleave', leave); main.removeEventListener('animationend', landed);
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
