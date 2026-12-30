/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { familyMarks, lockups, schleppLetters, schleppMark } from '@/lib/schlepp-marks';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Adds `is-in` once the element is on screen, so CSS can play its entrance once. */
export function SchleppReveal({ children, className = '', as = 'div', threshold = 0.25, style }: { children: ReactNode; className?: string; as?: 'div' | 'figure' | 'section' | 'p'; threshold?: number; style?: CSSProperties }) {
  const node = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion()) { element.classList.add('is-in'); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.classList.add('is-in'); observer.disconnect(); }
    }, { threshold, rootMargin: '0px 0px -8% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  const Tag = as;
  return <Tag ref={node as never} className={className} style={style}>{children}</Tag>;
}

/** Writes the pointer's position inside the element as --mx and --my (-1 to 1), for tilt and parallax in CSS. */
export function SchleppPointer({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const node = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const move = (event: ReactPointerEvent<HTMLDivElement>) => {
    const element = node.current;
    if (!element || event.pointerType !== 'mouse' || reduceMotion()) return;
    const box = element.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = ((event.clientY - box.top) / box.height) * 2 - 1;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => { element.style.setProperty('--mx', x.toFixed(3)); element.style.setProperty('--my', y.toFixed(3)); });
  };
  const leave = () => { const element = node.current; if (!element) return; element.style.setProperty('--mx', '0'); element.style.setProperty('--my', '0'); };
  return <div ref={node} className={className} style={style} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}

/** The lockup drawing itself: the mark's outline runs, fills, then the letters rise one by one. */
export function SchleppHeroLockup() {
  const lockup = lockups.schlepp;
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing needs role="img" for its label.
    <svg className="sc-hero-lockup" viewBox={lockup.viewBox} role="img" aria-label="Schlepp">
      <path className="sc-hero-mark" d={lockup.mark} pathLength={1} />
      {schleppLetters.map((d, index) => <path key={index} className="sc-hero-letter" d={d} style={{ '--i': index } as CSSProperties} />)}
    </svg>
  );
}

const buildSteps = [
  { key: 'unit', term: 'Unit', body: 'One square, x. Every measurement is a multiple of it.' },
  { key: 'ratio', term: 'Ratio', body: 'The mark is 2.45 times as wide as it is tall.' },
  { key: 'cut', term: 'Cut', body: 'The cut runs at 45°, the same angle as the slope.' },
  { key: 'corners', term: 'Corners', body: 'Sharp corners, never rounded. The base is always flat.' },
] as const;

/**
 * The mark on its unit grid, explained one rule at a time. When it comes into view it walks through the four
 * rules once, then rests on the finished mark. Each rule is a button: hover or focus one to see that layer again.
 */
