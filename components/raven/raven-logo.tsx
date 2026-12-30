/* oxlint-disable jsx-a11y/prefer-tag-over-role -- The drawn logo is one labelled image. */
'use client';
import { useEffect, useRef } from 'react';
import { ravenPath, ravenWord } from '@/lib/raven-marks';
import { ravenPose } from '@/lib/raven-pose';

/** Across the middle of each letter, in the name's own units (409 wide). */
const CENTRES = [33, 78, 122, 153, 177, 203, 231, 280, 317, 346, 373, 396];
const NAME = { x: 100, y: 60.3, scale: 0.526 };

const between = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
const ease = (value: number) => { const part = between(value, 0, 1); return part * part * (3 - 2 * part); };
/** A value that moves towards where it should be without overshooting. */
const settle = (one: { at: number; speed: number }, goal: number, pace: number, dt: number) => {
  one.speed += (pace * pace * (goal - one.at) - 2 * pace * one.speed) * dt;
  one.at += one.speed * dt;
};

/**
 * The raven stands facing ahead, turns to look back, and the name comes in as it does.
 * After that it breathes, glances ahead now and then, and follows a pointer with its head. The letters make a little room.
 */
export function RavenLogo() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const main = svg.closest('main'), bird = svg.querySelector<SVGPathElement>('[data-bird]')!;
    const letters = [...svg.querySelectorAll<SVGPathElement>('[data-letter]')].map((node, index) => ({ node, middle: CENTRES[index], x: { at: 0, speed: 0 }, y: { at: 0, speed: 0 } }));
    const turn = { at: 1, speed: 0 }, nod = { at: 0, speed: 0 }, lean = { at: 0, speed: 0 };
    let frame = 0, last = 0, time = 0, glance = 9, pointer: { x: number; y: number } | null = null;
    const draw = (dt: number) => {
      const box = svg.getBoundingClientRect(), unit = 315 / box.width;
      let x = 0, y = 0, close = false;
      if (pointer && time > 2.4) {
        x = (pointer.x - box.left) * unit; y = (pointer.y - box.top) * unit;
        close = x > -110 && x < 420 && y > -120 && y < 190;
      }
      let wanted = time < 0.95 ? 1 : 0, tip = 0, weight = 0;
      if (close) {
        wanted = ease((x - 48) / 62); tip = between((y - 22) * 0.12, -8, 8); weight = between((x - 50) * 0.022, -2, 2.4);
        glance = time + 5;
      } else if (time > glance) {
        wanted = 1; tip = -3;
        if (time > glance + 1.5) glance = time + 6 + Math.random() * 4;
      }
      const steps = Math.max(1, Math.ceil(dt / 0.01));
      for (let k = 0; k < steps; k += 1) {
        settle(turn, wanted, 6.2, dt / steps); settle(nod, tip, 6, dt / steps); settle(lean, weight, 4, dt / steps);
      }
      bird.setAttribute('d', ravenPose({ turn: turn.at, nod: nod.at, lean: lean.at, breath: 0.5 - 0.5 * Math.cos(time * 1.5) }));
      bird.style.opacity = ease(time / 0.7).toFixed(3);
      const along = (x - NAME.x) / NAME.scale, level = close ? Math.exp(-(((y - 71) / 26) ** 2)) : 0;
      letters.forEach((letter) => {
        const shown = ease((time - 1.2 - (letter.middle / 409) * 0.65) / 0.75);
        const off = (letter.middle - along) / 52, near = Math.exp(-off * off) * level;
        settle(letter.x, off * near * 7, 7, dt); settle(letter.y, -near * 2.4, 7, dt);
        letter.node.setAttribute('transform', `translate(${(letter.x.at - 12 * (1 - shown)).toFixed(2)} ${letter.y.at.toFixed(2)})`);
        letter.node.style.opacity = shown.toFixed(3);
      });
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.04, last ? (now - last) / 1000 : 0);
      last = now;
      // Pausing holds the bird still once the logo has arrived.
      if (main?.hasAttribute('data-paused') && time > 3) return;
      time += dt;
      draw(dt);
    };
    draw(0);
    svg.dataset.moving = '';
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame); last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(svg);
    const move = (event: PointerEvent) => { if (event.pointerType !== 'touch') pointer = { x: event.clientX, y: event.clientY }; };
    const leave = () => { pointer = null; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame); seen.disconnect();
      window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);
  return (
    <svg ref={ref} className="logo-motion rv-logo" viewBox="0 0 315 83" role="img" aria-label="The Raven House" fill="currentColor">
      <path data-bird="" d={ravenPath} />
      <g transform={`translate(${NAME.x} ${NAME.y}) scale(${NAME.scale})`}>{ravenWord.map((d) => <path key={d.slice(0, 24)} data-letter="" d={d} />)}</g>
    </svg>
  );
}
