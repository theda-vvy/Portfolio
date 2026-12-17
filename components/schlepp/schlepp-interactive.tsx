/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { lockups, loadwaysMark, nookMark, schleppLetters, schleppMark } from '@/lib/schlepp-marks';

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

/** Writes how far the element has travelled through the viewport as --p (0 when its top meets the bottom, 1 when its bottom meets the top). */
function useScrollProgress<T extends HTMLElement>(span: 'through' | 'pinned' = 'through') {
  const node = useRef<T>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion()) { element.style.setProperty('--p', '1'); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = span === 'pinned' ? -box.top / Math.max(1, box.height - vh) : (vh - box.top) / (vh + box.height);
      element.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [span]);
  return node;
}

/** Hero image that settles as the page scrolls past it, and leans a little towards the pointer. */
export function SchleppHeroImage({ children }: { children: ReactNode }) {
  const node = useScrollProgress<HTMLDivElement>();
  return <div ref={node} className="sc-hero-image"><SchleppPointer className="sc-hero-frame">{children}</SchleppPointer></div>;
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

/** The mark on its unit grid. Scroll draws the guides, then the outline, then the fill. The pointer gets a crosshair that reads out in units. */
export function SchleppConstruction() {
  const node = useScrollProgress<HTMLDivElement>();
  const [x0, y0, w, h] = [1055, 405.87, 560, 228.26];
  const unit = 50.8;
  const pad = unit * 1.5;
  const vb = { x: x0 - pad, y: y0 - pad, w: w + pad * 2, h: h + pad * 2 };
  const rows = Array.from({ length: Math.ceil(vb.h / unit) + 1 }, (_, i) => vb.y + i * unit);
  const cols = Array.from({ length: Math.ceil(vb.w / unit) + 1 }, (_, i) => vb.x + i * unit);
  // 45° construction lines through the mark's edges: up-right for the left slopes, down-right for the right ones.
  const through = (px: number, py: number, upRight: boolean, reach = 260): [number, number, number, number] =>
    upRight ? [px - reach, py + reach, px + reach, py - reach] : [px - reach, py - reach, px + reach, py + reach];
  const guides = [through(1151.3, 502.2, true), through(1518.7, 502.2, false), through(1467.3, 522.1, false), through(1371.2, 424.6, true)];
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const move = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (event.pointerType !== 'mouse' || !svg.current) return;
    const box = svg.current.getBoundingClientRect();
    setCursor({ x: vb.x + ((event.clientX - box.left) / box.width) * vb.w, y: vb.y + ((event.clientY - box.top) / box.height) * vb.h });
  };
  const ux = cursor ? (cursor.x - x0) / unit : 0;
  const uy = cursor ? (y0 + h - cursor.y) / unit : 0;
  return (
    <div ref={node} className="sc-build">
      {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing, labelled as one image. */}
      <svg ref={svg} viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} role="img" aria-label="The Schlepp mark drawn on its unit grid: a mountain with a cut through its upper right edge." onPointerMove={move} onPointerLeave={() => setCursor(null)}>
        <g className="sc-build-grid">
          {rows.map((y) => <line key={`r${y}`} x1={vb.x} x2={vb.x + vb.w} y1={y} y2={y} />)}
          {cols.map((x) => <line key={`c${x}`} y1={vb.y} y2={vb.y + vb.h} x1={x} x2={x} />)}
        </g>
        <g className="sc-build-guides">
          {guides.map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} pathLength={1} style={{ '--i': i } as CSSProperties} />)}
          <line x1={vb.x} x2={vb.x + vb.w} y1={634.1} y2={634.1} pathLength={1} style={{ '--i': 4 } as CSSProperties} />
        </g>
        <rect className="sc-build-unit" x={1055 + 192.6 - unit / 2 - 8} y={405.87 - unit} width={unit} height={unit} />
        <text className="sc-build-x" x={1055 + 192.6 - 8} y={405.87 - unit / 2 + 6} textAnchor="middle">x</text>
        <path className="sc-build-outline" d={schleppMark.d} pathLength={1} />
        <path className="sc-build-fill" d={schleppMark.d} />
        {cursor && (
          <g className="sc-build-cursor" aria-hidden="true">
            <line x1={vb.x} x2={vb.x + vb.w} y1={cursor.y} y2={cursor.y} />
            <line y1={vb.y} y2={vb.y + vb.h} x1={cursor.x} x2={cursor.x} />
            <text x={cursor.x + 8} y={cursor.y - 8}>{`${ux.toFixed(1)}x, ${uy.toFixed(1)}x`}</text>
          </g>
        )}
      </svg>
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

/**
 * One mark, three states in one frame: a dashed shape, one colour, then its colour on its ground.
 * It steps on its own while on screen; the step buttons, or hovering them, take over.
 */