export function SchleppConstruction() {
  const [x0, y0, w, h] = [1055, 405.87, 560, 228.26];
  const unit = 50.8;
  const pad = unit * 1.6;
  const vb = { x: x0 - pad, y: y0 - pad, w: w + pad * 2, h: h + pad * 2 };
  const rows = Array.from({ length: Math.ceil(vb.h / unit) + 1 }, (_, i) => y0 + h - Math.ceil((y0 + h - vb.y) / unit) * unit + i * unit);
  const cols = Array.from({ length: Math.ceil(vb.w / unit) + 1 }, (_, i) => x0 - Math.ceil((x0 - vb.x) / unit) * unit + i * unit);
  const through = (px: number, py: number, upRight: boolean, reach = 230): [number, number, number, number] =>
    upRight ? [px - reach, py + reach, px + reach, py - reach] : [px - reach, py - reach, px + reach, py + reach];
  const guides = [through(1151.3, 502.2, true), through(1518.7, 502.2, false), through(1467.3, 522.1, false), through(1371.2, 424.6, true)];
  const base = y0 + h;
  const dimY = base + unit * 0.8;
  const dimX = x0 + w + unit * 0.8;
  // `step` is the rule on show; 4 is the finished mark. `played` stops the walk-through repeating on every visit.
  const [step, setStep] = useState(4);
  const [playing, setPlaying] = useState(false);
  const node = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const play = () => {
    if (reduceMotion()) return;
    played.current = true;
    setPlaying(true);
    setStep(0);
  };
  useEffect(() => {
    const element = node.current;
    if (!element || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !played.current) { played.current = true; setPlaying(true); setStep(0); }
    }, { threshold: 0.55 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step >= 3) { setStep(4); setPlaying(false); } else setStep(step + 1);
    }, step === 3 ? 1900 : 1500);
    return () => window.clearTimeout(timer);
  }, [playing, step]);
  const show = (index: number) => { setPlaying(false); setStep(index); };
  const layer = (index: number) => (step === 4 ? 'is-done' : index === step ? 'is-on' : index < step ? 'is-past' : 'is-off');
  return (
    <div ref={node} className="sc-mark-build" data-step={step}>
      <div className="sc-build">
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing, labelled as one image. */}
        <svg viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} role="img" aria-label="The Schlepp mark drawn on its unit grid: a mountain with a cut through its upper right edge.">
          <g className={`sc-build-grid ${layer(0)}`}>
            {rows.map((y) => <line key={`r${y}`} x1={vb.x} x2={vb.x + vb.w} y1={y} y2={y} />)}
            {cols.map((x) => <line key={`c${x}`} y1={vb.y} y2={vb.y + vb.h} x1={x} x2={x} />)}
          </g>
          <path className={`sc-build-fill ${step === 4 ? 'is-done' : ''}`} d={schleppMark.d} />
          <path className="sc-build-outline" d={schleppMark.d} pathLength={1} />
          <g className={`sc-build-unit ${layer(0)}`}>
            <rect x={x0} y={base - unit} width={unit} height={unit} />
            <text x={x0 + unit / 2} y={base - unit - 14} textAnchor="middle">x</text>
          </g>
          <g className={`sc-build-dims ${layer(1)}`}>
            <line x1={x0} x2={x0 + w} y1={dimY} y2={dimY} pathLength={1} />
            <line x1={x0} x2={x0} y1={dimY - 10} y2={dimY + 10} />
            <line x1={x0 + w} x2={x0 + w} y1={dimY - 10} y2={dimY + 10} />
            <text x={x0 + w / 2} y={dimY + 34} textAnchor="middle">2.45</text>
            <line x1={dimX} x2={dimX} y1={y0} y2={base} pathLength={1} />
            <line x1={dimX - 10} x2={dimX + 10} y1={y0} y2={y0} />
            <line x1={dimX - 10} x2={dimX + 10} y1={base} y2={base} />
            <text x={dimX + 22} y={y0 + h / 2 + 7}>1</text>
          </g>
          <g className={`sc-build-guides ${layer(2)}`}>
            {guides.map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} pathLength={1} style={{ '--i': i } as CSSProperties} />)}
          </g>
          <g className={`sc-build-base ${layer(3)}`}>
            <line x1={vb.x} x2={vb.x + vb.w} y1={base} y2={base} pathLength={1} />
          </g>
        </svg>
        {!playing && step === 4 && <button type="button" className="sc-build-replay meta" onClick={play}>Replay</button>}
      </div>
      <ol className="sc-specs" onPointerLeave={() => { if (!playing) setStep(4); }}>
        {buildSteps.map((item, index) => (
          <li key={item.key}>
            <button type="button" aria-pressed={step === index} onPointerEnter={() => finePointer() && show(index)} onFocus={() => show(index)} onBlur={() => setStep(4)} onClick={() => show(step === index ? 4 : index)}>
              <span className="meta">{item.term}</span>
              <span>{item.body}</span>
              <span className="sc-specs-bar" aria-hidden="true" data-run={playing && step === index ? '' : undefined} />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

type Lockup = keyof typeof lockups;

/** A lockup from the manual's own vectors. `mark` and `word` take any CSS colour. */
export function SchleppLockup({ name, mark, word, className, label }: { name: Lockup; mark: string; word: string; className?: string; label?: string }) {
  const lockup = lockups[name];
  return (
    <svg className={className} viewBox={lockup.viewBox} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <path d={lockup.mark} fill={mark} />
      <path d={lockup.word} fill={word} />
    </svg>
  );
}

export type Arm = {
  id: string;
  name: string;
  /** What it does, in a word or two. */
  field: string;
  /** What it gives back. */
  gives: string;
  body: string;
  tagline: string;
  ground: string;
  text: string;
  muted: string;
  lockup?: { name: Lockup; mark: string; word: string };
};

/**
 * Four brands and what each gives back. The new ground wipes in from where you clicked.
 * While on screen and untouched, it walks through the arms by itself.
 */
export function SchleppArms({ arms }: { arms: Arm[] }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [origin, setOrigin] = useState({ x: '0%', y: '50%' });
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const node = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const go = (next: number, from?: { x: number; y: number }) => {
    if (next === active) return;
    const box = stage.current?.getBoundingClientRect();
    if (from && box && from.x >= box.left && from.x <= box.right) setOrigin({ x: `${from.x - box.left}px`, y: `${from.y - box.top}px` });
    else setOrigin({ x: '0%', y: from && box ? `${Math.min(box.height, Math.max(0, from.y - box.top))}px` : '50%' });
    setPrevious(active);
    setActive(next);
  };
  useEffect(() => {
    if (!visible || held || reduceMotion()) return;
    const timer = window.setTimeout(() => go((active + 1) % arms.length), 3600);
    return () => window.clearTimeout(timer);
  });
  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = index;
    if (event.key in keys) next = (index + keys[event.key] + arms.length) % arms.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = arms.length - 1;
    else return;
    event.preventDefault();
    setHeld(true);
    go(next);
    tabs.current[next]?.focus();
  };
  const arm = arms[active];
  const before = arms[previous];
  return (
    <div ref={node} className="sc-arms" onPointerEnter={() => finePointer() && setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div className="sc-arms-tabs" role="tablist" aria-label="The four Schlepp brands">
        {arms.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => { tabs.current[index] = element; }}
            role="tab"
            id={`sc-arm-tab-${item.id}`}
            aria-selected={index === active}
            aria-controls="sc-arm-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={(event) => { setHeld(true); go(index, { x: event.clientX, y: event.clientY }); }}
            onKeyDown={(event) => move(event, index)}
            style={{ '--swatch': item.ground } as CSSProperties}
          >
            <span className="sc-arms-swatch" aria-hidden="true" />
            <span className="sc-arms-name">{item.name}</span>
            <span className="sc-arms-ground meta">{item.field}</span>
            <span className="sc-arms-timer" aria-hidden="true" data-run={index === active && visible && !held ? '' : undefined} />
          </button>
        ))}
      </div>
      <SchleppPointer className="sc-arms-pointer">
        <div ref={stage} className="sc-arms-stage" style={{ '--before': before.ground } as CSSProperties}>
          <div key={arm.id} className="sc-arms-wipe" style={{ '--ground': arm.ground, '--on': arm.text, '--mute': arm.muted, '--ox': origin.x, '--oy': origin.y } as CSSProperties} role="tabpanel" id="sc-arm-panel" aria-labelledby={`sc-arm-tab-${arm.id}`}>
            <div className="sc-arms-top meta"><span>{arm.field}</span><span>{arm.tagline}</span></div>
            <div className="sc-arms-lockup">
              {arm.lockup
                ? <SchleppLockup name={arm.lockup.name} mark={arm.lockup.mark} word={arm.lockup.word} className="sc-arms-svg" label={`${arm.name} logo`} />
                : <div className="sc-arms-reserved"><span aria-hidden="true">?</span><p>No logo yet</p></div>}
            </div>
            <div className="sc-arms-foot">
              <p className="sc-arms-line"><span className="meta">Gives you back</span>{arm.gives}</p>
              <p className="sc-arms-role">{arm.body}</p>
            </div>
          </div>
        </div>
      </SchleppPointer>
    </div>
  );
}

