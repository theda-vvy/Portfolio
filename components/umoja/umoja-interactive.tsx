/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { umojaLockup, umojaShapes } from '@/lib/umoja-marks';
import { umojaSource } from '@/lib/umoja-source';

/*
 * Umoja is presented quietly: a few large images, generous space, and cursor work that reveals something
 * real about the system each time (a colour swap, a part of the mark, a material, an application) rather
 * than decoration. Movement is short and eased; everything has a still version under reduced motion.
 */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Adds `is-in` once the element is on screen, so CSS can play its entrance once. */
export function Reveal({ children, className = '', as = 'div', threshold = 0.2, style }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'p' | 'figure' | 'header'; threshold?: number; style?: CSSProperties }) {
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

/** Follows the pointer inside `element` with a little easing, writing --lx/--ly in px. Returns a cleanup. */
function follow(element: HTMLElement) {
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let frame = 0;
  let started = false;
  const tick = () => {
    current.x += (target.x - current.x) * 0.22;
    current.y += (target.y - current.y) * 0.22;
    element.style.setProperty('--lx', `${current.x.toFixed(1)}px`);
    element.style.setProperty('--ly', `${current.y.toFixed(1)}px`);
    frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.3 ? requestAnimationFrame(tick) : 0;
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const box = element.getBoundingClientRect();
    target.x = event.clientX - box.left;
    target.y = event.clientY - box.top;
    if (!started) { current.x = target.x; current.y = target.y; started = true; }
    element.dataset.hover = '';
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const leave = () => { delete element.dataset.hover; started = false; };
  element.addEventListener('pointermove', move);
  element.addEventListener('pointerleave', leave);
  return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame); };
}

/** The lockup: one hand, the second turns over from it, then the name. */
export function UmojaLockup() {
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing needs role="img" for its label.
    <svg className="um-lockup" viewBox={umojaLockup.viewBox} role="img" aria-label="Umoja">
      <path className="um-lockup-left" d={umojaLockup.left} />
      <path className="um-lockup-right" d={umojaLockup.right} />
      {umojaLockup.letters.map((d, index) => <path key={index} className="um-lockup-letter" d={d} style={{ '--i': index } as CSSProperties} />)}
    </svg>
  );
}

/** Two takes of one composition. A round lens follows the cursor and shows the second one through it. */
export function UmojaLens({ base, alt, label }: { base: { name: string; alt: string }; alt: { name: string }; label: string }) {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element || !finePointer() || reduceMotion()) return;
    return follow(element);
  }, []);
  const a = umojaSource(base.name);
  const b = umojaSource(alt.name);
  return (
    <div ref={node} className="um-lens">
      <img src={a.src} srcSet={a.srcSet} sizes="(max-width: 900px) 100vw, 45vw" width={a.width} height={a.height} alt={base.alt} fetchPriority="high" decoding="async" />
      <img className="um-lens-alt" src={b.src} srcSet={b.srcSet} sizes="(max-width: 900px) 100vw, 45vw" width={b.width} height={b.height} alt="" aria-hidden="true" decoding="async" />
      <span className="um-lens-label meta" aria-hidden="true">{label}</span>
    </div>
  );
}

