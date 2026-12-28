/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { evoqueMarks } from '@/lib/evoque-marks';
import { evoqueSource } from '@/lib/evoque-source';

/*
 * EVOQUE moves the way its guide asks: on a soft arc, eased in, never snapped, and quickly (300–500 ms for
 * entrances, under 250 ms for hovers). Each cursor moment shows one rule of the system: the wing moves while
 * the squircle holds, colour comes in pairs, the comma is a pause, the pattern stays quiet until you look.
 */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Adds `is-in` once on screen. Children marked .ev-arc then enter on a short arc, in order. */
export function Arc({ children, className = '', as = 'div', id, style }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'header' | 'figure'; id?: string; style?: CSSProperties }) {
  const node = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion()) { element.classList.add('is-in'); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.classList.add('is-in'); observer.disconnect(); }
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const Tag = as;
  return <Tag ref={node as never} id={id} style={style} className={`ev-arc-group ${className}`}>{children}</Tag>;
}

/** The symbol, drawn from the supplied vectors. */
function Mark({ className = '', held = true }: { className?: string; held?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 92.4 92.4" aria-hidden="true">
      {held && <path className="ev-sq" d={evoqueMarks.squircle} />}
      <g className="ev-wing"><path d={evoqueMarks.wingUpper} /><path d={evoqueMarks.wingBase} /></g>
    </svg>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 264 65" aria-hidden="true">{evoqueMarks.wordmark.map((d, i) => <path key={i} d={d} />)}</svg>;
}

/** Lockup 01: the framed symbol and the wordmark. The squircle settles first, then the wing lands in it. */
export function Lockup() {
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Inline vectors grouped as one labelled image.
    <span className="ev-lockup" role="img" aria-label="evoque">
      <svg className="ev-lockup-symbol" viewBox="0 0 92.4 92.4" aria-hidden="true">
        <path className="ev-lockup-sq" d={evoqueMarks.squircle} />
        <g className="ev-lockup-wing"><path d={evoqueMarks.wingUpper} /><path d={evoqueMarks.wingBase} /></g>
      </svg>
      <Wordmark className="ev-lockup-word" />
    </span>
  );
}

/**
 * Hero: “The wing moves. The squircle holds.” The wing leans toward the pointer, a few degrees at most,
 * while its container stays exactly where it is.
 */
export function WingStage() {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element || !finePointer() || reduceMotion()) return;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      element.style.setProperty('--wx', current.x.toFixed(3));
      element.style.setProperty('--wy', current.y.toFixed(3));
      frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => { target.x = 0; target.y = 0; if (!frame) frame = requestAnimationFrame(tick); };
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div ref={node} className="ev-stage">
      <Mark className="ev-stage-symbol" />
      <p className="ev-stage-caption"><span>The wing moves.</span><span>The squircle holds.</span></p>
    </div>
  );
}

/**
 * The mark, taken apart on one axis. Moving across the stage (or using the slider) takes the wing from a
 * gesture on its own to a feeling with somewhere to land: the squircle draws itself around it.
 */
