/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode, RefObject } from 'react';
import { umojaLockup, umojaShapes } from '@/lib/umoja-marks';
import { umojaSource } from '@/lib/umoja-source';

/*
 * Umoja's motion is about hands and room: things react to the pointer the way objects react to a hand.
 * Springs, not tilt. Shapes make room for the cursor or are drawn to it, the cursor itself carries
 * the brand's shapes, and the mark is put together by moving across it. Transitions are quick and soft.
 */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Adds `is-in` once the element is on screen, so CSS can play its entrance once. */
export function Settle({ children, className = '', as = 'div', threshold = 0.2, style }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'p' | 'figure'; threshold?: number; style?: CSSProperties }) {
  const node = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion()) { element.classList.add('is-in'); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.classList.add('is-in'); observer.disconnect(); }
    }, { threshold, rootMargin: '0px 0px -6% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  const Tag = as;
  return <Tag ref={node as never} className={className} style={style}>{children}</Tag>;
}

/** True while the element is on screen. */
function useVisible<T extends HTMLElement>(threshold = 0.4) {
  const node = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  return [node, visible] as const;
}

/** Steps through `count` states while visible and not held. */
function useAutoStep(count: number, visible: boolean, held: boolean, ms: number) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!visible || held || reduceMotion()) return;
    const timer = window.setInterval(() => setStep((value) => (value + 1) % count), ms);
    return () => window.clearInterval(timer);
  }, [count, visible, held, ms]);
  return [step, setStep] as const;
}

/**
 * A spring field. Every `selector` child of the container is pushed away from the pointer (`repel`)
 * or drawn towards it (`attract`), and springs back with a small overshoot when the pointer leaves.
 * Offsets are written as --px and --py so CSS can combine them with each item's own transform.
 */
function useSpringField(container: RefObject<HTMLElement | null>, selector: string, { mode = 'repel', reach = 220, strength = 60 }: { mode?: 'repel' | 'attract'; reach?: number; strength?: number } = {}) {
  useEffect(() => {
    const element = container.current;
    if (!element || !finePointer() || reduceMotion()) return;
    const items = Array.from(element.querySelectorAll<HTMLElement>(selector));
    const state = items.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, cx: 0, cy: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    const measure = () => items.forEach((item, index) => {
      const box = item.getBoundingClientRect();
      state[index].cx = box.left + box.width / 2 - state[index].x;
      state[index].cy = box.top + box.height / 2 - state[index].y;
    });
    const tick = () => {
      let moving = false;
      items.forEach((item, index) => {
        const s = state[index];
        let tx = 0;
        let ty = 0;
        if (pointer) {
          const dx = s.cx - pointer.x;
          const dy = s.cy - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance < reach) {
            const force = ((reach - distance) / reach) ** 1.4 * strength * (mode === 'repel' ? 1 : -0.6);
            tx = (dx / distance) * force;
            ty = (dy / distance) * force;
          }
        }
        s.vx = (s.vx + (tx - s.x) * 0.14) * 0.74;
        s.vy = (s.vy + (ty - s.y) * 0.14) * 0.74;
        s.x += s.vx;
        s.y += s.vy;
        if (Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(tx - s.x) + Math.abs(ty - s.y) > 0.1) moving = true;
        item.style.setProperty('--px', `${s.x.toFixed(2)}px`);
        item.style.setProperty('--py', `${s.y.toFixed(2)}px`);
      });
      frame = moving || pointer ? requestAnimationFrame(tick) : 0;
    };
    const move = (event: PointerEvent) => {
      if (!pointer) measure();
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => { pointer = null; if (!frame) frame = requestAnimationFrame(tick); };
    const reset = () => { if (pointer) measure(); };
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', reset, { passive: true });
    return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); window.removeEventListener('scroll', reset); cancelAnimationFrame(frame); };
  }, [container, selector, mode, reach, strength]);
}

/**
 * The cursor carries one of the five shapes: each chapter names its own with data-cursor. It follows on a
 * spring and swells over anything that can be pressed. The real cursor stays, so nothing is lost.
 */
export function UmojaCursor() {
  const node = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState('Gather');
  useEffect(() => {
    const element = node.current;
    if (!element || !finePointer() || reduceMotion()) return;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100, vx: 0, vy: 0 };
    let frame = 0;
    const tick = () => {
      current.vx = (current.vx + (target.x - current.x) * 0.2) * 0.7;
      current.vy = (current.vy + (target.y - current.y) * 0.2) * 0.7;
      current.x += current.vx;
      current.y += current.vy;
      element.style.transform = `translate3d(${current.x.toFixed(1)}px, ${current.y.toFixed(1)}px, 0)`;
      frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) + Math.abs(current.vx) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      if (current.x < -50) { current.x = event.clientX; current.y = event.clientY; }
      target.x = event.clientX;
      target.y = event.clientY;
      const hit = event.target instanceof Element ? event.target : null;
      const name = hit?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
      if (name) setShape(name);
      element.dataset.on = '';
      if (hit?.closest('a, button')) element.dataset.press = ''; else delete element.dataset.press;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => { delete element.dataset.on; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame); };
  }, []);
  const current = umojaShapes.find((item) => item.name === shape) ?? umojaShapes[2];
  return (
    <div ref={node} className="um-cursor" aria-hidden="true">
      <svg key={current.name} viewBox={current.viewBox}><path d={current.d} /></svg>
    </div>
  );
}

