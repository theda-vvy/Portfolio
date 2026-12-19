/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Segmented controls are labelled groups of buttons; the pattern field is one labelled image made of layers. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { puddleSource } from '@/lib/puddle-source';
import { pcMasks } from '@/lib/puddle-vectors';

/*
 * Quiet motion: things rise a few pixels and settle (about 450 ms), and every hover answers in under 240 ms.
 * Each control shows one part of the system: the weather lines, Puddle's poses, the grounds, the patterns and the masks.
 */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Pic({ name, alt, sizes = '100vw', className, loading = 'lazy' }: { name: string; alt: string; sizes?: string; className?: string; loading?: 'lazy' | 'eager' }) {
  const item = puddleSource(name);
  return <img className={className} src={item.src} srcSet={item.srcSet} sizes={item.srcSet ? sizes : undefined} alt={alt} width={item.width} height={item.height} loading={loading} decoding="async" />;
}

/** Adds `is-in` once on screen; children marked .pc-in then drop in and land, in order. */
export function Land({ children, className = '', as = 'div', id, style }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'header' | 'figure' | 'ul' | 'ol'; id?: string; style?: CSSProperties }) {
  const node = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion()) { element.classList.add('is-in'); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.classList.add('is-in'); observer.disconnect(); }
    }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const Tag = as;
  return <Tag ref={node as never} id={id} style={style} className={`pc-land ${className}`}>{children}</Tag>;
}

/** The wordmark, from the supplied vector. The ampersand takes Marmalade. */
export function Wordmark({ className = '', vectors }: { className?: string; vectors: { viewBox: string; paths: { d: string; amp: boolean }[] } }) {
  return (
    <svg className={className} viewBox={vectors.viewBox} aria-hidden="true">
      {vectors.paths.map(path => <path key={path.d.slice(0, 24)} d={path.d} className={path.amp ? 'pc-amp' : undefined} />)}
    </svg>
  );
}

/* ---------- The idea: a forecast that answers the weather ---------- */

type Forecast = { weather: string; line: string; art: string; alt: string };