/** The mark in its three parts. Pointing at a part, or at its line in the list, picks it out. */
export function UmojaMarkParts({ parts }: { parts: { id: 'left' | 'right' | 'heart'; title: string; body: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="um-parts" data-active={active ?? undefined} onPointerLeave={() => setActive(null)}>
      <div className="um-parts-figure">
        <svg viewBox="-4 -6 99 62" aria-hidden="true">
          <circle className="um-part um-part-heart" cx="44" cy="40" r="7" onPointerEnter={() => setActive('heart')} />
          <path className="um-part um-part-left" d={umojaLockup.left} onPointerEnter={() => setActive('left')} />
          <path className="um-part um-part-right" d={umojaLockup.right} onPointerEnter={() => setActive('right')} />
        </svg>
      </div>
      <ol className="um-parts-list">
        {parts.map((part, index) => (
          <li key={part.id}>
            <button type="button" aria-pressed={active === part.id} onPointerEnter={() => setActive(part.id)} onFocus={() => setActive(part.id)} onBlur={() => setActive(null)} onClick={() => setActive(active === part.id ? null : part.id)}>
              <span className="meta">0{index + 1}</span>
              <span className="um-parts-title">{part.title}</span>
              <span className="um-parts-body">{part.body}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The palette as a list. Pointing at a colour turns the whole section to it, with its own ink. */
export function UmojaColour({ colours, children }: { colours: { name: string; hex: string; role: string; share: number; ink: string }[]; children: ReactNode }) {
  const [active, setActive] = useState<number | null>(null);
  const colour = active === null ? null : colours[active];
  return (
    <section className="um-section um-colour" aria-labelledby="um-colour" style={colour ? { '--ground': colour.hex, '--ink': colour.ink } as CSSProperties : undefined} onPointerLeave={() => setActive(null)}>
      {children}
      <div className="grid-12 um-colour-body">
        <div className="um-colour-bar" aria-hidden="true">
          {colours.map((item, index) => <span key={item.name} style={{ '--c': item.hex, flexGrow: item.share } as CSSProperties} data-on={active === index || undefined} />)}
        </div>
        <ul className="um-colour-list">
          {colours.map((item, index) => (
            <li key={item.name}>
              <button type="button" aria-pressed={active === index} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(active === index ? null : index)}>
                <span className="um-colour-chip" style={{ '--c': item.hex } as CSSProperties} aria-hidden="true" />
                <span className="um-colour-name">{item.name}</span>
                <span className="meta">{item.role}</span>
                <span className="meta">{item.hex}</span>
                <span className="meta um-colour-share">{item.share}%</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** “Be” stays; the second word follows whoever is listening. Pointing at a listener changes it. */
export function UmojaVoice({ states }: { states: { word: string; who: string }[] }) {
  const [step, setStep] = useState(0);
  return (
    <div className="um-voice">
      <p className="um-voice-line" aria-live="polite">
        <span>Be</span>{' '}
        <span className="um-voice-slot">
          {states.map((state, index) => <span key={state.word} data-on={index === step || undefined} data-before={index < step || undefined} aria-hidden={index !== step}>{state.word}.</span>)}
        </span>
      </p>
      <ul className="um-voice-list">
        {states.map((state, index) => (
          <li key={state.word}>
            <button type="button" aria-pressed={index === step} onPointerEnter={() => setStep(index)} onFocus={() => setStep(index)} onClick={() => setStep(index)}>
              <span>{state.who}</span><span className="meta">Be {state.word}.</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const materials = ['ceramic', 'textile', 'glass'] as const;

/**
 * The five shapes, one card each. Moving across a card turns it through the three materials, left to right.
 * A tap or a key press steps through them.
 */
export function UmojaMaterials() {
  const [picked, setPicked] = useState<number[]>(umojaShapes.map(() => 0));
  const set = (index: number, material: number) => setPicked((list) => list.map((value, i) => (i === index ? material : value)));
  const scrub = (index: number) => (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    set(index, Math.min(2, Math.max(0, Math.floor(((event.clientX - box.left) / box.width) * 3))));
  };
  return (
    <ul className="um-materials">
      {umojaShapes.map((shape, index) => (
        <li key={shape.name}>
          <button type="button" aria-label={`${shape.name}, shown in ${materials[picked[index]]}. Show the next material.`} onPointerMove={scrub(index)} onClick={() => set(index, (picked[index] + 1) % 3)}>
            <span className="um-materials-stage">
              {materials.map((material, m) => {
                const image = umojaSource(`3d/${shape.name.toLowerCase()}-${material}`);
                return <img key={material} src={image.small} width={image.width} height={image.height} alt="" data-on={picked[index] === m || undefined} loading="lazy" decoding="async" />;
              })}
            </span>
            <span className="um-materials-name">{shape.name}</span>
            <span className="um-materials-ticks meta" aria-hidden="true">{materials.map((material, m) => <span key={material} data-on={picked[index] === m || undefined}>{material}</span>)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/**
 * The work in one sideways row, grouped by where it is used. Drag with the mouse, scroll, or use the keyboard.
 * A counter and a hairline under the row say where you are; a small label rides with the cursor.
 */
export function UmojaGallery({ items }: { items: { group?: string; name: string; alt: string; caption: string }[] }) {
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const row = track.current;
    if (!row) return;
    const figures = Array.from(row.querySelectorAll<HTMLElement>('figure'));
    const update = () => {
      const max = Math.max(1, row.scrollWidth - row.clientWidth);
      frame.current?.style.setProperty('--seen', (row.scrollLeft / max).toFixed(4));
      const edge = row.getBoundingClientRect().left + row.clientWidth * 0.25;
      let index = 0;
      figures.forEach((figure, i) => { if (figure.getBoundingClientRect().left <= edge) index = i; });
      setAt(row.scrollLeft >= max - 2 ? figures.length - 1 : index);
    };
    const first = requestAnimationFrame(update);
    row.addEventListener('scroll', update, { passive: true });
    return () => { cancelAnimationFrame(first); row.removeEventListener('scroll', update); };
  }, []);
  useEffect(() => {
    const element = frame.current;
    const row = track.current;
    if (!element || !row || !finePointer()) return;
    const stop = reduceMotion() ? () => {} : follow(element);
    let start: { x: number; left: number } | null = null;
    let velocity = 0;
    let last = 0;
    let glide = 0;
    const down = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !row.contains(event.target as Node)) return;
      cancelAnimationFrame(glide);
      start = { x: event.clientX, left: row.scrollLeft };
      last = event.clientX;
      velocity = 0;
      element.dataset.drag = '';
    };
    const move = (event: PointerEvent) => {
      if (!start) return;
      event.preventDefault();
      row.scrollLeft = start.left - (event.clientX - start.x);
      velocity = event.clientX - last;
      last = event.clientX;
    };
    const up = () => {
      if (!start) return;
      start = null;
      delete element.dataset.drag;
      if (reduceMotion()) return;
      const coast = () => {
        velocity *= 0.92;
        row.scrollLeft -= velocity;
        if (Math.abs(velocity) > 0.4) glide = requestAnimationFrame(coast);
      };
      glide = requestAnimationFrame(coast);
    };
    element.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => { stop(); element.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); cancelAnimationFrame(glide); };
  }, []);
  const pad = (value: number) => String(value).padStart(2, '0');
  return (
    <div ref={frame} className="um-gallery">
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- A scrolling region must be reachable by keyboard. */}
      <section ref={track} className="um-gallery-track" tabIndex={0} aria-label="Applications, scrolls sideways">
        {items.map((item, index) => {
          const image = umojaSource(item.name);
          return (
            <figure key={item.name} data-group={item.group ? '' : undefined} data-on={index === at || undefined}>
              <p className="um-gallery-group meta" aria-hidden={!item.group || undefined}>{item.group ?? '\u00a0'}</p>
              <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 700px) 80vw, 40vw" width={image.width} height={image.height} alt={item.alt} loading="lazy" decoding="async" draggable={false} />
              <figcaption className="meta"><span>{pad(index + 1)}</span>{item.caption}</figcaption>
            </figure>
          );
        })}
      </section>
      <div className="grid-12 um-gallery-foot" aria-hidden="true">
        <span className="meta um-gallery-count">{pad(at + 1)} / {pad(items.length)}</span>
        <span className="um-gallery-line"><span /></span>
        <span className="meta um-gallery-hint">Drag or scroll</span>
      </div>
      <span className="um-gallery-cursor" aria-hidden="true">Drag</span>
    </div>
  );
}
