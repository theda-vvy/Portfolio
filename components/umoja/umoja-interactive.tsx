/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { umojaLockup, umojaShapes } from '@/lib/umoja-marks';
import { umojaSource } from '@/lib/umoja-source';

/*
 * Umoja's motion is breath, not mechanism. Things settle out of soft focus instead of sliding in,
 * images open through the brand's own Gather shape, the self-playing pieces keep a four-second
 * breath, and the pointer is met with warmth and room rather than tilt.
 */

const BREATH = 4000;
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Adds `is-in` once the element is on screen, so CSS can let it settle once. */
export function Settle({ children, className = '', as = 'div', threshold = 0.25, style }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'p' | 'figure'; threshold?: number; style?: CSSProperties }) {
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

/** Steps through `count` states, one per breath, while visible and not held. */
function useBreathStep(count: number, visible: boolean, held: boolean, ms = BREATH) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!visible || held || reduceMotion()) return;
    const timer = window.setInterval(() => setStep((value) => (value + 1) % count), ms);
    return () => window.clearInterval(timer);
  }, [count, visible, held, ms]);
  return [step, setStep] as const;
}

/**
 * A warm, soft light that trails the pointer like a candle carried through the page.
 * It shows on the dark grounds and all but disappears on the light ones.
 */
export function UmojaGlow() {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element || !finePointer() || reduceMotion()) return;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let started = false;
    let frame = 0;
    const tick = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      element.style.transform = `translate3d(${current.x.toFixed(1)}px, ${current.y.toFixed(1)}px, 0)`;
      frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (event: PointerEvent) => {
      if (!started) { current.x = event.clientX; current.y = event.clientY; started = true; }
      target.x = event.clientX;
      target.y = event.clientY;
      element.dataset.on = '';
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => { delete element.dataset.on; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame); };
  }, []);
  return <div ref={node} className="um-glow" aria-hidden="true" />;
}

/** The lockup assembles: one hand, then the second turns over from it, then the name comes into focus. */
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

/** Convention, disruption, vision: the arc draws, then each idea settles in turn. */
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
 * “Be” stays. Behind it a circle breathes in for two seconds and out for two; the second word changes on each
 * out-breath. Pick a word to hold it there.
 */
