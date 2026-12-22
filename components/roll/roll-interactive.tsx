/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * A silent film that plays only while it is on screen. Under reduced motion it
 * stays on its poster.
 */
export function RollFilm({ src, poster, width, height, label, caption, className = '', eager = false }: { src: string; poster: string; width: number; height: number; label: string; caption?: string; className?: string; eager?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = video.current;
    if (!node || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void node.play().catch(() => {});
      else node.pause();
    }, { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <figure className={`roll-film ${className}`}>
      <video ref={video} muted loop playsInline preload={eager ? 'auto' : 'none'} poster={poster} aria-label={label} width={width} height={height}>
        <source src={src} type="video/mp4" />
      </video>
      {caption && <figcaption className="meta">{caption}</figcaption>}
    </figure>
  );
}

/** The web loops and gesture clips, square, with their webp posters. */
export function RollLoop({ name, label, note }: { name: string; label: string; note?: string }) {
  return <RollFilm src={`/projects/roll/${name}.mp4`} poster={`/projects/roll/${name}-poster.webp`} width={900} height={900} label={note ? `${label}: ${note}` : `${label} loop`} caption={note ? `${label}. ${note}` : label} className="roll-loop" />;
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
        <span className="meta roll-parts-readout">{parts[active].part}</span>
      </div>
      <table className="roll-table">
        <caption className="sr-only">ROLL parts, the decision on each and why</caption>
        <thead className="meta meta-upper"><tr><th scope="col">Part</th><th scope="col">Decision</th><th scope="col">Why</th></tr></thead>
        <tbody>
          {parts.map((item, index) => (
            <tr key={item.part} tabIndex={0} data-on={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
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
        <span>Detent {step} of 24</span>
        <span>{step * 15}°</span>
        <span>Level {Math.round((step / 24) * 100)}%</span>
      </p>
      <p className="meta roll-detent-hint">Drag the roller, or use the arrow keys.</p>
    </div>
  );
}

/** The roller's end face, turned by --step. */
function RollerFace() {
  return (
    <svg className="roll-site-face" viewBox="-110 -110 220 220" aria-hidden="true">
      <g>
        <polygon points={lands} />
        {ticks.map((angle) => <line key={angle} x1="0" y1="-96" x2="0" y2="-78" transform={`rotate(${angle})`} />)}
        <circle cy="-52" r="11" />
      </g>
    </svg>
  );
}

/**
 * The landing page in one browser window. The window holds still while the page scrolls: the roller turns
 * through its 24 detents, the glow line fills, and each screen snaps in on the beat. Until it is measured,
 * and under reduced motion, the screens are a plain grid.
 */
export function RollSite({ screens }: { screens: { src: string; label: string; alt: string }[] }) {
  const outer = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(0);
  const total = screens.length;
  const active = Math.min(total - 1, Math.floor((step / 24) * total));

  useEffect(() => {
    const wrap = outer.current;
    if (!wrap) return;
    const query = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 480px)');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!query.matches) return;
      const box = wrap.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
      wrap.style.setProperty('--fill', progress.toFixed(4));
      setStep(Math.round(progress * 24));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const mode = () => { setPinned(query.matches); queue(); };
    mode();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    query.addEventListener('change', mode);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      query.removeEventListener('change', mode);
    };
  }, []);

  return (
    <div ref={outer} className="roll-site" data-pinned={pinned} style={{ '--count': total, '--at': active, '--step': step } as CSSProperties}>
      <div className="roll-site-stage">
        <div className="roll-site-window">
          <div className="roll-site-bar meta" aria-hidden="true"><span /><span /><span /><i>ROLL</i></div>
          <div className="roll-site-view">
            <div className="roll-site-track">
              {screens.map((screen) => (
                <img key={screen.src} src={`${screen.src}-960.webp`} srcSet={`${screen.src}-960.webp 960w, ${screen.src}.webp 1600w`} sizes="(max-width: 700px) 100vw, 80vw" alt={screen.alt} width={1600} height={1000} loading="lazy" decoding="async" />
              ))}
            </div>
          </div>
        </div>
        <div className="roll-site-control" aria-hidden="true">
          <RollerFace />
          <div className="roll-site-glow"><span /></div>
          <p className="meta"><span>{String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span> {screens[active].label}</p>
        </div>
      </div>
    </div>
  );
}

export type ReelItem = { src: string; srcSet: string; alt: string };

/**
 * The posters as a pinned reel: scrolling down moves them sideways. Hover tilts a
 * poster toward the pointer and quiets the rest. On phones, and under reduced
 * motion, it is a plain swipeable row with snap points.
 */
export function RollReel({ items }: { items: ReelItem[] }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const wrap = outer.current;
    const strip = track.current;
    if (!wrap || !strip) return;
    const query = window.matchMedia('(min-width: 701px) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let overflow = 0;
    const measure = () => {
      if (!query.matches) {
        setPinned(false);
        wrap.style.height = '';
        strip.style.transform = '';
        return;
      }
      setPinned(true);
      overflow = Math.max(0, strip.scrollWidth - window.innerWidth);
      wrap.style.height = `${window.innerHeight + overflow}px`;
      update();
    };
    const update = () => {
      frame = 0;
      if (!query.matches) return;
      const top = wrap.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, -top / Math.max(1, overflow)));
      strip.style.transform = `translate3d(${(-progress * overflow).toFixed(1)}px,0,0)`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    query.addEventListener('change', measure);
    const images = Array.from(strip.querySelectorAll('img'));
    images.forEach((image) => image.addEventListener('load', measure));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      query.removeEventListener('change', measure);
      images.forEach((image) => image.removeEventListener('load', measure));
    };
  }, []);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || reduceMotion()) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--rx', `${(((event.clientY - box.top) / box.height) - 0.5) * -8}deg`);
    event.currentTarget.style.setProperty('--ry', `${(((event.clientX - box.left) / box.width) - 0.5) * 10}deg`);
  };
  const rest = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.removeProperty('--rx');
    event.currentTarget.style.removeProperty('--ry');
  };

  return (
    <div ref={outer} className="roll-reel" data-pinned={pinned}>
      <div className="roll-reel-stage">
        <div ref={track} className="roll-reel-track">
          {items.map((item) => (
            <figure key={item.src} className="roll-reel-item" onPointerMove={tilt} onPointerLeave={rest}>
              <img src={item.src} srcSet={item.srcSet} sizes="(max-width: 700px) 70vw, 40vh" alt={item.alt} width={1080} height={1350} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export type ReelFilm = { src: string; poster: string; label: string };

/**
 * The After Effects films as one showreel: a large stage plays the chosen film,
 * then moves on to the next when it ends. The grid beside it picks a film.
 * Under reduced motion nothing plays on its own; the stage gets native controls.
 */
export function RollShowreel({ films }: { films: ReelFilm[] }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    if (reduceMotion()) node.controls = true;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    node.load();
    if (bar.current) bar.current.style.transform = 'scaleX(0)';
  }, [active]);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    if (visible && !reduceMotion()) void node.play().catch(() => {});
    else node.pause();
  }, [active, visible]);

  const film = films[active];
  return (
    <div className="roll-showreel">
      <div className="roll-showreel-stage">
        <video
          ref={stage}
          muted
          playsInline
          preload="metadata"
          poster={film.poster}
          aria-label={film.label}
          width={720}
          height={900}
          onEnded={() => setActive((active + 1) % films.length)}
          onTimeUpdate={(event) => {
            const node = event.currentTarget;
            if (bar.current && node.duration) bar.current.style.transform = `scaleX(${node.currentTime / node.duration})`;
          }}
        >
          <source src={film.src} type="video/mp4" />
        </video>
        <span className="roll-showreel-bar" aria-hidden="true"><span ref={bar} /></span>
      </div>
      <div className="roll-showreel-picks">
        {films.map((item, index) => (
          <button key={item.src} type="button" aria-pressed={index === active} aria-label={item.label} onClick={() => setActive(index)}>
            <img src={item.poster} alt="" width={720} height={900} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </div>
  );
}
