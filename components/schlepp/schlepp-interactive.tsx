/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { LinkArrow } from '@/components/link-arrow';
import { familyMarks, lockups, loadwaysMark, nookMark, schleppLetters, schleppMark } from '@/lib/schlepp-marks';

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

export type GalleryImage = { src: string; srcSet?: string; width: number; height: number; alt: string; caption: string };

/**
 * Rows of applications. Within a row the image under the pointer opens wider and its neighbours give way;
 * any image opens full size in a viewer that steps through the whole set by arrow key, button or swipe.
 */
export function SchleppGallery({ rows, label }: { rows: { caption?: string; items: GalleryImage[] }[]; label: string }) {
  const all = rows.flatMap((row) => row.items);
  const [open, setOpen] = useState<number | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev' | 'open'>('open');
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const swipe = useRef<number | null>(null);
  const show = (index: number, button: HTMLButtonElement) => {
    opener.current = button;
    setDirection('open');
    setOpen(index);
    dialog.current?.showModal();
  };
  const step = (by: 1 | -1) => {
    setDirection(by === 1 ? 'next' : 'prev');
    setOpen((value) => (value === null ? value : (value + by + all.length) % all.length));
  };
  const close = () => dialog.current?.close();
  const onKey = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
  };
  let count = 0;
  const current = open === null ? null : all[open];
  return (
    <>
      <div className="sc-plates">
        {rows.map((row, rowIndex) => {
          const ratio = row.items.reduce((sum, item) => sum + item.width / item.height, 0);
          return (
            <SchleppReveal key={rowIndex} className="sc-row-wrap" threshold={0.15}>
              <SchleppPointer className="sc-row" style={{ '--ratio': ratio.toFixed(3), '--n': row.items.length } as CSSProperties}>
                {row.items.map((item, index) => {
                  const position = count++;
                  return (
                    <figure key={item.src} style={{ '--i': index, '--ar': (item.width / item.height).toFixed(3) } as CSSProperties}>
                      <button type="button" className="sc-plate" onClick={(event) => show(position, event.currentTarget)} aria-label={`Open full size: ${item.caption}`}>
                        <img src={item.src} srcSet={item.srcSet} sizes={`(max-width: 700px) 100vw, ${Math.round(100 / row.items.length) + 10}vw`} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" draggable={false} />
                        <span className="sc-plate-tag meta" aria-hidden="true">{item.caption}</span>
                      </button>
                    </figure>
                  );
                })}
              </SchleppPointer>
              {row.caption && <p className="sc-row-caption meta">{row.caption}</p>}
            </SchleppReveal>
          );
        })}
      </div>
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- A modal dialog: arrow keys step, a backdrop click closes, a swipe steps. */}
      <dialog
        ref={dialog}
        className="sc-viewer"
        aria-label={label}
        onKeyDown={onKey}
        onClose={() => { setOpen(null); opener.current?.focus(); }}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        onPointerDown={(event) => { swipe.current = event.clientX; }}
        onPointerUp={(event) => {
          if (swipe.current === null) return;
          const dx = event.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
        }}
      >
        {current && open !== null && (
          <>
            <figure key={open} className="sc-viewer-figure" data-dir={direction}>
              <img src={current.src} srcSet={current.srcSet} sizes="92vw" alt={current.alt} width={current.width} height={current.height} draggable={false} />
              <figcaption className="meta"><span>{String(open + 1).padStart(2, '0')} / {String(all.length).padStart(2, '0')}</span><span>{current.caption}</span></figcaption>
            </figure>
            <div className="sc-viewer-controls">
              <button type="button" className="sc-viewer-step" onClick={() => step(-1)} aria-label="Previous image"><span className="sc-viewer-prev" aria-hidden="true"><LinkArrow /></span></button>
              <button type="button" className="sc-viewer-step" onClick={() => step(1)} aria-label="Next image"><span className="sc-viewer-next" aria-hidden="true"><LinkArrow /></span></button>
              <button type="button" className="sc-viewer-close meta" onClick={close}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

/**
 * Objects on a slow, endless belt. Grab it and throw it: it carries your speed, leans with it, then eases back
 * to its own pace. It slows to a stop under the pointer, has a pause button, and stays still for reduced motion.
 */
export function SchleppDrift({ items }: { items: GalleryImage[] }) {
  const belt = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const hover = useRef(false);
  const drag = useRef<{ x: number; t: number } | null>(null);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    const element = belt.current;
    if (!element || reduceMotion()) return;
    const row = element.querySelector<HTMLElement>('.sc-drift-row');
    let offset = 0;
    let velocity = -36;
    let last = performance.now();
    let frame = 0;
    let visible = false;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const width = row?.offsetWidth ?? 1;
      if (!drag.current) {
        const target = pausedRef.current || hover.current ? 0 : -36;
        velocity += (target - velocity) * Math.min(1, dt * 2.2);
        offset += velocity * dt;
      }
      offset = ((offset % width) - width) % width;
      element.style.setProperty('--x', `${offset.toFixed(2)}px`);
      element.style.setProperty('--v', Math.max(-1, Math.min(1, velocity / 1400)).toFixed(3));
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    observer.observe(element);
    const down = (event: PointerEvent) => {
      drag.current = { x: event.clientX, t: performance.now() };
      element.setPointerCapture(event.pointerId);
      element.dataset.grab = '';
    };
    const move = (event: PointerEvent) => {
      if (!drag.current) return;
      const now = performance.now();
      const dx = event.clientX - drag.current.x;
      offset += dx;
      velocity = velocity * 0.6 + (dx / Math.max(0.008, (now - drag.current.t) / 1000)) * 0.4;
      drag.current = { x: event.clientX, t: now };
    };
    const up = () => { drag.current = null; delete element.dataset.grab; velocity = Math.max(-2400, Math.min(2400, velocity)); };
    const enter = (event: PointerEvent) => { if (event.pointerType === 'mouse') hover.current = true; };
    const leave = () => { hover.current = false; };
    element.addEventListener('pointerdown', down);
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerup', up);
    element.addEventListener('pointercancel', up);
    element.addEventListener('pointerenter', enter);
    element.addEventListener('pointerleave', leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener('pointerdown', down);
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerup', up);
      element.removeEventListener('pointercancel', up);
      element.removeEventListener('pointerenter', enter);
      element.removeEventListener('pointerleave', leave);
    };
  }, []);
  const row = (hidden: boolean) => (
    <ul className="sc-drift-row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.src}>
          <img src={item.src} srcSet={item.srcSet} sizes="(max-width: 700px) 60vw, 24vw" alt={hidden ? '' : item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" draggable={false} />
          <span className="meta">{item.caption}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="sc-drift-wrap">
      <div ref={belt} className="sc-drift">{row(false)}{row(true)}</div>
      <p className="grid-12 sc-drift-foot">
        <span className="meta">Drag to throw it</span>
        <button type="button" className="sc-drift-pause meta" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? 'Play' : 'Pause'}</button>
      </p>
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
            <span className="sc-family-name">{item.name}</span>
            <span className="meta">{item.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
