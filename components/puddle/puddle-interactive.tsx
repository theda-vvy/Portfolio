/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Segmented controls are labelled groups of buttons; the pattern field is one labelled image made of layers. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { puddleSource } from '@/lib/puddle-source';
import { pcBakeShapes, pcMasks } from '@/lib/puddle-vectors';

/*
 * Puddle & Crumb moves like a duck in wellies: things drop a few pixels and land, with a small give at the end
 * (about 380 ms), and every hover answers in under 240 ms. Each cursor moment shows one part of the system:
 * the weather lines, the rounds of the drawing, the three finishes, the grounds, the patterns and the masks.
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

/* ---------- 02 · The idea: a forecast that answers the weather ---------- */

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

/* ---------- 03 · Puddle: the rounds, one at a time ---------- */

type Round = { label: string; title: string; note: string; images: { name: string; alt: string; caption?: string; dropped?: boolean }[] };

export function Rounds({ rounds }: { rounds: Round[] }) {
  const [active, setActive] = useState(0);
  const round = rounds[active];
  return (
    <div className="pc-rounds">
      <ol className="pc-rounds-tabs" aria-label="Rounds of the drawing">
        {rounds.map((item, index) => (
          <li key={item.label}>
            <button type="button" aria-pressed={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
              <span className="pc-rounds-num meta">{item.label}</span>
              <span className="pc-rounds-name">{item.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="pc-rounds-stage">
        <div className="pc-rounds-art" data-count={round.images.length} key={round.label}>
          {round.images.map(image => (
            <figure key={image.name} data-dropped={image.dropped || undefined}>
              <Pic name={image.name} alt={image.alt} sizes="(max-width: 700px) 90vw, 30vw" />
              {image.caption && <figcaption className="meta">{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
        <p className="pc-rounds-note" key={`${round.label}-note`}>{round.note}</p>
      </div>
    </div>
  );
}

/* ---------- 04 · Finishes: move across the drawing ---------- */

const finishes = [
  { key: 'outline', name: 'Outline', note: 'The clean drawing.' },
  { key: 'overshoot', name: 'Overshoot', note: 'Cream fill set slightly off the line.' },
  { key: 'current-crayon', name: 'Crayon', note: 'Grain and a slight wobble. The hero finish.' },
] as const;

export function FinishReader() {
  const [active, setActive] = useState(2);
  const [blue, setBlue] = useState(false);
  const pick = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    setActive(Math.min(2, Math.max(0, Math.floor(((event.clientX - box.left) / box.width) * 3))));
  };
  return (
    <div className="pc-finish" data-ground={blue ? 'blue' : 'light'}>
      <div className="pc-finish-bar">
        <div className="pc-finish-names" role="group" aria-label="Finish">
          {finishes.map((finish, index) => (
            <button key={finish.key} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{finish.name}</button>
          ))}
        </div>
        <div className="pc-finish-grounds" role="group" aria-label="Background">
          <button type="button" aria-pressed={!blue} onClick={() => setBlue(false)}>On cream</button>
          <button type="button" aria-pressed={blue} onClick={() => setBlue(true)}>On cobalt</button>
        </div>
      </div>
      <div className="pc-finish-stage" onPointerMove={pick}>
        {finishes.flatMap((finish, index) => (['light', 'blue'] as const).map(ground => {
          const on = index === active && (ground === 'blue') === blue;
          return (
            <div key={`${finish.key}-${ground}`} className="pc-finish-layer" data-on={on || undefined}>
              <Pic name={`finish/dunk-${finish.key}-${ground}`} alt={on ? `Puddle dunking a cookie, ${finish.name.toLowerCase()} finish, ${blue ? 'on cobalt' : 'on cream'}.` : ''} sizes="(max-width: 700px) 90vw, 50vw" />
            </div>
          );
        }))}
        <div className="pc-finish-ruler" aria-hidden="true">
          {finishes.map((finish, index) => <span key={finish.key} data-on={index === active || undefined}>{finish.name}</span>)}
        </div>
      </div>
      <p className="pc-finish-note meta" aria-live="polite">{finishes[active].note} {blue ? 'On cobalt, the same colours sit on a wider cream overshoot.' : ''}</p>
    </div>
  );
}

/* ---------- 05 · Colour: hover a colour to set the ground ---------- */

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

/* ---------- 06 · Patterns: the grid is the control ---------- */

type PatternRow = { key: string; name: string; source: string };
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
        <p className="pc-pattern-caption"><span>{patterns[active.p].name}</span><span className="meta">{patterns[active.p].source}</span></p>
      </div>
      <div className="pc-pattern-grid" role="group" aria-label="Pattern and colourway">
        <span aria-hidden="true" />
        {colourways.map(way => <span key={way.key} className="pc-pattern-head meta" aria-hidden="true">{way.name}</span>)}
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

/* ---------- 07 · Masks and Bake Shapes ---------- */

const clipId = (set: string, name: string) => `pc-${set}-${name}`;

/** The source clip paths, in a 0–1 box, defined once for the page. */
export function ClipDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(pcMasks).map(([name, paths]) => <clipPath key={name} id={clipId('mask', name)} clipPathUnits="objectBoundingBox">{paths.map(d => <path key={d.slice(0, 20)} d={d} />)}</clipPath>)}
        {Object.entries(pcBakeShapes).map(([name, paths]) => <clipPath key={name} id={clipId('shape', name)} clipPathUnits="objectBoundingBox">{paths.map(d => <path key={d.slice(0, 20)} d={d} />)}</clipPath>)}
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

const shapeFinishes = [
  { key: '1-crayon-fill', name: 'Fill' },
  { key: '2-crayon-outline', name: 'Outline' },
  { key: '3-fill-and-outline-offset', name: 'Fill + offset outline' },
];

export function BakeShapes({ shapes }: { shapes: { key: string; name: string; mine: boolean }[] }) {
  const [finish, setFinish] = useState(0);
  return (
    <div className="pc-shapes">
      <div className="pc-shapes-bar" role="group" aria-label="Crayon finish">
        {shapeFinishes.map((item, index) => <button key={item.key} type="button" aria-pressed={index === finish} onClick={() => setFinish(index)} onPointerEnter={() => setFinish(index)}>{item.name}</button>)}
      </div>
      <ul className="pc-shapes-row">
        {shapes.map(shape => (
          <li key={shape.key}>
            <div className="pc-shapes-art" data-finish={finish}>
              {shapeFinishes.map((item, index) => <Pic key={item.key} className="pc-shapes-img" name={`shape/${item.key}/${shape.key}`} alt={index === finish ? `${shape.name}, crayon ${item.name.toLowerCase()}.` : ''} sizes="(max-width: 700px) 40vw, 18vw" />)}
            </div>
            <p className="pc-shapes-name">{shape.name}</p>
            <p className="meta">{shape.mine ? 'My original drawing' : 'Drawn to match'}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- 08 · Website: open and closed ---------- */

export function OpenSign() {
  const [open, setOpen] = useState(true);
  return (
    <div className="pc-open" data-open={open || undefined}>
      <div className="pc-open-bar">
        <p className="meta">The hut changes with the clock.</p>
        <div className="pc-open-switch" role="group" aria-label="Shop state">
          <button type="button" aria-pressed={open} onClick={() => setOpen(true)} onPointerEnter={() => setOpen(true)}>Open</button>
          <button type="button" aria-pressed={!open} onClick={() => setOpen(false)} onPointerEnter={() => setOpen(false)}>Closed</button>
        </div>
      </div>
      <div className="pc-open-screens">
        <div className="pc-browser">
          <span className="pc-browser-dots" aria-hidden="true"><i /><i /><i /></span>
          <div className="pc-open-shot">
            <Pic className="pc-open-a" name="web/d-hero-open" alt={open ? 'Website hero while the hut is open: Rain again? Brilliant., with Puddle dashing through the rain on Welly Yellow.' : ''} sizes="(max-width: 700px) 92vw, 62vw" />
            <Pic className="pc-open-b" name="web/d-hero-closed" alt={open ? '' : 'Website hero while the hut is closed: the line changes to ordering tonight for tomorrow.'} sizes="(max-width: 700px) 92vw, 62vw" />
          </div>
        </div>
        <figure className="pc-open-sign">
          <img className="pc-open-a" src="/projects/puddle-and-crumb/web/il-open.svg" alt={open ? 'Puddle behind the counter under an orange Open sign.' : ''} width={400} height={300} />
          <img className="pc-open-b" src="/projects/puddle-and-crumb/web/il-closed.svg" alt={open ? '' : 'Puddle asleep on the counter under a cobalt Closed sign.'} width={400} height={300} />
          <figcaption className="meta">{open ? 'Open: “Kettle’s on. Come in.”' : 'Closed: “Shut for now. Order ahead.”'}</figcaption>
        </figure>
      </div>
    </div>
  );
}

/* ---------- 03 · A short loop of Puddle, played only while on screen ---------- */

export function Loop({ src, poster, label, width, height }: { src: string; poster: string; label: string; width: number; height: number }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => {}); else element.pause();
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <video ref={video} muted loop playsInline preload="none" poster={poster} aria-label={label} width={width} height={height}><source src={src} type="video/mp4" /></video>;
}