export function UmojaLivingLine({ states }: { states: { word: string; who: string }[] }) {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.4);
  const [step, setStep] = useBreathStep(states.length, visible, held);
  const pick = (index: number) => { setHeld(true); setStep(index); };
  return (
    <div ref={node} className="um-line" data-held={held || undefined}>
      <div className="um-line-stage">
        <span className="um-line-breath" aria-hidden="true" />
        <p className="um-line-big" aria-live="polite">
          <span>Be</span>
          <span className="um-line-slot">
            {states.map((state, index) => <span key={state.word} className="um-line-word" data-on={index === step || undefined} aria-hidden={index !== step}>{state.word}.</span>)}
          </span>
        </p>
        <p className="um-line-who meta" key={step}>Spoken to {states[step].who.toLowerCase()}</p>
      </div>
      <ul className="um-line-picks" onPointerLeave={() => setHeld(false)}>
        {states.map((state, index) => (
          <li key={state.word}>
            <button type="button" aria-pressed={index === step} onPointerEnter={() => finePointer() && pick(index)} onFocus={() => pick(index)} onClick={() => pick(index)}>{state.word}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Writes how far a tall section has been scrolled through while its panel is held in place, as --p (0 → 1). */
function usePinnedProgress<T extends HTMLElement>() {
  const node = useRef<T>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion()) { element.style.setProperty('--p', '1'); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const p = -box.top / Math.max(1, box.height - window.innerHeight);
      element.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return node;
}

/**
 * The symbol, held still while you scroll: one open hand, then the second turns over to meet it,
 * then the heart between them warms. Scrolling is the only thing that moves it.
 */
export function UmojaMarkHeld({ steps }: { steps: { title: string; body: string }[] }) {
  const node = usePinnedProgress<HTMLDivElement>();
  return (
    <div ref={node} className="um-held">
      <div className="um-held-sticky">
        <div className="um-held-panel">
          <svg viewBox="-4 -6 99 62" aria-hidden="true">
            <circle className="um-held-heart" cx="44" cy="40" r="7" />
            <path className="um-held-left" d={umojaLockup.left} />
            <path className="um-held-right" d={umojaLockup.right} />
          </svg>
        </div>
        <ol className="um-held-text">
          {steps.map((item, index) => (
            <li key={item.title} style={{ '--i': index } as CSSProperties}>
              <span className="meta">0{index + 1}</span>
              <p className="um-held-title">{item.title}</p>
              <p className="um-held-body">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const materials = [
  { id: 'ceramic', label: 'Ceramic', note: 'Considered construction. Fine speckle, a credible glaze.' },
  { id: 'textile', label: 'Textile', note: 'Warmth. A visible weave, modest softness.' },
  { id: 'glass', label: 'Glass', note: 'Openness and depth. Thickness, edge light, refraction.' },
] as const;

/**
 * Five flat shapes, three materials. The chosen shape comes down out of soft focus and rests, rising and
 * falling with a slow breath. The pointer doesn't tilt it; the object leans a little away, giving room.
 */
export function UmojaShapes() {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.35);
  const [tick] = useBreathStep(umojaShapes.length * materials.length, visible, held);
  const [pick, setPick] = useState<{ shape: number; material: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shape = pick ? pick.shape : tick % umojaShapes.length;
  const material = pick ? pick.material : Math.floor(tick / umojaShapes.length) % materials.length;
  const choose = (next: { shape?: number; material?: number }) => {
    setHeld(true);
    setPick({ shape: next.shape ?? shape, material: next.material ?? material });
  };
  const lean = (event: ReactPointerEvent<HTMLDivElement>) => {
    const element = stage.current;
    if (!element || event.pointerType !== 'mouse' || reduceMotion()) return;
    const box = element.getBoundingClientRect();
    element.style.setProperty('--lx', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    element.style.setProperty('--ly', (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };
  const rest = () => { stage.current?.style.setProperty('--lx', '0'); stage.current?.style.setProperty('--ly', '0'); };
  const current = umojaShapes[shape];
  const name = `3d/${current.name.toLowerCase()}-${materials[material].id}`;
  const image = umojaSource(name);
  return (
    <div ref={node} className="um-shapes">
      <fieldset className="um-shapes-flat"><legend className="sr-only">The five core shapes</legend>
        {umojaShapes.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={index === shape} onClick={() => choose({ shape: index })} onPointerEnter={() => finePointer() && choose({ shape: index })} onFocus={() => choose({ shape: index })}>
            {/* Deep Olive would vanish on the olive ground, so Connect takes Sage here. */}
            <svg viewBox={item.viewBox} aria-hidden="true"><path d={item.d} fill={item.fill === '#3B4A2F' ? '#A2B09A' : item.fill} /></svg>
            <span className="um-shapes-name">{item.name}</span>
          </button>
        ))}
      </fieldset>
      <div ref={stage} className="um-shapes-stage" onPointerMove={lean} onPointerLeave={rest}>
        <div className="um-shapes-lean">
          <img key={name} className="um-shapes-object" src={image.src} srcSet={image.srcSet} sizes="(max-width: 900px) 80vw, 40vw" width={image.width} height={image.height} alt={`${current.name}, one of Umoja's five core shapes, rendered in ${materials[material].label.toLowerCase()}.`} decoding="async" />
        </div>
        <span className="um-shapes-shadow" aria-hidden="true" />
        <fieldset className="um-shapes-materials"><legend className="sr-only">Material</legend>
          {materials.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === material} onClick={() => choose({ material: index })}>{item.label}</button>
          ))}
        </fieldset>
        <p className="um-shapes-note meta" key={material}>{materials[material].note}</p>
      </div>
    </div>
  );
}

/** A deck of slides that deals itself, one per breath. Click to deal the next one. */
export function UmojaDeck({ slides }: { slides: { name: string; alt: string }[] }) {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.4);
  const [step, setStep] = useBreathStep(slides.length, visible, held);
  return (
    <div ref={node} className="um-deck">
      <button type="button" className="um-deck-stack" aria-label={`Presentation system, slide ${step + 1} of ${slides.length}. Show the next slide.`} onClick={() => { setHeld(true); setStep((step + 1) % slides.length); }}>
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
 * Posters in a slow arc: one held in front, its neighbours resting either side.
 * It moves on with each breath; a neighbour can be brought forward by hand.
 */
export function UmojaPosters({ items }: { items: { name: string; alt: string }[] }) {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.35);
  const [step, setStep] = useBreathStep(items.length, visible, held);
  const count = items.length;
  return (
    <div ref={node} className="um-posters" onPointerEnter={() => finePointer() && setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <ul>
        {items.map((item, index) => {
          let offset = index - step;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const image = umojaSource(item.name);
          const near = Math.abs(offset) <= 2;
          return (
            <li key={item.name} style={{ '--o': offset, '--a': Math.abs(offset) } as CSSProperties} data-front={offset === 0 || undefined} aria-hidden={!near || undefined}>
              <button type="button" tabIndex={near ? 0 : -1} aria-label={offset === 0 ? item.alt : `Bring forward: ${item.alt}`} onClick={() => { setHeld(true); setStep(index); }}>
                <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 700px) 60vw, 26vw" alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Objects resting at different depths around a line. Each breathes on its own; when the pointer comes
 * close, it eases away to make room, then drifts back once the pointer leaves.
 */
export function UmojaFloat({ items, children }: { items: { name: string; x: number; y: number; w: number; r: number }[]; children: ReactNode }) {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element || !finePointer() || reduceMotion()) return;
    const objects = Array.from(element.querySelectorAll<HTMLElement>('.um-float-item'));
    const state = objects.map(() => ({ x: 0, y: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    const tick = () => {
      let moving = false;
      objects.forEach((object, index) => {
        const s = state[index];
        let tx = 0;
        let ty = 0;
        if (pointer) {
          const box = object.getBoundingClientRect();
          const dx = box.left + box.width / 2 - s.x - pointer.x;
          const dy = box.top + box.height / 2 - s.y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          const reach = Math.max(220, box.width * 1.4);
          if (distance < reach) {
            const push = ((reach - distance) / reach) * 70;
            tx = (dx / distance) * push;
            ty = (dy / distance) * push;
          }
        }
        s.x += (tx - s.x) * 0.045;
        s.y += (ty - s.y) * 0.045;
        if (Math.abs(tx - s.x) + Math.abs(ty - s.y) > 0.2) moving = true;
        object.style.setProperty('--px', `${s.x.toFixed(2)}px`);
        object.style.setProperty('--py', `${s.y.toFixed(2)}px`);
      });
      frame = moving || pointer ? requestAnimationFrame(tick) : 0;
    };
    const move = (event: PointerEvent) => { pointer = { x: event.clientX, y: event.clientY }; if (!frame) frame = requestAnimationFrame(tick); };
    const leave = () => { pointer = null; if (!frame) frame = requestAnimationFrame(tick); };
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div ref={node} className="um-float">
      {items.map((item, index) => {
        const image = umojaSource(item.name);
        return (
          <span key={item.name} className="um-float-item" style={{ '--x': `${item.x}%`, '--y': `${item.y}%`, '--w': `${item.w}%`, '--r': `${item.r}deg`, '--i': index } as CSSProperties}>
            <img src={image.small} width={image.width} height={image.height} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          </span>
        );
      })}
      <div className="um-float-copy">{children}</div>
    </div>
  );
}
