'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { lockups, loadwaysMark, nookMark, schleppMark } from '@/lib/schlepp-marks';

/** Adds `is-in` once the element is on screen, so CSS can play its entrance once. */
export function SchleppReveal({ children, className = '', as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'figure' | 'section' }) {
  const node = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect(); }
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const Tag = as;
  return <Tag ref={node as never} className={`${className}${inView ? ' is-in' : ''}`}>{children}</Tag>;
}

/** The mark on its unit grid: the grid, then the 45° guides, then the outline, then the fill. */
export function SchleppConstruction() {
  const [x0, y0, w, h] = [1055, 405.87, 560, 228.26];
  const unit = 50.8;
  const pad = unit * 1.5;
  const rows = Array.from({ length: Math.ceil((h + pad * 2) / unit) + 1 }, (_, i) => y0 - pad + i * unit);
  const cols = Array.from({ length: Math.ceil((w + pad * 2) / unit) + 1 }, (_, i) => x0 - pad + i * unit);
  // 45° construction lines through the mark's edges: up-right for the left slopes, down-right for the right ones.
  const through = (px: number, py: number, upRight: boolean, reach = 260): [number, number, number, number] =>
    upRight ? [px - reach, py + reach, px + reach, py - reach] : [px - reach, py - reach, px + reach, py + reach];
  const guides = [through(1151.3, 502.2, true), through(1518.7, 502.2, false), through(1467.3, 522.1, false), through(1371.2, 424.6, true)];
  return (
    <SchleppReveal className="sc-build">
      {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing, labelled as one image. */}
      <svg viewBox={`${x0 - pad} ${y0 - pad} ${w + pad * 2} ${h + pad * 2}`} role="img" aria-label="The Schlepp mark drawn on its unit grid: a mountain with a cut through its upper right edge.">
        <g className="sc-build-grid">
          {rows.map((y) => <line key={`r${y}`} x1={x0 - pad} x2={x0 + w + pad} y1={y} y2={y} />)}
          {cols.map((x) => <line key={`c${x}`} y1={y0 - pad} y2={y0 + h + pad} x1={x} x2={x} />)}
        </g>
        <g className="sc-build-guides">
          {guides.map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} pathLength={1} style={{ '--i': i } as CSSProperties} />)}
          <line x1={x0 - pad} x2={x0 + w + pad} y1={634.1} y2={634.1} pathLength={1} style={{ '--i': 4 } as CSSProperties} />
        </g>
        <rect className="sc-build-unit" x={1055 + 192.6 - unit / 2 - 8} y={405.87 - unit} width={unit} height={unit} />
        <path className="sc-build-mark" d={schleppMark.d} pathLength={1} />
      </svg>
    </SchleppReveal>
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

export function SchleppMarkIcon({ name, fill, className, outline = false }: { name: 'schlepp' | 'nook' | 'loadways'; fill: string; className?: string; outline?: boolean }) {
  const mark = name === 'schlepp' ? schleppMark : name === 'nook' ? nookMark : loadwaysMark;
  return (
    <svg className={className} viewBox={mark.viewBox} aria-hidden="true">
      <path d={mark.d} fill={outline ? 'none' : fill} stroke={outline ? fill : 'none'} strokeWidth={outline ? 1.5 : 0} strokeDasharray={outline ? '4 5' : undefined} fillRule={name === 'nook' ? 'evenodd' : 'nonzero'} />
    </svg>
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

/** Four arms, one house. Pick an arm: the ground changes, and Orange does the same job on every one. */
export function SchleppArms({ arms }: { arms: Arm[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const arm = arms[active];
  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = index;
    if (event.key in keys) next = (index + keys[event.key] + arms.length) % arms.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = arms.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="sc-arms" style={{ '--ground': arm.ground, '--on': arm.text, '--mute': arm.muted, '--alt': arm.alt } as CSSProperties}>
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
            onClick={() => setActive(index)}
            onKeyDown={(event) => move(event, index)}
            style={{ '--swatch': item.ground } as CSSProperties}
          >
            <span className="sc-arms-swatch" aria-hidden="true" />
            <span className="sc-arms-name">{item.name}</span>
            <span className="sc-arms-ground meta">{item.groundName}</span>
          </button>
        ))}
      </div>
      <div className="sc-arms-stage" role="tabpanel" id="sc-arm-panel" aria-labelledby={`sc-arm-tab-${arm.id}`}>
        <div className="sc-arms-top meta"><span>{arm.name}</span><span>{arm.horizon}</span></div>
        <div className="sc-arms-lockup" key={arm.id}>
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
  );
}
