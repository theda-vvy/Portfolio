/* oxlint-disable jsx-a11y/prefer-tag-over-role -- The drawn logo is one labelled image. */
'use client';
import { useEffect, useRef, type CSSProperties } from 'react';
import { ravenPath, ravenWord } from '@/lib/raven-marks';

/** Across the middle of each letter, in the logo's units. */
const CENTRES = [33, 78, 122, 153, 177, 203, 231, 280, 317, 346, 373, 396].map((x) => 100 + x * 0.526);

/**
 * The raven is drawn as one line, the name is written beside it, and both fill with ink. The styles do all of that.
 * Afterwards the ink drains from whatever the pointer passes, back to the outline, and returns when it has gone.
 */
export function RavenLogo() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const parts = [...svg.querySelectorAll<SVGGElement>('[data-part]')].map((node) => ({ node, ink: 1 }));
    let frame = 0, last = 0, ready = false, pointer: { x: number; y: number } | null = null;
    const tick = (now: number) => {
      const dt = Math.min(0.04, last ? (now - last) / 1000 : 0.016);
      last = now;
      let busy = false;
      parts.forEach((part, index) => {
        let goal = 1;
        if (pointer) {
          const { x, y } = pointer;
          if (index === 0) goal = x > -8 && x < 93 && y > -10 && y < 92 ? 0 : 1;
          else if (y > 44 && y < 98) goal = 1 - Math.exp(-(((x - CENTRES[index - 1]) / 21) ** 4));
        }
        part.ink += (goal - part.ink) * (1 - Math.exp(-dt * (goal < part.ink ? 9 : 4)));
        if (Math.abs(goal - part.ink) > 0.003) busy = true; else part.ink = goal;
        part.node.style.setProperty('--filled', part.ink.toFixed(3));
      });
      frame = busy ? requestAnimationFrame(tick) : 0;
      if (!busy) last = 0;
    };
    const run = () => { if (ready && !frame) frame = requestAnimationFrame(tick); };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      if (!ready) {
        if (svg.getAnimations({ subtree: true }).some((animation) => animation.playState === 'running')) return;
        ready = true;
        svg.dataset.ready = '';
      }
      const box = svg.getBoundingClientRect(), unit = 315 / box.width;
      const x = (event.clientX - box.left) * unit, y = (event.clientY - box.top) * unit;
      const near = x > -40 && x < 350 && y > -40 && y < 120;
      if (!near && !pointer) return;
      pointer = near ? { x, y } : null;
      run();
    };
    const leave = () => { pointer = null; run(); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', leave, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move); window.removeEventListener('scroll', leave);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);
  return (
    <svg ref={ref} className="rv-logo" viewBox="0 0 315 83" role="img" aria-label="The Raven House">
      <g data-part="" className="rv-logo-bird"><path className="rv-logo-ink" d={ravenPath} /><path className="rv-logo-line" d={ravenPath} pathLength={1} /></g>
      <g transform="translate(100 60.3) scale(.526)">
        {ravenWord.map((d, index) => (
          <g key={d.slice(0, 24)} data-part="" style={{ '--i': index } as CSSProperties}><path className="rv-logo-ink" d={d} /><path className="rv-logo-line" d={d} pathLength={1} /></g>
        ))}
      </g>
    </svg>
  );
}