export function HoldScrub() {
  const [value, setValue] = useState(100);
  const stage = useRef<HTMLDivElement>(null);
  const t = value / 100;
  const scrub = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !stage.current) return;
    const box = stage.current.getBoundingClientRect();
    setValue(Math.round(Math.max(0, Math.min(1, (event.clientX - box.left - box.width * 0.15) / (box.width * 0.7))) * 100));
  };
  const words = [
    { at: 0, title: 'Wing', notes: ['Feeling', 'Expression', 'Movement'] },
    { at: 1, title: 'Squircle', notes: ['Focus', 'Stability', 'Intention'] },
  ];
  return (
    <div className="ev-hold" style={{ '--t': t } as CSSProperties}>
      <div ref={stage} className="ev-hold-stage" onPointerMove={scrub}>
        <svg className="ev-hold-symbol" viewBox="-6 -6 104.4 104.4" aria-hidden="true">
          <path className="ev-hold-sq-fill" d={evoqueMarks.squircle} />
          <path className="ev-hold-sq-line" d={evoqueMarks.squircle} pathLength={1} />
          <g className="ev-hold-wing"><path d={evoqueMarks.wingUpper} /><path d={evoqueMarks.wingBase} /></g>
          <g className="ev-hold-wing ev-hold-knock"><path d={evoqueMarks.wingUpper} /><path d={evoqueMarks.wingBase} /></g>
        </svg>
        <label className="ev-hold-range">
          <span className="sr-only">Hold the wing in its squircle</span>
          <input type="range" min={0} max={100} value={value} onChange={(event) => setValue(Number(event.target.value))} aria-valuetext={value < 50 ? 'The wing on its own' : 'The wing held in its squircle'} />
        </label>
        <div className="ev-hold-ends meta" aria-hidden="true"><span>Gesture alone</span><span>Feeling, with direction</span></div>
      </div>
      <div className="ev-hold-text">
        {words.map((word) => (
          <div key={word.title} className="ev-hold-word" data-on={(word.at === 0 ? t < 0.55 : t > 0.45) || undefined}>
            <p className="ev-hold-title">{word.title}</p>
            <ul className="meta">{word.notes.map((note) => <li key={note}>{note}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The four signature pairs. Pointing at one opens it: the light companion rises and the mark takes its colour. */
export function ColourPairs({ pairs }: { pairs: { name: string; deep: string; light: string; meaning: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="ev-pairs" onPointerLeave={() => setOpen(0)}>
      {pairs.map((pair, index) => (
        <li key={pair.name} data-open={open === index || undefined} style={{ '--deep': pair.deep, '--light': pair.light } as CSSProperties}>
          <button type="button" aria-pressed={open === index} onPointerEnter={() => setOpen(index)} onFocus={() => setOpen(index)} onClick={() => setOpen(index)}>
            <span className="ev-pair-deep">
              <Mark className="ev-pair-mark" />
              <span className="ev-pair-name">{pair.name}</span>
              <span className="ev-pair-meaning">{pair.meaning}</span>
              <span className="ev-pair-hex meta">{pair.deep}</span>
            </span>
            <span className="ev-pair-light"><span className="meta">{pair.light}</span></span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** The comma in the tagline is deliberate. Pointing at the line opens the pause between feeling and purpose. */
export function Tagline() {
  return (
    <p className="ev-tagline">
      <button type="button" className="ev-tagline-line">Emotion<span className="ev-comma">,<span className="ev-comma-note meta">The pause between feeling and purpose</span></span> made effective.</button>
    </p>
  );
}

/**
 * The squircle motif as a background pattern. The guide keeps it at 5–15% opacity; the pointer shows the
 * full line in a soft circle around it.
 */
export function PatternField() {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element || !finePointer() || reduceMotion()) return;
    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      element.style.setProperty('--px', `${event.clientX - box.left}px`);
      element.style.setProperty('--py', `${event.clientY - box.top}px`);
      element.dataset.hover = '';
    };
    const leave = () => { delete element.dataset.hover; };
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); };
  }, []);
  // Overlapping squircles, placed by hand the way the posters cluster them: a few large frames with smaller ones
  // locked through them, never an even grid.
  const cells = [
    [40, 40, 220, 170], [150, 120, 150, 220], [230, 30, 120, 120], [-40, 250, 200, 160], [120, 300, 260, 120],
    [420, 60, 180, 260], [520, 20, 260, 140], [560, 150, 150, 150], [470, 260, 240, 140], [660, 230, 120, 190],
    [760, 40, 200, 200], [840, 160, 180, 120], [800, 280, 140, 170], [900, 10, 140, 260], [340, 200, 130, 130],
  ].map(([x, y, w, h]) => ({ x, y, w, h }));
  const art = (
    <svg viewBox="0 0 1000 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {cells.map((cell, index) => (
        <path key={index} d={evoqueMarks.squircle} transform={`translate(${cell.x} ${cell.y}) scale(${cell.w / 92.4} ${cell.h / 92.4})`} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
  return (
    <div ref={node} className="ev-pattern">
      <div className="ev-pattern-quiet">{art}</div>
      <div className="ev-pattern-full">{art}</div>
      <p className="ev-pattern-note meta">Shown at 10%, as the guide asks.<span> Point at it to see the full line.</span></p>
    </div>
  );
}

/** The campaign lines. Pointing at a line brings its poster forward; the list is the index, the poster the answer. */
export function Expressions({ lines }: { lines: { text: ReactNode; label: string; posters: { name: string; alt: string }[] }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="ev-expr">
      <ol className="ev-expr-list">
        {lines.map((line, index) => (
          <li key={line.label}>
            <button type="button" aria-pressed={active === index} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
              <span className="meta">{String(index + 1).padStart(2, '0')}</span>
              <span className="ev-expr-text">{line.text}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="ev-expr-frame" aria-live="polite">
        {lines.map((line, index) => line.posters.map((poster, p) => {
          const image = evoqueSource(poster.name);
          return <img key={poster.name} className={`ev-expr-poster ev-expr-poster-${p}`} src={image.src} srcSet={image.srcSet} sizes="(max-width: 900px) 45vw, 22vw" width={image.width} height={image.height} alt={active === index ? poster.alt : ''} aria-hidden={active !== index} data-on={active === index || undefined} loading="lazy" decoding="async" />;
        }))}
      </div>
    </div>
  );
}

/** Evoke → Immerse → Move. A small marker that follows the reader through the three acts of the page. */
export function MethodRail() {
  const [act, setAct] = useState<number | null>(null);
  useEffect(() => {
    const acts = ['evoke', 'immerse', 'move'].map((id) => document.getElementById(`ev-act-${id}`)).filter(Boolean) as HTMLElement[];
    const end = document.getElementById('ev-end');
    const update = () => {
      const line = window.innerHeight * 0.5;
      let current: number | null = null;
      acts.forEach((element, index) => { if (element.getBoundingClientRect().top < line) current = index; });
      if (end && end.getBoundingClientRect().top < window.innerHeight * 0.8) current = null;
      setAct(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return (
    <nav className="ev-rail" data-show={act !== null || undefined} aria-label="Sections">
      {['Evoke', 'Immerse', 'Move'].map((name, index) => (
        <a key={name} href={`#ev-act-${name.toLowerCase()}`} data-on={act === index || undefined}>{name}</a>
      ))}
    </nav>
  );
}
