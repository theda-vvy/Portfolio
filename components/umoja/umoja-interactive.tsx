/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { umojaLockup, umojaShapes } from '@/lib/umoja-marks';
import { umojaSource } from '@/lib/umoja-source';

/*
 * The things Umoja is made of carry the page: the open hand, the five shapes in their three materials, and the
 * words after “Be”. They move on their own, slowly, and stop when they are off screen or clicked. Everything has
 * a still version under reduced motion.
 */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Adds `is-in` once the element is on screen, so CSS can play its entrance once. */
export function Reveal({ children, className = '', as = 'div', threshold = 0.2, style }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'p' | 'figure' | 'header'; threshold?: number; style?: CSSProperties }) {
  const node = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion()) { element.classList.add('is-in'); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.classList.add('is-in'); observer.disconnect(); }
    }, { threshold, rootMargin: '0px 0px -6% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  const Tag = as;
  return <Tag ref={node as never} className={className} style={style}>{children}</Tag>;
}

/** Follows the pointer inside `element` with a little easing, writing --lx/--ly in px. Returns a cleanup. */
function follow(element: HTMLElement) {
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let frame = 0;
  let started = false;
  const tick = () => {
    current.x += (target.x - current.x) * 0.22;
    current.y += (target.y - current.y) * 0.22;
    element.style.setProperty('--lx', `${current.x.toFixed(1)}px`);
    element.style.setProperty('--ly', `${current.y.toFixed(1)}px`);
    frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.3 ? requestAnimationFrame(tick) : 0;
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const box = element.getBoundingClientRect();
    target.x = event.clientX - box.left;
    target.y = event.clientY - box.top;
    if (!started) { current.x = target.x; current.y = target.y; started = true; }
    element.dataset.hover = '';
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const leave = () => { delete element.dataset.hover; started = false; };
  element.addEventListener('pointermove', move);
  element.addEventListener('pointerleave', leave);
  return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame); };
}

/** The lockup: one hand, the second turns over from it, then the name. */
export function UmojaLockup() {
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing needs role="img" for its label.
    <svg className="um-lockup" viewBox={umojaLockup.viewBox} role="img" aria-label="Umoja">
      <path className="um-lockup-left" d={umojaLockup.left} />
      <path className="um-lockup-right" d={umojaLockup.right} />
      {umojaLockup.letters.map((d, index) => <path key={index} className="um-lockup-letter" d={d} style={{ '--i': index } as CSSProperties} />)}
    </svg>
  );
}

/** Two takes of one composition. A round lens follows the cursor and shows the second one through it. */
export function UmojaLens({ base, alt }: { base: { name: string; alt: string }; alt: { name: string } }) {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element || !finePointer() || reduceMotion()) return;
    return follow(element);
  }, []);
  const a = umojaSource(base.name);
  const b = umojaSource(alt.name);
  return (
    <div ref={node} className="um-lens">
      <img src={a.src} srcSet={a.srcSet} sizes="(max-width: 900px) 100vw, 45vw" width={a.width} height={a.height} alt={base.alt} fetchPriority="high" decoding="async" />
      <img className="um-lens-alt" src={b.src} srcSet={b.srcSet} sizes="(max-width: 900px) 100vw, 45vw" width={b.width} height={b.height} alt="" aria-hidden="true" decoding="async" />
    </div>
  );
}

/** True while the element is on screen and motion is welcome, for things that move on their own. */
function usePlaying<T extends HTMLElement>(threshold = 0.2) {
  const node = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = node.current;
    if (!element || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  return { node, playing: seen && !paused, paused, setPaused };
}

const materials = ['ceramic', 'textile', 'glass'] as const;
type Material = (typeof materials)[number];

/**
 * One shape as an object. `step` moves it on through ceramic, textile and glass, starting from the material it is
 * given. All three pictures share the box, so the change reads as one object turning into another.
 */
function Shape({ name, step, start = 0, sizes = '40vw', eager = false }: { name: string; step: number; start?: number; sizes?: string; eager?: boolean }) {
  return (
    <span className="um-shape">
      {materials.map((material: Material, index) => {
        const image = umojaSource(`3d/${name}-${material}`);
        return <img key={material} src={image.src} srcSet={image.srcSet} sizes={sizes} width={image.width} height={image.height} alt="" data-on={(step + start) % 3 === index || undefined} loading={eager ? undefined : 'lazy'} decoding="async" draggable={false} />;
      })}
    </span>
  );
}

const heroShapes = [
  { name: 'guide', start: 1, depth: 14 },
  { name: 'hold', start: 0, depth: 34 },
  { name: 'shelter', start: 2, depth: 22 },
  { name: 'gather', start: 1, depth: 46 },
  { name: 'connect', start: 0, depth: 28 },
];

/** The five shapes, loose in the opening. They float, lean away from the cursor, and change material one at a time. */
export function UmojaHeroShapes() {
  const { node, playing } = usePlaying<HTMLDivElement>(0.1);
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setBeat((value) => value + 1), 1500);
    return () => clearInterval(timer);
  }, [playing]);
  useEffect(() => {
    const element = node.current;
    const hero = element?.closest('section');
    if (!element || !hero || !finePointer() || reduceMotion()) return;
    const move = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      element.style.setProperty('--px', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
      element.style.setProperty('--py', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    };
    hero.addEventListener('pointermove', move);
    return () => hero.removeEventListener('pointermove', move);
  }, [node]);
  return (
    <div ref={node} className="um-float" data-playing={playing || undefined} aria-hidden="true">
      {heroShapes.map((shape, index) => (
        <span key={shape.name} className={`um-float-${shape.name}`} style={{ '--depth': shape.depth, '--i': index } as CSSProperties}>
          <span className="um-float-bob"><Shape name={shape.name} start={shape.start} step={Math.floor((beat + 4 - index) / 5)} sizes="(max-width: 900px) 50vw, 32vw" eager /></span>
        </span>
      ))}
    </div>
  );
}

