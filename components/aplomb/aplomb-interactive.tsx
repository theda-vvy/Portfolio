/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export type Still = { src: string; srcSet?: string; width: number; height: number; alt: string };

function Img({ still, sizes = '100vw', className, eager = false }: { still: Still; sizes?: string; className?: string; eager?: boolean }) {
  return <img className={className} src={still.src} srcSet={still.srcSet} sizes={still.srcSet ? sizes : undefined} alt={still.alt} width={still.width} height={still.height} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

/** A seamless loop that plays only while it is on screen. Under reduced motion it stays on its poster. */
export function AplombLoop({ src, poster, label, width = 1280, height = 720, className = '', eager = false }: { src: string; poster: string; label: string; width?: number; height?: number; className?: string; eager?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = video.current;
    if (!node || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void node.play().catch(() => {});
      else node.pause();
    }, { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <video ref={video} className={`ap-loop ${className}`} muted loop playsInline preload={eager ? 'auto' : 'none'} poster={poster} aria-label={label} width={width} height={height}>
      <source src={src} type="video/mp4" />
    </video>
  );
}

/** Two images in one frame; drag the handle, or use the arrow keys, to wipe from one to the other. */
export function AplombCompare({ before, after, beforeLabel, afterLabel, label, sizes, className = '' }: { before: Still; after: Still; beforeLabel: string; afterLabel: string; label: string; sizes?: string; className?: string }) {
  const [split, setSplit] = useState(50);
  return (
    <div className={`ap-compare ${className}`} style={{ '--split': `${split}%`, aspectRatio: `${after.width} / ${after.height}` } as CSSProperties}>
      <Img still={after} sizes={sizes} className="ap-compare-after" />
      <Img still={before} sizes={sizes} className="ap-compare-before" />
      <span className="ap-compare-line" aria-hidden="true"><i /></span>
      <span className="meta ap-compare-tag ap-compare-tag-a" aria-hidden="true">{beforeLabel}</span>
      <span className="meta ap-compare-tag ap-compare-tag-b" aria-hidden="true">{afterLabel}</span>
      <input type="range" min={0} max={100} step={1} value={split} aria-label={label} aria-valuetext={`${split}% ${beforeLabel}`} onChange={(event) => setSplit(Number(event.target.value))} />
    </div>
  );
}

/** The two sketch sets, aircraft by aircraft and view by view, in one wipe. */
export function AplombSketches({ aircraft, views, sets }: { aircraft: string[]; views: string[]; sets: Record<string, { concept: Still[]; current: Still[] }> }) {
  const [craft, setCraft] = useState(aircraft[1] ?? aircraft[0]);
  const [view, setView] = useState(1);
  return (
    <div className="ap-sketches">
      <div className="ap-sketch-controls">
        <div className="ap-chips" aria-label="Aircraft">
          {aircraft.map((item) => <button key={item} type="button" aria-pressed={item === craft} onClick={() => setCraft(item)}>{`APLOMB ${item}`}</button>)}
        </div>
        <div className="ap-chips ap-chips-quiet" aria-label="View">
          {views.map((item, index) => <button key={item} type="button" aria-pressed={index === view} onClick={() => setView(index)}>{item}</button>)}
        </div>
      </div>
      <AplombCompare
        key={`${craft}-${view}`}
        before={sets[craft].concept[view]}
        after={sets[craft].current[view]}
        beforeLabel="Concept sketch"
        afterLabel="Drawn from the model"
        label={`APLOMB ${craft}, ${views[view]}: concept sketch against the drawing from the finished model`}
        className="ap-sketch-compare"
      />
    </div>
  );
}

/**
 * A frame sequence held on screen while the page scrolls through it: the pod comes up, then the legs close on it.
 * Under reduced motion nothing is held and it rests on its last frame.
 */
export function AplombScrub({ frames, readout, children }: { frames: Still[]; readout: { from: number; before: string; during: string }; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const count = frames.length;
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = node.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      // The first and last tenth of the hold are still, so the movement is never cut off at either end.
      const progress = reduceMotion() || travel <= 0 ? 1 : (-box.top / travel - 0.1) / 0.8;
      setIndex(Math.round(Math.max(0, Math.min(1, progress)) * (count - 1)));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, [count]);
  const closed = Math.round((Math.max(0, index - readout.from + 1) / (count - readout.from)) * 100);
  return (
    <div ref={track} className="ap-scrub">
      <div className="ap-scrub-hold">
        <div className="grid-12 ap-grip">
          <div className="ap-scrub-frame">
            {frames.map((item, i) => <Img key={item.src} still={{ ...item, alt: i === index ? item.alt : '' }} className={i === index ? 'is-on' : ''} />)}
            <span className="meta ap-readout" aria-hidden="true">{index < readout.from ? readout.before : `${readout.during} ${closed}%`}</span>
          </div>
          <div className="ap-grip-copy">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** One stage and a row of versions under it: hover, focus or tap a version to see it. */
export function AplombVersions({ items }: { items: { label: string; still: Still }[] }) {
  const [active, setActive] = useState(items.length - 1);
  return (
    <div className="ap-versions">
      <div className="ap-versions-stage" style={{ aspectRatio: `${items[0].still.width} / ${items[0].still.height}` }}>
        {items.map((item, index) => <Img key={item.label} still={{ ...item.still, alt: index === active ? item.still.alt : '' }} className={index === active ? 'is-on' : ''} />)}
      </div>
      <ol className="ap-versions-rail" aria-label="Versions">
        {items.map((item, index) => (
          <li key={item.label}>
            <button type="button" aria-pressed={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
              <span className="meta">{item.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** One frame with two states. Hover or focus shows the second; a tap toggles it on touch screens. */
export function AplombSwap({ a, b, aLabel, bLabel, className = '', sizes }: { a: Still; b: Still; aLabel: string; bLabel: string; className?: string; sizes?: string }) {
  const [on, setOn] = useState(false);
  // With a mouse, hover alone switches the state, so a click can't flip it back under the cursor.
  const hover = useRef(false);
  return (
    <button type="button" className={`ap-swap ${className}`} aria-pressed={on} aria-label={`${on ? bLabel : aLabel}. Show ${on ? aLabel : bLabel}.`} onClick={(event) => { if (event.detail === 0 || !hover.current) setOn(!on); }} onPointerEnter={(event) => { if (event.pointerType === 'mouse') { hover.current = true; setOn(true); } }} onPointerLeave={(event) => { if (event.pointerType === 'mouse') { hover.current = false; setOn(false); } }} style={{ aspectRatio: `${a.width} / ${a.height}` }}>
      <Img still={{ ...a, alt: '' }} sizes={sizes} />
      <Img still={{ ...b, alt: '' }} sizes={sizes} className="ap-swap-b" />
      <span className="meta ap-swap-tag" aria-hidden="true"><span>{aLabel}</span><span>{bLabel}</span></span>
    </button>
  );
}

/** The five 400 clips on one stage, each starting where it is picked and moving on when it ends. */
export function AplombClips({ clips }: { clips: { src: string; poster: string; label: string; name: string }[] }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    if (reduceMotion()) node.controls = true;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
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

  const clip = clips[active];
  return (
    <div className="ap-clips">
      <div className="ap-clips-stage">
        <video ref={stage} muted playsInline preload="metadata" poster={clip.poster} aria-label={clip.label} width={1920} height={1080} onEnded={() => setActive((active + 1) % clips.length)} onTimeUpdate={(event) => {
          const node = event.currentTarget;
          if (bar.current && node.duration) bar.current.style.transform = `scaleX(${node.currentTime / node.duration})`;
        }}>
          <source src={clip.src} type="video/mp4" />
        </video>
        <span className="ap-clips-bar" aria-hidden="true"><span ref={bar} /></span>
      </div>
      <ul className="ap-clips-picks">
        {clips.map((item, index) => (
          <li key={item.src}>
            <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              <img src={item.poster} alt="" width={1920} height={1080} loading="lazy" decoding="async" />
              <span className="ap-clips-name">{item.name}</span>
              <span className="meta">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The marketing cutouts on the page ground. Each column drifts at its own rate as the
 * section passes, and the cursor nudges the field. Off under reduced motion and on touch.
 */
export function AplombDrift({ children }: { children: ReactNode }) {
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = field.current;
    if (!node || reduceMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = node.getBoundingClientRect();
      const progress = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      node.style.setProperty('--drift', Math.max(0, Math.min(1, progress)).toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const fine = window.matchMedia('(pointer: fine)').matches;
    const onMove = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      node.style.setProperty('--mx', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
      node.style.setProperty('--my', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    };
    update();
    node.dataset.live = 'true';
    window.addEventListener('scroll', onScroll, { passive: true });
    if (fine) node.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      node.removeEventListener('pointermove', onMove);
    };
  }, []);
  return <div ref={field} className="ap-drift">{children}</div>;
}

/**
 * The lift line, dropped through the closing list. Scrolling pays it out; the bob at its end swings with the
 * scroll and comes to rest plumb. Each idea comes up to full strength as the bob reaches it. Under reduced
 * motion the line hangs at full length and nothing moves.
 */
export function AplombPlumb({ children }: { children: ReactNode }) {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    const rows = Array.from(element.querySelectorAll<HTMLElement>('li'));
    let gap = 0;
    let height = 0;
    let middles: number[] = [];
    const measure = () => {
      const box = element.getBoundingClientRect();
      const image = rows[0]?.querySelector('img')?.getBoundingClientRect();
      const text = rows[0]?.querySelector('div')?.getBoundingClientRect();
      if (!image || !text) return;
      gap = text.left - image.right;
      height = box.height;
      middles = rows.map((row) => { const r = row.getBoundingClientRect(); return r.top + r.height / 2 - box.top; });
      element.style.setProperty('--plumb-x', `${(image.right + gap / 2 - box.left).toFixed(1)}px`);
    };
    measure();
    if (reduceMotion()) return;
    element.dataset.live = '';
    let frame = 0;
    let last = 0;
    let length = 0;
    let sway = 0; // sideways travel of the bob, in px
    let speed = 0;
    let scroll = window.scrollY;
    const tick = (time: number) => {
      const dt = Math.min(0.032, last ? (time - last) / 1000 : 0.016);
      last = time;
      const target = Math.min(height, Math.max(0, window.innerHeight * 0.62 - element.getBoundingClientRect().top));
      const moved = window.scrollY - scroll;
      scroll = window.scrollY;
      length += (target - length) * Math.min(1, dt * 7);
      speed += (moved * 9 - 42 * sway - 2.6 * speed) * dt;
      sway += speed * dt;
      const limit = Math.max(3, gap / 2 - 10);
      if (Math.abs(sway) > limit) { sway = Math.sign(sway) * limit; speed *= -0.3; }
      element.style.setProperty('--plumb-length', `${length.toFixed(1)}px`);
      element.style.setProperty('--plumb-angle', `${((Math.atan2(-sway, Math.max(length, 40)) * 180) / Math.PI).toFixed(3)}deg`);
      rows.forEach((row, index) => { row.dataset.reached = String(length >= middles[index]); });
      const resting = Math.abs(target - length) < 0.3 && Math.abs(sway) < 0.05 && Math.abs(speed) < 0.3;
      if (resting) { element.style.setProperty('--plumb-angle', '0deg'); frame = 0; last = 0; return; }
      frame = requestAnimationFrame(tick);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const resize = new ResizeObserver(() => { measure(); queue(); });
    resize.observe(element);
    // The line only runs while the list is near the screen.
    const near = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { scroll = window.scrollY; window.addEventListener('scroll', queue, { passive: true }); queue(); }
      else window.removeEventListener('scroll', queue);
    }, { rootMargin: '20%' });
    near.observe(element);
    return () => { resize.disconnect(); near.disconnect(); window.removeEventListener('scroll', queue); cancelAnimationFrame(frame); };
  }, []);
  return <div ref={node} className="ap-plumb">{children}<span className="ap-plumb-line" aria-hidden="true" /></div>;
}
