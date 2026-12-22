/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Segmented controls are labelled groups of buttons; the pattern field is one labelled image. */
'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { puddleSource } from '@/lib/puddle-source';
import { pcMasks } from '@/lib/puddle-vectors';
import { puddlePatterns } from '@/lib/puddle-patterns';

/*
 * Motion that comes from the drawings. Puddle's own parts move (steam, rain, wings, flames, blinks), but only one
 * drawing acts at a time, so the page stays calm and the crayon filter stays cheap. The patterns move the way
 * their craft does, the phones run through a real order, and the weather picked in chapter one carries down the page.
 */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Pic({ name, alt, sizes = '100vw', className, loading = 'lazy' }: { name: string; alt: string; sizes?: string; className?: string; loading?: 'lazy' | 'eager' }) {
  const item = puddleSource(name);
  return <img className={className} src={item.src} srcSet={item.srcSet} sizes={item.srcSet ? sizes : undefined} alt={alt} width={item.width} height={item.height} loading={loading} decoding="async" />;
}

/** Watches an element: `onEnter` once, or `onChange` every time it crosses the threshold. */
function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** Adds `is-in` once on screen; children marked .pc-in then rise and settle, in order. */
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

/** Plays the drawings inside only while they are on screen. */
export function Live({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  return <div ref={ref} className={`${className}${inView ? ' is-live' : ''}`}>{children}</div>;
}

/** The wordmark, from the supplied vector. The ampersand takes Marmalade. */
export function Wordmark({ className = '', vectors }: { className?: string; vectors: { viewBox: string; paths: { d: string; amp: boolean }[] } }) {
  return (
    <svg className={className} viewBox={vectors.viewBox} aria-hidden="true">
      {vectors.paths.map(path => <path key={path.d.slice(0, 24)} d={path.d} className={path.amp ? 'pc-amp' : undefined} />)}
    </svg>
  );
}

/* ---------- The weather: picked once, carried down the page ---------- */

export type Weather = 'drizzle' | 'downpour' | 'fret' | 'grey';
const WeatherContext = createContext<{ weather: Weather; setWeather: (weather: Weather) => void }>({ weather: 'drizzle', setWeather: () => {} });

export function WeatherMain({ children }: { children: ReactNode }) {
  const [weather, setWeather] = useState<Weather>('drizzle');
  return (
    <WeatherContext.Provider value={{ weather, setWeather }}>
      <main id="main" className="pc" data-weather={weather}>{children}</main>
    </WeatherContext.Provider>
  );
}

/** A few drops fall from one chapter into the next and land in a ripple. How many, and how fast, follows the forecast. */
export function Drip() {
  const [ref, inView] = useInView<HTMLDivElement>(0);
  return (
    <div ref={ref} className={`pc-drip${inView ? ' is-live' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 120 90">
        {[0, 1, 2, 3, 4].map(index => <path key={index} className="pc-drop" style={{ '--i': index } as CSSProperties} d="M60 4 q-6 11 0 14 q6 -3 0 -14z" />)}
        <ellipse className="pc-ring" cx="60" cy="80" rx="26" ry="5" />
        <ellipse className="pc-ring pc-ring-b" cx="60" cy="80" rx="26" ry="5" />
        <path className="pc-mist" d="M10 40 h40 M40 54 h50 M70 30 h36" />
      </svg>
    </div>
  );
}

/* ---------- Chapter one: a forecast that answers the weather ---------- */

type Forecast = { weather: Weather; label: string; line: string; art: ReactNode };

export function ForecastBoard({ items }: { items: Forecast[] }) {
  const { weather, setWeather } = useContext(WeatherContext);
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className="pc-forecast">
      <ul className="pc-forecast-list" aria-label="Forecasts">
        {items.map(item => (
          <li key={item.weather}>
            <button type="button" aria-pressed={item.weather === weather} onClick={() => setWeather(item.weather)} onPointerEnter={event => event.pointerType === 'mouse' && setWeather(item.weather)}>
              <span className="pc-forecast-weather">{item.label}</span>
              <span className="pc-forecast-dots" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <div className="pc-forecast-stage" aria-live="polite">
        {items.map(item => {
          const on = item.weather === weather;
          return (
            <figure key={item.weather} className={`pc-forecast-card${on && inView ? ' is-live' : ''}`} data-on={on || undefined} aria-hidden={!on}>
              <div className="pc-forecast-art">{item.art}</div>
              <figcaption className="pc-forecast-line">{item.line}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Chapter two: Puddle, one pose acting at a time ---------- */

type Pose = { name: string; art: ReactNode };

export function PoseBook({ sets }: { sets: { name: string; poses: Pose[] }[] }) {
  const [active, setActive] = useState(0);
  const [acting, setActing] = useState(0);
  const [held, setHeld] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const set = sets[active];
  useEffect(() => {
    if (!inView || held || reduceMotion()) return;
    const timer = window.setInterval(() => setActing(index => (index + 1) % set.poses.length), 3200);
    return () => window.clearInterval(timer);
  }, [inView, held, set.poses.length]);
  // The ducks on show hop off, one after another, before the next set hops on.
  const pick = (index: number) => {
    if (index === active || leaving) return;
    if (reduceMotion()) { setActive(index); setActing(0); return; }
    setLeaving(true);
    window.setTimeout(() => { setActive(index); setActing(0); setLeaving(false); }, 120 + set.poses.length * 45);
  };
  return (
    <div ref={ref} className="pc-poses">
      <div className="pc-switch" role="group" aria-label="Pose set">
        {sets.map((item, index) => <button key={item.name} type="button" aria-pressed={index === active} onClick={() => pick(index)}>{item.name}</button>)}
      </div>
      <ul className={`pc-pose-grid${leaving ? ' is-leaving' : ''}`} key={set.name} onPointerLeave={() => setHeld(false)}>
        {set.poses.map((pose, index) => (
          <li key={pose.name} style={{ '--i': index } as CSSProperties} className={index === acting && inView ? 'is-live' : undefined}
            onPointerEnter={event => { if (event.pointerType === 'mouse') { setActing(index); setHeld(true); } }}>
            <figure>
              <div className="pc-pose-art">{pose.art}</div>
              <figcaption className="meta">{pose.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Chapter three: hover a colour to set the ground ---------- */

type Swatch = { name: string; hex: string; ink: string; blue?: boolean };

export function Grounds({ swatches, light, blue }: { swatches: Swatch[]; light: ReactNode; blue: ReactNode }) {
  const [active, setActive] = useState(1);
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const swatch = swatches[active];
  return (
    <div ref={ref} className="pc-grounds">
      <ul className="pc-swatches" aria-label="Palette">
        {swatches.map((item, index) => (
          <li key={item.name}>
            <button type="button" aria-pressed={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} style={{ '--sw': item.hex } as CSSProperties}>
              <span className="pc-swatch-chip" aria-hidden="true" />
              <span className="pc-swatch-name">{item.name}</span>
              <span className="pc-swatch-hex meta">{item.hex}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className={`pc-grounds-stage${inView ? ' is-live' : ''}`} data-blue={swatch.blue || undefined} style={{ '--ground': swatch.hex, '--ground-ink': swatch.ink } as CSSProperties}>
        <div className="pc-grounds-art pc-grounds-light">{light}</div>
        <div className="pc-grounds-art pc-grounds-blue">{blue}</div>
        <span className="pc-grounds-label meta" aria-live="polite">{swatch.name} · {swatch.hex}{swatch.blue ? ' · on-blue artwork' : ''}</span>
      </div>
    </div>
  );
}

/* ---------- Chapter four: each pattern moves the way its craft does ---------- */

type Colourway = { key: string; name: string; ground: string; ink: string };
const FIELD = { w: 720, h: 450 };

/** A seeded random, so the server and the browser scatter the crumbs the same way. */
function seeded(seed: number) {
  let value = seed;
  return () => { value = (value * 16807) % 2147483647; return (value - 1) / 2147483646; };
}

function Lamination() {
  const { size, items } = puddlePatterns.lamination;
  const rows = Math.ceil(FIELD.h / size);
  const cols = Math.ceil(FIELD.w / size) + 2;
  const bands: ReactNode[] = [];
  for (let row = 0; row < rows; row++) {
    for (const band of [0, 1]) {
      const index = row * 2 + band;
      const lines = items.slice(band * 3, band * 3 + 3);
      bands.push(
        <g key={index} className="lm-row" style={{ '--b': index, '--dir': index % 2 ? 1 : -1 } as CSSProperties}>
          {Array.from({ length: cols }, (_, col) => (
            <g key={col} transform={`translate(${(col - 1) * size} ${row * size})`}>
              {lines.map((line, k) => <path key={k} className={`lm-line ${line.r}`} d={line.a.d} strokeWidth={line.a['stroke-width']} strokeLinecap="round" fill="none" style={{ '--dy': `${(1 - k) * 13}px`, '--k': k } as CSSProperties} />)}
            </g>
          ))}
        </g>,
      );
    }
  }
  return <>{bands}</>;
}

function crumbLayout() {
  const { size, items } = puddlePatterns['crumb-field'];
  const scale = FIELD.w / (size * 1.5);
  const random = seeded(7);
  const list: { x: number; y: number; d: string; rest: string; role: string; opacity?: string; delay: string; fy: string; fr: string }[] = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      for (const item of items) {
        const match = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(item.a.transform ?? '');
        const x = ((match ? +match[1] : 0) + col * size) * scale;
        const y = ((match ? +match[2] : 0) + row * size) * scale;
        if (x > FIELD.w + 20 || y > FIELD.h + 20) continue;
        list.push({ x, y, d: item.a.d, rest: `scale(${scale}) ${(item.a.transform ?? '').replace(/translate\([^)]*\)/, '')}`, role: item.r, opacity: item.a.opacity,
          delay: `${(random() * 0.7).toFixed(2)}s`, fy: `${(-40 - random() * 120).toFixed(0)}px`, fr: `${((random() - 0.5) * 120).toFixed(0)}deg` });
      }
    }
  }
  return list;
}
const crumbs = crumbLayout();

function CrumbField() {
  const nodes = useRef<(SVGGElement | null)[]>([]);
  const svg = useRef<SVGGElement>(null);
  useEffect(() => {
    const host = svg.current?.ownerSVGElement;
    if (!host || reduceMotion()) return;
    let frame = 0;
    let point: { x: number; y: number } | null = null;
    const paint = () => {
      frame = 0;
      crumbs.forEach((crumb, index) => {
        const el = nodes.current[index];
        if (!el) return;
        let tx = 0, ty = 0;
        if (point) {
          const dx = crumb.x - point.x, dy = crumb.y - point.y;
          const distance = Math.hypot(dx, dy);
          const reach = 110;
          if (distance < reach) {
            const push = (1 - distance / reach) ** 2 * 46;
            tx = (dx / (distance || 1)) * push; ty = (dy / (distance || 1)) * push;
          }
        }
        el.style.transform = tx || ty ? `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)` : '';
      });
    };
    const move = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      point = { x: ((event.clientX - box.left) / box.width) * FIELD.w, y: ((event.clientY - box.top) / box.height) * FIELD.h };
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => { point = null; if (!frame) frame = requestAnimationFrame(paint); };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    return () => { host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame); };
  }, []);
  return (
    <g ref={svg}>
      {crumbs.map((crumb, index) => (
        <g key={index} className="cr-push" ref={el => { nodes.current[index] = el; }}>
          <g className="cr-in" style={{ '--d': crumb.delay, '--fy': crumb.fy, '--fr': crumb.fr } as CSSProperties}>
            <path className={crumb.role} d={crumb.d} transform={`translate(${crumb.x} ${crumb.y}) ${crumb.rest}`} opacity={crumb.opacity} />
          </g>
        </g>
      ))}
    </g>
  );
}

function TeaTowel({ ripple }: { ripple: number }) {
  const { size, items } = puddlePatterns['tea-towel'];
  const animate = useRef<SVGAnimateElement>(null);
  useEffect(() => { if (ripple && !reduceMotion()) animate.current?.beginElement(); }, [ripple]);
  const tiles: ReactNode[] = [];
  for (let row = 0; row < Math.ceil(FIELD.h / size); row++) {
    for (let col = 0; col < Math.ceil(FIELD.w / size); col++) {
      const order = row + col;
      tiles.push(
        <g key={`${row}-${col}`} transform={`translate(${col * size} ${row * size})`}>
          {items.map((item, k) => {
            if (item.t === 'rect') {
              const tall = Number(item.a.height) > Number(item.a.width);
              // Clamp each band to its own tile so neighbouring tiles don't double up at the seams.
              const x = Math.max(0, Number(item.a.x ?? 0)), y = Math.max(0, Number(item.a.y ?? 0));
              const width = Math.min(size - x, Number(item.a.width)), height = Math.min(size - y, Number(item.a.height));
              return <rect key={k} className={`tt-band ${item.r}`} x={x} y={y} width={width} height={height} opacity={0.09} data-tall={tall || undefined} style={{ '--o': order } as CSSProperties} />;
            }
            const vertical = /^M[\d.]+ -60/.test(item.a.d);
            return <path key={k} className={`tt-line ${item.r}`} d={item.a.d} pathLength={1} strokeWidth={item.a['stroke-width']} strokeLinecap="round" fill="none" data-v={vertical || undefined} style={{ '--k': k % 3, '--o': order } as CSSProperties} />;
          })}
        </g>,
      );
    }
  }
  return (
    <>
      <filter id="pc-cloth" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="1" seed="3" result="w" />
        <feDisplacementMap in="SourceGraphic" in2="w" scale="0" xChannelSelector="R" yChannelSelector="G">
          <animate ref={animate} attributeName="scale" values="0;22;0" dur="1.1s" begin="indefinite" />
        </feDisplacementMap>
      </filter>
      <g filter="url(#pc-cloth)">{tiles}</g>
    </>
  );
}

function Plait() {
  const { size, items } = puddlePatterns.plait;
  const tiles: ReactNode[] = [];
  for (let row = 0; row < Math.ceil(FIELD.h / size); row++) {
    for (let col = 0; col < Math.ceil(FIELD.w / size); col++) {
      tiles.push(
        <g key={`${row}-${col}`} transform={`translate(${col * size} ${row * size})`}>
          {items.map((item, k) => <path key={k} className={`pl-strand ${item.r}`} d={item.a.d} pathLength={1} strokeWidth={item.a['stroke-width']} strokeLinecap="round" fill="none" style={{ '--s': Math.floor(k / 2), '--c': col, '--r': row } as CSSProperties} />)}
        </g>,
      );
    }
  }
  return <>{tiles}</>;
}

export function PatternStage({ patterns, colourways }: { patterns: { key: string; name: string; note: string }[]; colourways: Colourway[] }) {
  const [p, setP] = useState(0);
  const [c, setC] = useState(0);
  const [run, setRun] = useState(0);
  const [ripple, setRipple] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const [seen, setSeen] = useState(false);
  const [wasInView, setWasInView] = useState(false);
  // Draw it the first time it comes into view, and play the move again each time it comes back.
  if (inView !== wasInView) {
    setWasInView(inView);
    if (inView) { setSeen(true); setRun(value => value + 1); }
  }
  const pattern = patterns[p];
  const way = colourways[c];
  const choose = useCallback((next: { p?: number; c?: number }) => {
    if (next.p !== undefined) setP(next.p);
    if (next.c !== undefined) setC(next.c);
    setRun(value => value + 1);
  }, []);
  return (
    <div ref={ref} className="pc-patterns">
      <div className="pc-pattern-bar">
        <div className="pc-switch" role="group" aria-label="Pattern">
          {patterns.map((item, index) => <button key={item.key} type="button" aria-pressed={index === p} onClick={() => choose({ p: index })}>{item.name}</button>)}
        </div>
        <div className="pc-ways" role="group" aria-label="Colourway">
          {colourways.map((item, index) => (
            <button key={item.key} type="button" aria-pressed={index === c} aria-label={item.name} title={item.name} onClick={() => choose({ c: index })} style={{ '--pg': item.ground, '--pi': item.ink } as CSSProperties}><span aria-hidden="true" /></button>
          ))}
        </div>
      </div>
      <div className={`pc-pattern-field${inView ? ' is-live' : ''}`} data-pattern={pattern.key} style={{ '--pg': way.ground, '--pi': way.ink } as CSSProperties}
        onPointerEnter={() => pattern.key === 'tea-towel' && setRipple(value => value + 1)}>
        {seen && (
          <svg key={`${pattern.key}-${run}`} viewBox={`0 0 ${FIELD.w} ${FIELD.h}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${pattern.name}, ${way.name.toLowerCase()}.`}>
            {pattern.key === 'lamination' && <Lamination />}
            {pattern.key === 'crumb-field' && <CrumbField />}
            {pattern.key === 'tea-towel' && <TeaTowel ripple={ripple} />}
            {pattern.key === 'plait' && <Plait />}
          </svg>
        )}
      </div>
      <p className="pc-pattern-note meta"><span>{pattern.name}</span> · {way.name}. {pattern.note}</p>
    </div>
  );
}

/* ---------- Chapter five: pastry masks ---------- */

const clipId = (set: string, name: string) => `pc-${set}-${name}`;

/** The source clip paths, in a 0–1 box, defined once for the page. */
export function ClipDefs({ filters }: { filters: string }) {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs dangerouslySetInnerHTML={{ __html: filters + Object.entries(pcMasks).map(([name, paths]) => `<clipPath id="${clipId('mask', name)}" clipPathUnits="objectBoundingBox">${paths.map(d => `<path d="${d}"/>`).join('')}</clipPath>`).join('') }} />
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
        <p className="pc-mask-name" aria-live="polite" key={mask.key}>{mask.name}</p>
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

/* ---------- Chapter six: the website, open and closed, and an order on the phone ---------- */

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

const web = (name: string) => `/projects/puddle-and-crumb/web/${name}.webp`;

/** Three phones, one order: browse the hut, fill the bag, pick a time. Each screen really scrolls and answers its tap. */
export function PhoneStory() {
  const [ref, inView] = useInView<HTMLUListElement>(0.35);
  return (
    <ul ref={ref} className={`pc-phones${inView ? ' is-live' : ''}`}>
      <li>
        <div className="pc-phone"><div className="pc-screen">
          <img className="pc-scroll pc-scroll-home" src={web('m-tall-home')} alt="The mobile site scrolling from the hero to the counter and the three steps." width={520} height={4244} loading="lazy" decoding="async" />
        </div></div>
        <p className="meta"><span>01</span>Browse the hut</p>
      </li>
      <li>
        <div className="pc-phone"><div className="pc-screen">
          <img className="pc-scroll pc-scroll-counter" src={web('m-tall-counter')} alt="Today’s counter, scrolling through the pastries." width={520} height={3466} loading="lazy" decoding="async" />
          <img className="pc-bar" src={web('m-bar')} alt="The bag bar: 3 items, £8.50, Checkout." width={520} height={90} loading="lazy" decoding="async" />
          <span className="pc-tap pc-tap-add" aria-hidden="true" />
        </div></div>
        <p className="meta"><span>02</span>Fill the bag</p>
      </li>
      <li>
        <div className="pc-phone"><div className="pc-screen">
          <img src={web('m-sheet')} alt="The bag sheet with a collection time." width={520} height={1125} loading="lazy" decoding="async" />
          <img className="pc-done" src={web('m-done')} alt="See you soon, Edie." width={520} height={1125} loading="lazy" decoding="async" />
          <span className="pc-tap pc-tap-time" aria-hidden="true" />
          <span className="pc-tap pc-tap-place" aria-hidden="true" />
        </div></div>
        <p className="meta"><span>03</span>Pick a time</p>
      </li>
    </ul>
  );
}

/* ---------- The close: a walk past the mockups ---------- */

/** On wide screens the mockups pass by sideways as you scroll; each one settles as it reaches the middle. */
/** The billboard's board, as four corners in a 800 x 450 view of the photo. It is papered over in strips that come away as the board reaches the middle. */
const board = { tl: [224, 121], tr: [578, 75], br: [578, 296], bl: [224, 298] };
const strips = 7;
export function PasteUp() {
  const at = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return (
    <svg className="pc-paste" viewBox="0 0 800 450" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: strips }, (_, i) => {
        const t0 = i / strips, t1 = (i + 1) / strips;
        const points = [at(board.tl, board.tr, t0), at(board.tl, board.tr, t1 + 0.004), at(board.bl, board.br, t1 + 0.004), at(board.bl, board.br, t0)];
        return <polygon key={i} points={points.map(pt => pt.join(',')).join(' ')} style={{ '--t': (0.22 + (strips - 1 - i) * 0.065).toFixed(3) } as CSSProperties} />;
      })}
    </svg>
  );
}

export function Street({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = outer.current, rail = track.current;
    if (!host || !rail) return;
    const wide = window.matchMedia('(min-width: 1001px)');
    let frame = 0;
    const paint = () => {
      frame = 0;
      const items = Array.from(rail.children) as HTMLElement[];
      if (reduceMotion()) {
        host.style.height = ''; rail.style.transform = '';
        for (const item of items) { item.style.setProperty('--p', '0'); item.classList.add('is-here'); }
        return;
      }
      if (!wide.matches) {
        // Stacked on small screens: each mockup builds as it rises into the lower half of the screen.
        host.style.height = ''; rail.style.transform = '';
        for (const item of items) {
          const rect = item.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (rect.top - window.innerHeight * 0.3) / (window.innerHeight * 0.6)));
          item.style.setProperty('--p', p.toFixed(3));
          item.style.setProperty('--s', '1');
          if (p < 0.08) item.classList.add('is-here');
        }
        return;
      }
      const travel = rail.scrollWidth - window.innerWidth;
      host.style.height = `${travel + window.innerHeight}px`;
      const box = host.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      rail.style.transform = `translate3d(${-progress * travel}px,0,0)`;
      for (const item of items) {
        const rect = item.getBoundingClientRect();
        const centre = (rect.left + rect.width / 2 - window.innerWidth / 2) / window.innerWidth;
        // Before the street pins, count the climb up the page too, so the first mockup builds where you can see it.
        const p = Math.min(1, Math.max(Math.abs(centre) * 1.6, box.top / window.innerHeight));
        item.style.setProperty('--p', p.toFixed(3));
        item.style.setProperty('--s', centre < 0 ? '-1' : '1');
        // Once a mockup has reached the middle it keeps its settled state; the reveal plays once.
        if (p < 0.2) item.classList.add('is-here');
      }
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    wide.addEventListener('change', request);
    return () => { window.removeEventListener('scroll', request); window.removeEventListener('resize', request); wide.removeEventListener('change', request); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div ref={outer} className="pc-street">
      <div className="pc-street-view">
        <div ref={track} className="pc-street-track">{children}</div>
      </div>
    </div>
  );
}