export function SchleppMarkStates({ name, steps }: { name: 'nook' | 'loadways'; steps: { label: string; ground: string; ink: string; body: string }[] }) {
  const mark = name === 'nook' ? nookMark : loadwaysMark;
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const node = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || held || reduceMotion()) return;
    const timer = window.setInterval(() => setStep((value) => (value + 1) % steps.length), 2400);
    return () => window.clearInterval(timer);
  }, [visible, held, steps.length]);
  const current = steps[step];
  return (
    <div ref={node} className="sc-states" style={{ '--g': current.ground, '--ink': current.ink } as CSSProperties} data-step={step}>
      <SchleppPointer className="sc-states-panel">
        <svg viewBox={mark.viewBox} aria-hidden="true">
          <path className="sc-states-shape" d={mark.d} fillRule={name === 'nook' ? 'evenodd' : 'nonzero'} pathLength={1} />
        </svg>
      </SchleppPointer>
      <ol className="sc-states-steps" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
        {steps.map((item, index) => (
          <li key={item.label}>
            <button type="button" aria-pressed={index === step} onClick={() => { setStep(index); setHeld(true); }} onPointerEnter={() => setStep(index)} onFocus={() => { setStep(index); setHeld(true); }}>
              <span className="meta">0{index + 1}</span>
              <span className="sc-states-label">{item.label}</span>
              <span className="sc-states-body">{item.body}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export type Arm = {
  id: string;
  name: string;
  role: string;
  line: string;
  horizon: string;
  ground: string;
  groundName: string;
  text: string;
  muted: string;
  alt: string;
  altName: string;
  lockup?: { name: Lockup; mark: string; word: string };
};

/**
 * Four arms, one house. The new ground wipes in from where you clicked, and Orange does the same job on every one.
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
      <div className="sc-arms-tabs" role="tablist" aria-label="The four arms of Schlepp">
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
            <span className="sc-arms-ground meta">{item.groundName}</span>
            <span className="sc-arms-timer" aria-hidden="true" data-run={index === active && visible && !held ? '' : undefined} />
          </button>
        ))}
      </div>
      <SchleppPointer className="sc-arms-pointer">
        <div ref={stage} className="sc-arms-stage" style={{ '--before': before.ground } as CSSProperties}>
          <div key={arm.id} className="sc-arms-wipe" style={{ '--ground': arm.ground, '--on': arm.text, '--mute': arm.muted, '--alt': arm.alt, '--ox': origin.x, '--oy': origin.y } as CSSProperties} role="tabpanel" id="sc-arm-panel" aria-labelledby={`sc-arm-tab-${arm.id}`}>
            <div className="sc-arms-top meta"><span>{arm.name}</span><span>{arm.horizon}</span></div>
            <div className="sc-arms-lockup">
              {arm.lockup
                ? <SchleppLockup name={arm.lockup.name} mark={arm.lockup.mark} word={arm.lockup.word} className="sc-arms-svg" label={`${arm.name} logo`} />
                : <div className="sc-arms-reserved"><span aria-hidden="true">?</span><p>Mark reserved</p></div>}
            </div>
            <div className="sc-arms-foot">
              <p className="sc-arms-line">{arm.line}</p>
              <p className="sc-arms-role">{arm.role}</p>
              <div className="sc-arms-chips" aria-label={`Accents on ${arm.name}`}>
                <span className="sc-chip sc-chip-action">Action · Orange</span>
                <span className="sc-chip sc-chip-alt">Alt · {arm.altName}</span>
              </div>
            </div>
          </div>
        </div>
      </SchleppPointer>
    </div>
  );
}

/** A tall section whose pages slide sideways while it is pinned, so vertical scrolling walks through the guide. */
export function SchleppGuideRail({ children, count }: { children: ReactNode; count: number }) {
  const node = useScrollProgress<HTMLDivElement>('pinned');
  return (
    <div ref={node} className="sc-rail" style={{ '--count': count } as CSSProperties}>
      <div className="sc-rail-sticky">
        {children}
        <div className="sc-rail-bar" aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}

/** A slow, endless row of objects. It stops under the pointer, and stays still for anyone who has asked for less motion. */
export function SchleppDrift({ items }: { items: { src: string; srcSet?: string; width: number; height: number; alt: string; caption: string }[] }) {
  const row = (hidden: boolean) => (
    <ul className="sc-drift-row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.src}>
          <img src={item.src} srcSet={item.srcSet} sizes="(max-width: 700px) 60vw, 24vw" alt={hidden ? '' : item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
          <span className="meta">{item.caption}</span>
        </li>
      ))}
    </ul>
  );
  return <div className="sc-drift">{row(false)}{row(true)}</div>;
}