/** The clip paths of the five shapes, sized to whatever box they are used on. */
export function UmojaClips() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        {umojaShapes.map((shape) => {
          const [, , width, height] = shape.viewBox.split(' ').map(Number);
          return <clipPath key={shape.name} id={`um-clip-${shape.name.toLowerCase()}`} clipPathUnits="objectBoundingBox"><path d={shape.d} transform={`scale(${1 / width} ${1 / height})`} /></clipPath>;
        })}
      </defs>
    </svg>
  );
}

/** A photograph held inside one of the shapes. */
export function UmojaFramed({ shape, name, alt, turn = false, sizes = '50vw' }: { shape: string; name: string; alt: string; turn?: boolean; sizes?: string }) {
  const image = umojaSource(name);
  const [, , width, height] = (umojaShapes.find((item) => item.name.toLowerCase() === shape)?.viewBox ?? '0 0 1 1').split(' ').map(Number);
  return (
    <div className="um-framed" data-turn={turn || undefined} style={{ aspectRatio: `${width} / ${height}`, clipPath: `url(#um-clip-${shape})` }}>
      <img src={image.src} srcSet={image.srcSet} sizes={sizes} width={image.width} height={image.height} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

/** The mark made in front of you: one hand opens, turns over to meet itself, and the space between them warms. */
export function UmojaMarkFilm() {
  const { node, playing, paused, setPaused } = usePlaying<HTMLDivElement>(0.3);
  return (
    <div ref={node} className="um-film" data-playing={playing || undefined}>
      {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing needs role="img" for its label. */}
      <svg viewBox="-4 -4 99 58" role="img" aria-label="The Umoja mark: one open hand, turned over to meet itself, with a heart in the space between.">
        <circle className="um-film-heart" cx="44" cy="40" r="7" />
        <path className="um-film-left" d={umojaLockup.left} />
        <path className="um-film-right" d={umojaLockup.right} />
      </svg>
      <button type="button" className="um-cover-button" aria-label={paused ? 'Play the mark animation' : 'Pause the mark animation'} onClick={() => setPaused(!paused)} />
    </div>
  );
}

/** “Be” stays; the second word and the ground change with whoever is listening. It runs by itself until a word is picked. */
export function UmojaVoice({ states, children }: { states: { word: string; who: string; ground: string; ink: string; accent: string }[]; children: ReactNode }) {
  const { node, playing, setPaused } = usePlaying<HTMLElement>(0.35);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep((value) => (value + 1) % states.length), 2400);
    return () => clearInterval(timer);
  }, [playing, states.length]);
  const now = states[step];
  return (
    <section ref={node} className="um-voice" aria-labelledby="um-voice" style={{ '--ground': now.ground, '--ink': now.ink, '--accent': now.accent } as CSSProperties}>
      {children}
      <p className="um-voice-line" aria-hidden="true">
        <span>Be</span>
        <span className="um-voice-slot">
          {states.map((state, index) => <span key={state.word} data-on={index === step || undefined} data-before={index < step || undefined}>{state.word}.</span>)}
        </span>
      </p>
      <ul className="um-voice-list">
        {states.map((state, index) => (
          <li key={state.word}>
            <button type="button" aria-pressed={index === step} onClick={() => { setPaused(true); setStep(index); }}>
              <span className="sr-only">Be {state.word}, for </span>{state.who}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The five shapes at full size. One at a time they change from ceramic to textile to glass; a click moves one on. */
export function UmojaShapes() {
  const { node, playing } = usePlaying<HTMLUListElement>(0.05);
  const [steps, setSteps] = useState<number[]>(umojaShapes.map((_, index) => index));
  const next = (index: number) => setSteps((list) => list.map((value, i) => (i === index ? value + 1 : value)));
  useEffect(() => {
    if (!playing) return;
    let turn = 0;
    const order = [0, 3, 1, 4, 2];
    const timer = setInterval(() => { next(order[turn % 5]); turn += 1; }, 1100);
    return () => clearInterval(timer);
  }, [playing]);
  const drift = [70, -60, 40, 90, -40];
  return (
    <ul ref={node} className="um-shapes">
      {umojaShapes.map((shape, index) => (
        <li key={shape.name} className={`um-shapes-${shape.name.toLowerCase()}`} data-drift={drift[index]}>
          <button type="button" aria-label={`${shape.name}, shown in ${materials[steps[index] % 3]}. Show the next material.`} onClick={() => next(index)}>
            <Shape name={shape.name.toLowerCase()} step={steps[index]} sizes="(max-width: 900px) 60vw, 42vw" />
          </button>
        </li>
      ))}
    </ul>
  );
}