export function ForecastBoard({ items }: { items: Forecast[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="pc-forecast">
      <ul className="pc-forecast-list" aria-label="Forecasts">
        {items.map((item, index) => (
          <li key={item.weather}>
            <button type="button" aria-pressed={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
              <span className="pc-forecast-weather">{item.weather}</span>
              <span className="pc-forecast-dots" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <div className="pc-forecast-stage" aria-live="polite">
        {items.map((item, index) => (
          <figure key={item.weather} className="pc-forecast-card" data-on={index === active || undefined} aria-hidden={index !== active}>
            <Pic name={item.art} alt={item.alt} sizes="(max-width: 700px) 70vw, 30vw" />
            <figcaption className="pc-forecast-line">{item.line}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------- Puddle: one set at a time, each pose on its own soft ground ---------- */

type Pose = { file: string; name: string; alt: string };

export function PoseBook({ sets }: { sets: { name: string; poses: Pose[] }[] }) {
  const [active, setActive] = useState(0);
  const set = sets[active];
  return (
    <div className="pc-poses">
      <div className="pc-switch" role="group" aria-label="Pose set">
        {sets.map((item, index) => <button key={item.name} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{item.name}</button>)}
      </div>
      <ul className="pc-pose-grid" key={set.name}>
        {set.poses.map((pose, index) => (
          <li key={pose.file} style={{ '--i': index } as CSSProperties}>
            <figure>
              <div className="pc-pose-art"><Pic name={pose.file} alt={pose.alt} sizes="(max-width: 700px) 44vw, 18vw" /></div>
              <figcaption className="meta">{pose.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Colour: hover a colour to set the ground ---------- */

type Swatch = { name: string; hex: string; role: string; ink: string; blue?: boolean };

export function Grounds({ swatches, art }: { swatches: Swatch[]; art: { light: string; blue: string; alt: string } }) {
  const [active, setActive] = useState(1);
  const swatch = swatches[active];
  return (
    <div className="pc-grounds">
      <ul className="pc-swatches" aria-label="Palette">
        {swatches.map((item, index) => (
          <li key={item.name}>
            <button type="button" aria-pressed={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} style={{ '--sw': item.hex, '--sw-ink': item.ink } as CSSProperties}>
              <span className="pc-swatch-chip" aria-hidden="true" />
              <span className="pc-swatch-name">{item.name}</span>
              <span className="pc-swatch-hex meta">{item.hex}</span>
              <span className="pc-swatch-role meta">{item.role}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="pc-grounds-stage" data-blue={swatch.blue || undefined} style={{ '--ground': swatch.hex, '--ground-ink': swatch.ink } as CSSProperties}>
        <Pic className="pc-grounds-art pc-grounds-light" name={art.light} alt={art.alt} sizes="(max-width: 700px) 80vw, 36vw" />
        <Pic className="pc-grounds-art pc-grounds-blue" name={art.blue} alt="" sizes="(max-width: 700px) 80vw, 36vw" />
        <span className="pc-grounds-label meta" aria-live="polite">{swatch.name} · {swatch.hex}{swatch.blue ? ' · on-blue artwork' : ''}</span>
      </div>
    </div>
  );
}

/* ---------- Patterns: the grid is the control ---------- */

type PatternRow = { key: string; name: string };
type Colourway = { key: string; name: string };

export function PatternBoard({ patterns, colourways }: { patterns: PatternRow[]; colourways: Colourway[] }) {
  const [active, setActive] = useState({ p: 0, c: 0 });
  const tile = (p: number, c: number) => puddleSource(`pattern/${patterns[p].key}--${colourways[c].key}`).src;
  return (
    <div className="pc-patterns">
      <div className="pc-pattern-field" role="img" aria-label={`${patterns[active.p].name}, ${colourways[active.c].name.toLowerCase()}.`}>
        {patterns.map((pattern, p) => colourways.map((way, c) => (
          <span key={`${pattern.key}-${way.key}`} data-on={(p === active.p && c === active.c) || undefined} style={{ backgroundImage: `url(${tile(p, c)})` }} />
        )))}
        <p className="pc-pattern-caption"><span>{patterns[active.p].name}</span><span className="meta">{colourways[active.c].name}</span></p>
      </div>
      <div className="pc-pattern-grid" role="group" aria-label="Pattern and colourway">
        {patterns.map((pattern, p) => [
          <span key={`${pattern.key}-name`} className="pc-pattern-row meta" aria-hidden="true">{pattern.name}</span>,
          ...colourways.map((way, c) => (
            <button key={`${pattern.key}-${way.key}`} type="button" aria-label={`${pattern.name}, ${way.name}`} aria-pressed={p === active.p && c === active.c}
              onPointerEnter={() => setActive({ p, c })} onFocus={() => setActive({ p, c })} onClick={() => setActive({ p, c })}
              style={{ backgroundImage: `url(${tile(p, c)})` }} />
          )),
        ])}
      </div>
    </div>
  );
}

/* ---------- Masks ---------- */

const clipId = (set: string, name: string) => `pc-${set}-${name}`;

/** The source clip paths, in a 0–1 box, defined once for the page. */
export function ClipDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(pcMasks).map(([name, paths]) => <clipPath key={name} id={clipId('mask', name)} clipPathUnits="objectBoundingBox">{paths.map(d => <path key={d.slice(0, 20)} d={d} />)}</clipPath>)}
      </defs>
    </svg>
  );
}

export function MaskWindow({ masks, fill }: { masks: { key: string; name: string; ratio: number }[]; fill: string }) {
  const [active, setActive] = useState(0);
  const mask = masks[active];
  return (
    <div className="pc-masks">
      <div className="pc-mask-stage">
        {masks.map((item, index) => (
          <div key={item.key} className="pc-mask-shape" data-on={index === active || undefined} style={{ clipPath: `url(#${clipId('mask', item.key)})`, aspectRatio: String(item.ratio), '--r': item.ratio, backgroundImage: `url(${fill})` } as CSSProperties} />
        ))}
        <p className="pc-mask-name" aria-live="polite">{mask.name}</p>
        <p className="pc-mask-note meta">Placeholder photo</p>
      </div>
      <ul className="pc-mask-list" aria-label="Pastry masks">
        {masks.map((item, index) => (
          <li key={item.key}>
            <button type="button" aria-pressed={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
              <span aria-hidden="true"><span className="pc-mask-thumb" style={{ clipPath: `url(#${clipId('mask', item.key)})`, '--r': item.ratio } as CSSProperties} /></span>
              <span>{item.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Website: open and closed ---------- */

export function OpenSign() {
  const [open, setOpen] = useState(true);
  return (
    <div className="pc-open" data-open={open || undefined}>
      <div className="pc-switch" role="group" aria-label="Shop state">
        <button type="button" aria-pressed={open} onClick={() => setOpen(true)} onPointerEnter={() => setOpen(true)}>Open</button>
        <button type="button" aria-pressed={!open} onClick={() => setOpen(false)} onPointerEnter={() => setOpen(false)}>Closed</button>
      </div>
      <div className="pc-browser">
        <span className="pc-browser-dots" aria-hidden="true"><i /><i /><i /></span>
        <div className="pc-open-shot">
          <Pic className="pc-open-a" name="web/d-hero-open" alt={open ? 'Website hero while the hut is open: Rain again? Brilliant., with Puddle on Welly Yellow.' : ''} sizes="(max-width: 900px) 92vw, 60vw" />
          <Pic className="pc-open-b" name="web/d-hero-closed" alt={open ? '' : 'Website hero while the hut is closed, inviting you to order tonight for tomorrow.'} sizes="(max-width: 900px) 92vw, 60vw" />
        </div>
      </div>
    </div>
  );
}