type FamilyItem = { name: string; role: string; ground: string; mark: string; text: string; kind: 'schlepp' | 'nook' | 'loadways' };

/**
 * The family of marks at one height. The Nook and Loadways first show their earlier stroke drawings beside
 * Schlepp's solid mountain, then settle into the solid blocks they became. The toggle swaps between the two;
 * hovering a mark steps it onto its own ground.
 */
export function SchleppFamily({ items }: { items: FamilyItem[] }) {
  const [view, setView] = useState<'before' | 'after'>('after');
  const [touched, setTouched] = useState(false);
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element || reduceMotion()) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setView('before');
      timer = window.setTimeout(() => setView((value) => (value === 'before' ? 'after' : value)), 1800);
    }, { threshold: 0.6 });
    observer.observe(element);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, []);
  const pick = (next: 'before' | 'after') => { setTouched(true); setView(next); };
  return (
    <div ref={node} className="sc-family-wrap" data-view={view} data-touched={touched ? '' : undefined}>
      <fieldset className="sc-family-toggle">
        <legend className="sr-only">Show the marks before or after</legend>
        <button type="button" aria-pressed={view === 'before'} onClick={() => pick('before')}>Before: thin lines</button>
        <button type="button" aria-pressed={view === 'after'} onClick={() => pick('after')}>After: solid shapes</button>
      </fieldset>
      <ul className="sc-family" aria-label={view === 'before' ? 'Before: The Nook and Loadways drawn in thin lines beside the solid Schlepp mountain' : 'After: all three logos as solid shapes'}>
        {items.map((item, index) => (
          <li key={item.name} style={{ '--ground': item.ground, '--mk': item.mark, '--on': item.text, '--i': index } as CSSProperties}>
            <span className="sc-family-marks" aria-hidden="true">
              {item.kind === 'schlepp'
                ? <svg viewBox={schleppMark.viewBox}><path d={schleppMark.d} /></svg>
                : (['before', 'after'] as const).map((state) => {
                  const drawing = familyMarks[item.kind as 'nook' | 'loadways'][state];
                  return <svg key={state} className={`sc-family-${state}`} viewBox={drawing.viewBox}><path d={drawing.d} /></svg>;
                })}
            </span>
            <span className="sr-only">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