/** The lockup assembles: one hand, then the second turns over from it, then the name. */
export function UmojaHeroLockup() {
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing needs role="img" for its label.
    <svg className="um-lockup" viewBox={umojaLockup.viewBox} role="img" aria-label="Umoja">
      <path className="um-lockup-left" d={umojaLockup.left} />
      <path className="um-lockup-right" d={umojaLockup.right} />
      {umojaLockup.letters.map((d, index) => <path key={index} className="um-lockup-letter" d={d} style={{ '--i': index } as CSSProperties} />)}
    </svg>
  );
}

/** The five shapes, as objects, scattered around the opening. They make room for the cursor and spring back. */
export function UmojaHeroField({ items, children }: { items: { name: string; x: number; y: number; w: number; r: number }[]; children: ReactNode }) {
  const node = useRef<HTMLDivElement>(null);
  useSpringField(node, '.um-field-item', { mode: 'repel', reach: 260, strength: 90 });
  return (
    <div ref={node} className="um-field">
      {items.map((item, index) => {
        const image = umojaSource(item.name);
        return (
          <span key={item.name} className="um-field-item" style={{ '--x': `${item.x}%`, '--y': `${item.y}%`, '--w': `${item.w}%`, '--r': `${item.r}deg`, '--i': index } as CSSProperties}>
            <img src={image.small} width={image.width} height={image.height} alt="" loading="eager" decoding="async" />
          </span>
        );
      })}
      {children}
    </div>
  );
}

/** Convention, disruption, vision: the arc draws, then each idea comes in turn. */
export function UmojaModel() {
  const columns = [
    { label: 'Convention', line: 'Wellness is installed.', shape: <rect x="34" y="74" width="72" height="72" rx="2" /> },
    { label: 'Disruption', line: 'Be Still.', shape: <><path d="M70 62 L116 146 L24 146 Z" />{[-50, -25, 0, 25, 50].map((angle) => <line key={angle} x1="70" y1="48" x2="70" y2="28" transform={`rotate(${angle} 70 66)`} />)}</> },
    { label: 'Vision', line: 'Stillness, built in.', shape: <circle cx="70" cy="110" r="38" /> },
  ];
  return (
    <Settle className="um-model" threshold={0.45}>
      <svg className="um-model-arc" viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true"><path d="M100 76 Q300 -40 500 76" pathLength={1} /></svg>
      <ol>
        {columns.map((column, index) => (
          <li key={column.label} style={{ '--i': index } as CSSProperties} className={index === 1 ? 'is-key' : undefined}>
            <svg viewBox="0 0 140 160" aria-hidden="true">{column.shape}</svg>
            <p className="meta">{column.label}</p>
            <p className="um-model-line">{column.line}</p>
          </li>
        ))}
      </ol>
    </Settle>
  );
}

/**
 * “Be” stays. The second words orbit it; each leans towards the cursor, and touching one drops it into the line.
 * Left alone, the line changes by itself every few seconds.
 */
