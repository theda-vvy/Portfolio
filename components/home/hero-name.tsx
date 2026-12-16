'use client';
import { useEffect, useRef } from 'react';

/**
 * The name as a wordmark that answers the cursor. Letters near the pointer
 * narrow and lighten, as if the name were being measured; a small drawing
 * crosshair reads out the position. Nothing moves on touch screens or when
 * reduced motion is on.
 */
export function HeroName({ name }: { name: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const cross = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = stage.current;
    const letters = Array.from(word.current?.querySelectorAll<HTMLSpanElement>('[data-l]') ?? []);
    const mark = cross.current;
    if (!area || !mark || !letters.length) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (still.matches) return;

    let frame = 0;
    let point: { x: number; y: number } | null = null;
    const render = () => {
      frame = 0;
      const box = area.getBoundingClientRect();
      if (!point) {
        letters.forEach((letter) => letter.style.setProperty('--p', '0'));
        area.dataset.pointer = 'off';
        return;
      }
      area.dataset.pointer = 'on';
      const radius = Math.max(box.width * 0.16, 160);
      letters.forEach((letter) => {
        const r = letter.getBoundingClientRect();
        const dx = r.left + r.width / 2 - point!.x;
        const dy = r.top + r.height / 2 - point!.y;
        const p = Math.max(0, 1 - Math.hypot(dx, dy * 0.6) / radius);
        letter.style.setProperty('--p', (p * p * (3 - 2 * p)).toFixed(3));
      });
      const x = point.x - box.left;
      const y = point.y - box.top;
      mark.style.transform = `translate(${x}px, ${y}px)`;
      mark.dataset.read = `x ${String(Math.round(x)).padStart(4, '0')}  y ${String(Math.round(y)).padStart(4, '0')}`;
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(render); };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      point = { x: event.clientX, y: event.clientY }; queue(); };
    const leave = () => { point = null; queue(); };
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', leave);
    return () => {
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={stage} className="hx-stage" data-pointer="off">
      <span ref={word} className="hx-name" aria-hidden="true">
        {Array.from(name).map((char, index) => (
          <span key={index} data-l className={char === ' ' ? 'hx-space' : undefined}>{char === ' ' ? ' ' : char}</span>
        ))}
      </span>
      <div ref={cross} className="hx-cross" aria-hidden="true" data-read="" />
    </div>
  );
}
