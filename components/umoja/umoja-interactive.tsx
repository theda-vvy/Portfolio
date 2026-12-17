/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { umojaLockup, umojaShapes } from '@/lib/umoja-marks';
import { umojaSource } from '@/lib/umoja-source';
import { SchleppPointer as Pointer, SchleppReveal as Reveal } from '@/components/schlepp/schlepp-interactive';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** True while the element is on screen. Used to run the self-playing pieces only when someone can see them. */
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

/** Steps through `count` states every `ms` while visible and not held. */
function useAutoStep(count: number, ms: number, visible: boolean, held: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!visible || held || reduceMotion()) return;
    const timer = window.setInterval(() => setStep((value) => (value + 1) % count), ms);
    return () => window.clearInterval(timer);
  }, [count, ms, visible, held]);
  return [step, setStep] as const;
}

/** Writes how far the element has travelled through the viewport as --p (0 → 1). */
function useScrollProgress<T extends HTMLElement>() {
  const node = useRef<T>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion()) { element.style.setProperty('--p', '0.5'); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const vh = window.innerHeight;
      element.style.setProperty('--p', Math.min(1, Math.max(0, (vh - box.top) / (vh + box.height))).toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return node;
}

/** The lockup assembles: one hand, then the second unfolds from it like a page turning, then the name. */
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

/** Hero image that settles as the page scrolls past it and leans a little towards the pointer. */
export function UmojaHeroImage({ children }: { children: ReactNode }) {
  const node = useScrollProgress<HTMLDivElement>();
  return <div ref={node} className="um-hero-image"><Pointer className="um-hero-frame">{children}</Pointer></div>;
}

/** Convention, disruption, vision: the arc draws, then each shape lands in turn. */
export function UmojaModel() {
  const columns = [
    { label: 'Convention', line: 'Wellness is installed.', shape: <rect x="34" y="74" width="72" height="72" rx="2" /> },
    { label: 'Disruption', line: 'Be Still.', shape: <><path d="M70 62 L116 146 L24 146 Z" />{[-50, -25, 0, 25, 50].map((angle) => <line key={angle} x1="70" y1="48" x2="70" y2="28" transform={`rotate(${angle} 70 66)`} />)}</> },
    { label: 'Vision', line: 'Stillness, built in.', shape: <circle cx="70" cy="110" r="38" /> },
  ];
  return (
    <Reveal className="um-model" threshold={0.45}>
      <svg className="um-model-arc" viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M100 76 Q300 -40 500 76" pathLength={1} />
      </svg>
      <ol>
        {columns.map((column, index) => (
          <li key={column.label} style={{ '--i': index } as CSSProperties} className={index === 1 ? 'is-key' : undefined}>
            <svg viewBox="0 0 140 160" aria-hidden="true">{column.shape}</svg>
            <p className="meta">{column.label}</p>
            <p className="um-model-line">{column.line}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

/** “Be” stays; the state changes with who is being spoken to. */
export function UmojaLivingLine({ states }: { states: { word: string; who: string }[] }) {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.4);
  const [step, setStep] = useAutoStep(states.length, 1900, visible, held);
  return (
    <div ref={node} className="um-line" onPointerLeave={() => setHeld(false)}>
      <p className="um-line-big" aria-live="polite">
        <span>Be</span>
        <span className="um-line-slot">
          {states.map((state, index) => <span key={state.word} className="um-line-word" data-on={index === step || undefined} aria-hidden={index !== step}>{state.word}.</span>)}
        </span>
      </p>
      <ul className="um-line-list">
        {states.map((state, index) => (
          <li key={state.word}>
            <button type="button" aria-pressed={index === step} onPointerEnter={() => { if (finePointer()) { setHeld(true); setStep(index); } }} onFocus={() => { setHeld(true); setStep(index); }} onClick={() => { setHeld(true); setStep(index); }}>
              <span className="um-line-name">Be {state.word}.</span>
              <span className="meta">{state.who}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The symbol, in the guide's three steps. It plays on its own; the steps can be picked. */
export function UmojaMarkSteps({ steps }: { steps: { title: string; body: string }[] }) {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.45);
  const [step, setStep] = useAutoStep(steps.length, 2800, visible, held);
  return (
    <div ref={node} className="um-steps" data-step={step}>
      <Pointer className="um-steps-panel">
        <svg viewBox="-4 -6 99 62" aria-hidden="true">
          <circle className="um-steps-heart" cx="44" cy="40" r="7" />
          <path className="um-steps-left" d={umojaLockup.left} />
          <path className="um-steps-right" d={umojaLockup.right} />
          <line className="um-steps-axis" x1="45.5" y1="-4" x2="45.5" y2="54" />
        </svg>
      </Pointer>
      <ol className="um-steps-list" onPointerLeave={() => setHeld(false)}>
        {steps.map((item, index) => (
          <li key={item.title}>
            <button type="button" aria-pressed={index === step} onPointerEnter={() => { if (finePointer()) { setHeld(true); setStep(index); } }} onFocus={() => { setHeld(true); setStep(index); }} onClick={() => { setHeld(true); setStep(index); }}>
              <span className="meta">0{index + 1}</span>
              <span className="um-steps-title">{item.title}</span>
              <span className="um-steps-body">{item.body}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

const materials = [
  { id: 'ceramic', label: 'Ceramic', note: 'Considered construction. Fine speckle, a credible glaze.' },
  { id: 'textile', label: 'Textile', note: 'Warmth. A visible weave, modest softness.' },
  { id: 'glass', label: 'Glass', note: 'Openness and depth. Thickness, edge light, refraction.' },
] as const;

/**
 * Five flat shapes, three materials. The chosen shape rises off the page as an object; the pointer turns it.
 * Untouched, it walks through the shapes and changes material as it goes.
 */
export function UmojaShapes() {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.35);
  const [tick] = useAutoStep(umojaShapes.length * materials.length, 2600, visible, held);
  const [pick, setPick] = useState<{ shape: number; material: number } | null>(null);
  const shape = pick ? pick.shape : tick % umojaShapes.length;
  const material = pick ? pick.material : Math.floor(tick / umojaShapes.length) % materials.length;
  const choose = (next: { shape?: number; material?: number }) => {
    setHeld(true);
    setPick({ shape: next.shape ?? shape, material: next.material ?? material });
  };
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
      <Pointer className="um-shapes-stage">
        <img key={name} className="um-shapes-object" src={image.src} srcSet={image.srcSet} sizes="(max-width: 900px) 80vw, 40vw" width={image.width} height={image.height} alt={`${current.name}, one of Umoja's five core shapes, rendered in ${materials[material].label.toLowerCase()}.`} decoding="async" />
        <span className="um-shapes-shadow" aria-hidden="true" />
        <fieldset className="um-shapes-materials"><legend className="sr-only">Material</legend>
          {materials.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === material} onClick={() => choose({ material: index })}>{item.label}</button>
          ))}
        </fieldset>
        <p className="um-shapes-note meta">{materials[material].note}</p>
      </Pointer>
    </div>
  );
}

/** A deck of slides that deals itself. Click, or the arrow keys, to deal the next one. */
export function UmojaDeck({ slides }: { slides: { name: string; alt: string }[] }) {
  const [held, setHeld] = useState(false);
  const [node, visible] = useVisible<HTMLDivElement>(0.4);
  const [step, setStep] = useAutoStep(slides.length, 2600, visible, held);
  return (
    <div ref={node} className="um-deck">
      <button type="button" className="um-deck-stack" aria-label={`Presentation system, slide ${step + 1} of ${slides.length}. Show the next slide.`} onClick={() => { setHeld(true); setStep((step + 1) % slides.length); }}>
        {slides.map((slide, index) => {
          const depth = (index - step + slides.length) % slides.length;
          const image = umojaSource(slide.name);
          return <img key={slide.name} src={image.src} srcSet={image.srcSet} sizes="(max-width: 900px) 90vw, 50vw" width={image.width} height={image.height} alt={depth === 0 ? slide.alt : ''} style={{ '--d': depth } as CSSProperties} loading="lazy" decoding="async" />;
        })}
      </button>
      <ol className="um-deck-dots" aria-hidden="true">{slides.map((slide, index) => <li key={slide.name} data-on={index === step || undefined} />)}</ol>
    </div>
  );
}

/** A slow row that drifts past and stops under the pointer. */
export function UmojaDrift({ items }: { items: { name: string; alt: string }[] }) {
  const row = (hidden: boolean) => (
    <ul className="um-drift-row" aria-hidden={hidden || undefined}>
      {items.map((item) => {
        const image = umojaSource(item.name);
        return <li key={item.name}><img src={image.src} srcSet={image.srcSet} sizes="(max-width: 700px) 62vw, 22vw" alt={hidden ? '' : item.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /></li>;
      })}
    </ul>
  );
  return <div className="um-drift">{row(false)}{row(true)}</div>;
}

/** Objects at different depths that bob on their own and part around the pointer. */
export function UmojaFloat({ items, children }: { items: { name: string; x: number; y: number; w: number; d: number; r: number }[]; children: ReactNode }) {
  return (
    <Pointer className="um-float">
      {items.map((item, index) => {
        const image = umojaSource(item.name);
        return <img key={item.name} src={image.small} width={image.width} height={image.height} alt="" aria-hidden="true" loading="lazy" decoding="async" style={{ '--x': `${item.x}%`, '--y': `${item.y}%`, '--w': `${item.w}%`, '--d': item.d, '--r': `${item.r}deg`, '--i': index } as CSSProperties} />;
      })}
      <div className="um-float-copy">{children}</div>
    </Pointer>
  );
}