export function UmojaLivingLine({ states }: { states: { word: string; who: string }[] }) {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.4);
  const [step, setStep] = useAutoStep(states.length, visible, held, 2600);
  useSpringField(node, '.um-orbit-word', { mode: 'attract', reach: 200, strength: 40 });
  const pick = (index: number) => { setHeld(true); setStep(index); };
  return (
    <div ref={node} className="um-line" onPointerLeave={() => setHeld(false)}>
      <p className="um-line-big" aria-live="polite">
        <span>Be</span>
        <span className="um-line-slot">
          {states.map((state, index) => <span key={state.word} className="um-line-word" data-on={index === step || undefined} data-past={index === (step - 1 + states.length) % states.length || undefined} aria-hidden={index !== step}>{state.word}.</span>)}
        </span>
      </p>
      <p className="um-line-who meta" key={step}>Spoken to {states[step].who.toLowerCase()}</p>
      <ul className="um-orbit">
        {states.map((state, index) => (
          <li key={state.word} className="um-orbit-word" style={{ '--i': index } as CSSProperties}>
            <button type="button" aria-pressed={index === step} onPointerEnter={() => finePointer() && pick(index)} onFocus={() => pick(index)} onClick={() => pick(index)}>{state.word}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The symbol, put together by hand: moving across the panel from left to right turns the second hand over
 * to meet the first, then warms the heart between them. Touch and keyboard use the three steps.
 */
export function UmojaMarkBuild({ steps }: { steps: { title: string; body: string }[] }) {
  const panel = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [node, visible] = useVisible<HTMLDivElement>(0.5);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!visible || touched) return;
    const still = reduceMotion();
    const timers = [0.5, 1].map((value, index) => window.setTimeout(() => setProgress(value), still ? 0 : 500 + index * 900));
    return () => timers.forEach(window.clearTimeout);
  }, [visible, touched]);
  const scrub = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !panel.current) return;
    const box = panel.current.getBoundingClientRect();
    setTouched(true);
    setProgress(Math.min(1, Math.max(0, (event.clientX - box.left - box.width * 0.15) / (box.width * 0.7))));
  };
  const active = progress < 0.34 ? 0 : progress < 0.8 ? 1 : 2;
  return (
    <div ref={node} className="um-build" style={{ '--p': progress } as CSSProperties}>
      <div ref={panel} className="um-build-panel" onPointerMove={scrub}>
        <svg viewBox="-4 -6 99 62" aria-hidden="true">
          <circle className="um-build-heart" cx="44" cy="40" r="7" />
          <path className="um-build-left" d={umojaLockup.left} />
          <path className="um-build-right" d={umojaLockup.right} />
        </svg>
        <span className="um-build-hint meta" aria-hidden="true">Move across to build the mark</span>
        <span className="um-build-track" aria-hidden="true"><span /></span>
      </div>
      <ol className="um-build-steps">
        {steps.map((item, index) => (
          <li key={item.title}>
            <button type="button" aria-pressed={index === active} onClick={() => { setTouched(true); setProgress([0, 0.55, 1][index]); }}>
              <span className="meta">0{index + 1}</span>
              <span className="um-build-title">{item.title}</span>
              <span className="um-build-body">{item.body}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Seven colours in proportion. The ones nearest the cursor widen, like a dock, so every name can be read. */
export function UmojaPalette({ colours }: { colours: { name: string; hex: string; share: number; light?: boolean }[] }) {
  const node = useRef<HTMLUListElement>(null);
  const grow = (event: ReactPointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== 'mouse' || reduceMotion()) return;
    node.current?.querySelectorAll<HTMLElement>('li').forEach((item) => {
      const box = item.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (box.left + box.width / 2));
      item.style.setProperty('--g', Math.max(0, 1 - distance / 240).toFixed(3));
    });
  };
  const rest = () => node.current?.querySelectorAll<HTMLElement>('li').forEach((item) => item.style.setProperty('--g', '0'));
  return (
    <ul ref={node} className="um-bar" onPointerMove={grow} onPointerLeave={rest}>
      {colours.map((colour, index) => (
        <li key={colour.name} style={{ '--c': colour.hex, '--share': colour.share, '--i': index } as CSSProperties} className={colour.light ? 'is-light' : undefined}>
          <span className="um-bar-name">{colour.name}</span>
          <span className="um-bar-hex meta">{colour.hex}</span>
        </li>
      ))}
    </ul>
  );
}

/** A display line whose letters part around the cursor and spring back. */
export function UmojaType({ words }: { words: string[] }) {
  const node = useRef<HTMLParagraphElement>(null);
  useSpringField(node, '.um-char', { mode: 'repel', reach: 140, strength: 26 });
  return (
    <p ref={node} className="um-type-big" aria-label={words.join(' ')}>
      {words.map((word) => (
        <span key={word} className="um-type-word" aria-hidden="true">
          {Array.from(word).map((char, c) => <span key={c} className="um-char">{char}</span>)}
        </span>
      ))}
    </p>
  );
}

const materials = [
  { id: 'ceramic', label: 'Ceramic', note: 'Considered construction. Fine speckle, a credible glaze.' },
  { id: 'textile', label: 'Textile', note: 'Warmth. A visible weave, modest softness.' },
  { id: 'glass', label: 'Glass', note: 'Openness and depth. Thickness, edge light, refraction.' },
] as const;

/**
 * All five shapes as objects, side by side. They lean towards the cursor; the one under it comes forward.
 * The material switch changes all five at once.
 */
export function UmojaShapes() {
  const stage = useRef<HTMLDivElement>(null);
  const [material, setMaterial] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  useSpringField(stage, '.um-object', { mode: 'attract', reach: 320, strength: 60 });
  return (
    <div className="um-shapes">
      <fieldset className="um-shapes-materials"><legend className="sr-only">Material</legend>
        {materials.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={index === material} onClick={() => setMaterial(index)}>{item.label}</button>
        ))}
      </fieldset>
      <div ref={stage} className="um-shapes-stage" data-focus={focus ?? undefined} onPointerLeave={() => setFocus(null)}>
        <ul>
          {umojaShapes.map((shape, index) => {
            const image = umojaSource(`3d/${shape.name.toLowerCase()}-${materials[material].id}`);
            return (
              <li key={shape.name} className="um-object" style={{ '--i': index } as CSSProperties} data-on={focus === index || undefined} onPointerEnter={() => setFocus(index)}>
                <img key={materials[material].id} src={image.src} srcSet={image.srcSet} sizes="(max-width: 900px) 40vw, 18vw" width={image.width} height={image.height} alt={`${shape.name}, in ${materials[material].label.toLowerCase()}.`} decoding="async" />
                <span className="um-object-name">{shape.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="um-shapes-note meta" key={material}>{materials[material].note}</p>
    </div>
  );
}

/** Three badges that turn with the cursor as it crosses them, each at its own rate. */
export function UmojaBadges({ items, caption }: { items: { name: string; alt: string }[]; caption: string }) {
  const node = useRef<HTMLDivElement>(null);
  const turn = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || reduceMotion() || !node.current) return;
    const box = node.current.getBoundingClientRect();
    node.current.style.setProperty('--mx', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
  };
  return (
    <Settle className="grid-12 um-badges">
      <div ref={node} className="um-badges-row" onPointerMove={turn} onPointerLeave={() => node.current?.style.setProperty('--mx', '0')}>
        {items.map((item, index) => {
          const image = umojaSource(item.name);
          return <figure key={item.name} style={{ '--i': index } as CSSProperties}><img src={image.src} srcSet={image.srcSet} sizes="(max-width: 700px) 30vw, 14vw" width={image.width} height={image.height} alt={item.alt} loading="lazy" decoding="async" /></figure>;
        })}
      </div>
      <p className="meta">{caption}</p>
    </Settle>
  );
}

/** A deck that fans open as the cursor moves across it. Click to bring the next slide to the top. */
export function UmojaDeck({ slides }: { slides: { name: string; alt: string }[] }) {
  const [step, setStep] = useState(0);
  const node = useRef<HTMLButtonElement>(null);
  const fan = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse' || reduceMotion() || !node.current) return;
    const box = node.current.getBoundingClientRect();
    node.current.style.setProperty('--fan', ((event.clientX - box.left) / box.width).toFixed(3));
  };
  return (
    <div className="um-deck">
      <button ref={node} type="button" className="um-deck-stack" aria-label={`Presentation system, slide ${step + 1} of ${slides.length}. Show the next slide.`} onPointerMove={fan} onPointerLeave={() => node.current?.style.setProperty('--fan', '0')} onClick={() => setStep((step + 1) % slides.length)}>
        {slides.map((slide, index) => {
          const depth = (index - step + slides.length) % slides.length;
          const image = umojaSource(slide.name);
          return <img key={slide.name} src={image.src} srcSet={image.srcSet} sizes="(max-width: 900px) 90vw, 50vw" width={image.width} height={image.height} alt={depth === 0 ? slide.alt : ''} style={{ '--d': depth } as CSSProperties} loading="lazy" decoding="async" />;
        })}
      </button>
    </div>
  );
}

/**
 * Posters in a fan. Moving the cursor along it brings each poster forward in turn; left alone, it moves on
 * by itself. Each poster is also a button for keyboard and touch.
 */
export function UmojaPosters({ items }: { items: { name: string; alt: string }[] }) {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.35);
  const [step, setStep] = useAutoStep(items.length, visible, held, 2800);
  const count = items.length;
  const scrub = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !node.current) return;
    const box = node.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    setHeld(true);
    setStep(Math.min(count - 1, Math.max(0, Math.floor(x * count))));
  };
  return (
    <div ref={node} className="um-posters" onPointerMove={scrub} onPointerLeave={() => setHeld(false)}>
      <ul>
        {items.map((item, index) => {
          const offset = index - step;
          const image = umojaSource(item.name);
          const near = Math.abs(offset) <= 3;
          return (
            <li key={item.name} style={{ '--o': offset, '--a': Math.abs(offset) } as CSSProperties} data-front={offset === 0 || undefined} aria-hidden={!near || undefined}>
              <button type="button" tabIndex={near ? 0 : -1} aria-label={offset === 0 ? item.alt : `Bring forward: ${item.alt}`} onClick={() => { setHeld(true); setStep(index); }}>
                <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 700px) 60vw, 24vw" alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="um-posters-ticks" aria-hidden="true">{items.map((item, index) => <span key={item.name} data-on={index === step || undefined} />)}</div>
    </div>
  );
}
