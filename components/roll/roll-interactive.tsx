/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * A silent loop that plays only while it is on screen. Under reduced motion it
 * stays on its first frame, which is also the poster.
 */
export function RollLoop({ name, label, note }: { name: string; label: string; note?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = video.current;
    if (!node || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void node.play().catch(() => {});
      else node.pause();
    }, { threshold: 0.25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <figure className="roll-loop">
      <video ref={video} muted loop playsInline preload="none" poster={`/projects/roll/${name}-poster.webp`} aria-label={note ? `${label}: ${note}` : `${label} loop`} width={900} height={900}>
        <source src={`/projects/roll/${name}.mp4`} type="video/mp4" />
      </video>
      <figcaption className="meta"><span>{label}</span>{note && <span>{note}</span>}</figcaption>
    </figure>
  );
}

export type RollPart = { part: string; decision: string; why: string; image: { src: string; alt: string } };

/** The parts table: hover or focus a row and its detail comes up in the frame beside it. */
export function RollParts({ parts }: { parts: RollPart[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="roll-parts">
      <div className="roll-parts-frame" aria-hidden="true">
        {parts.map((item, index) => (
          <img key={item.part} src={item.image.src} alt="" width={1000} height={750} loading="lazy" decoding="async" data-on={index === active} />
        ))}
        <span className="meta roll-parts-readout">{String(active + 1).padStart(2, '0')} / {String(parts.length).padStart(2, '0')} · {parts[active].part}</span>
      </div>
      <table className="roll-table">
        <caption className="sr-only">ROLL parts, the decision on each and why</caption>
        <thead className="meta meta-upper"><tr><th scope="col">No.</th><th scope="col">Part</th><th scope="col">Decision</th><th scope="col">Why</th></tr></thead>
        <tbody>
          {parts.map((item, index) => (
            <tr key={item.part} tabIndex={0} data-on={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
              <td className="meta">{String(index + 1).padStart(2, '0')}</td>
              <th scope="row">{item.part}</th>
              <td>{item.decision}</td>
              <td>{item.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const colourways = [
  { id: 'cloud', label: 'Cloud', hex: '#ECEBE6', width: 1400, height: 915 },
  { id: 'graphite', label: 'Graphite', hex: '#1C1C1E', width: 1400, height: 894 },
  { id: 'orange', label: 'Orange', hex: '#C4531F', width: 1400, height: 886 },
];

export function RollColourways() {
  const [active, setActive] = useState(0);
  return (
    <div className="roll-colours">
      <div className="roll-colours-stage">
        {colourways.map((item, index) => (
          <img key={item.id} src={`/projects/roll/col-${item.id}-960.webp`} srcSet={`/projects/roll/col-${item.id}-960.webp 960w, /projects/roll/col-${item.id}.webp 1400w`} sizes="(max-width: 900px) 100vw, 60vw" alt={index === active ? `ROLL in the ${item.label} colourway.` : ''} aria-hidden={index !== active} width={item.width} height={item.height} loading="lazy" decoding="async" data-on={index === active} />
        ))}
      </div>
      <div className="roll-colours-switch" aria-label="Colourway">
        {colourways.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={index === active} onClick={() => setActive(index)} className="meta">
            <span className="roll-swatch" style={{ background: item.hex }} aria-hidden="true" />{item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * The website's signature moment, rebuilt small: drag the roller, or use the
 * arrow keys, and it steps in 15° detents, 24 to a turn. The lit length of the
 * glow line is the level.
 */
const ticks = Array.from({ length: 24 }, (_, index) => index * 15);
// 24 flat lands: a 24-sided polygon, the end face of the roller.
const lands = ticks.map((angle) => {
  const radians = ((angle + 7.5) * Math.PI) / 180;
  return `${(Math.sin(radians) * 96).toFixed(2)},${(-Math.cos(radians) * 96).toFixed(2)}`;
}).join(' ');

export function RollDetent() {
  const [step, setStep] = useState(9);
  const start = useRef<{ x: number; step: number } | null>(null);
  const clamp = (value: number) => Math.max(0, Math.min(24, value));
  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.querySelector('input')?.focus({ preventScroll: true });
    start.current = { x: event.clientX, step };
  };
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    setStep(clamp(start.current.step + Math.round((event.clientX - start.current.x) / 18)));
  };
  const onUp = () => { start.current = null; };
  return (
    <div className="roll-detent" style={{ '--step': step } as CSSProperties}>
      <div className="roll-detent-roller" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <input
          type="range"
          className="roll-detent-input"
          min={0}
          max={24}
          step={1}
          value={step}
          onChange={(event) => setStep(Number(event.target.value))}
          aria-label="Roll to set the level"
          aria-valuetext={`Detent ${step} of 24, ${step * 15} degrees`}
        />
        <svg className="roll-detent-face" viewBox="-110 -110 220 220" aria-hidden="true">
          <circle r="104" className="roll-detent-ring" />
          <g className="roll-detent-turn">
            <polygon className="roll-detent-lands" points={lands} />
            {ticks.map((angle) => <line key={angle} x1="0" y1="-96" x2="0" y2="-84" transform={`rotate(${angle})`} />)}
            <circle r="30" className="roll-detent-hub" />
            <circle cy="-62" r="5" className="roll-detent-dot" />
          </g>
          <line className="roll-detent-index" x1="0" y1="-110" x2="0" y2="-100" />
        </svg>
      </div>
      <div className="roll-detent-glow" aria-hidden="true"><span /></div>
      <p className="meta roll-detent-readout" aria-hidden="true">
        <span>Detent {String(step).padStart(2, '0')} / 24</span>
        <span>{String(step * 15).padStart(3, '0')}°</span>
        <span>Level {Math.round((step / 24) * 100)}%</span>
      </p>
      <p className="meta roll-detent-hint">Drag the roller, or use the arrow keys.</p>
    </div>
  );
}
