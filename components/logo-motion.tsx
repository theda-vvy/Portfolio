/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Each drawn logo is one labelled image. */
'use client';
import { useEffect, useRef, type RefObject } from 'react';
import { aplombLogo } from '@/lib/aplomb-logo';
import { rollLogo } from '@/lib/roll-logo';

/*
 * Two logos that move by their own weight. Each letter has a position and a speed, and springs do the rest,
 * so nothing follows a fixed path and a passing pointer can push it. The loop stops once everything is still.
 * With reduced motion, or without scripts, the logo is simply there.
 */

const STEP = 1 / 240;

type Push = { x: number; y: number; dx: number; dy: number };
export type Motion = { step: (dt: number, time: number) => void; draw: () => void; still: () => boolean; push: (push: Push) => void };

/** Runs a motion while it is on screen and moving. Pointer positions arrive in the logo's own units. */
export function useMotion(ref: RefObject<SVGSVGElement | null>, create: (svg: SVGSVGElement) => Motion) {
  const make = useRef(create);
  useEffect(() => {
    const svg = ref.current, area = svg?.parentElement;
    if (!svg || !area || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const motion = make.current(svg);
    let frame = 0, last = 0, spare = 0, time = 0, visible = false, before: { x: number; y: number } | null = null;
    const tick = (now: number) => {
      frame = 0;
      if (!visible) { last = 0; return; }
      spare += Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      while (spare >= STEP) { spare -= STEP; time += STEP; motion.step(STEP, time); }
      motion.draw();
      if (motion.still()) last = 0; else frame = requestAnimationFrame(tick);
    };
    const run = () => { if (!frame && visible) frame = requestAnimationFrame(tick); };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const box = svg.getBoundingClientRect(), unit = svg.viewBox.baseVal.width / box.width;
      const x = (event.clientX - box.left) * unit, y = (event.clientY - box.top) * unit;
      if (before) { motion.push({ x, y, dx: x - before.x, dy: y - before.y }); run(); }
      before = { x, y };
    };
    const leave = () => { before = null; };
    motion.draw();
    svg.dataset.moving = '';
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    seen.observe(svg);
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
    };
  }, [ref]);
}

export const limit = (value: number, most: number) => Math.max(-most, Math.min(most, value));
const DEGREES = 180 / Math.PI;

/** Where each letter's line is tied: across, down. */
const TIES = [[214, 4], [399, 4], [582, 4], [931, 4], [1205, 92], [1483, 4]];
const REACH = 300;

/** The wordmark from the side of the aircraft, lowered on lines the way the pod is. */
export function AplombLogo() {
  const ref = useRef<SVGSVGElement>(null);
  useMotion(ref, (svg) => {
    const letters = [...svg.querySelectorAll<SVGPathElement>('[data-letter]')];
    const lines = [...svg.querySelectorAll<SVGPathElement>('[data-line]')];
    // a: the line's lean. b: the letter's own lean, which trails it. up: how far it still has to come down.
    const all = TIES.map((_, index) => ({ a: 0.17 - index * 0.012, va: 0, b: 0.26, vb: 0, up: 250, vup: 0, shown: 0, line: 0 }));
    let quiet = 0;
    return {
      step(dt, time) {
        let energy = 0;
        const leans = all.map(({ a }) => a);
        all.forEach((one, index) => {
          if (time < 0.25 + index * 0.085) { energy = 1; return; }
          // A neighbour's swing carries over a little, so the word moves as a wave.
          const drag = ((leans[index - 1] ?? one.a) + (leans[index + 1] ?? one.a) - 2 * one.a) * 5;
          one.va += (-15 * one.a - 1.35 * one.va + drag) * dt;
          one.a += one.va * dt;
          one.vb += (46 * (one.a * 1.15 - one.b) - 4.2 * one.vb) * dt;
          one.b += one.vb * dt;
          one.vup += (-17 * one.up - 6.1 * one.vup) * dt;
          one.up += one.vup * dt;
          one.shown += (1 - one.shown) * dt * 5;
          energy = Math.max(energy, Math.abs(one.a) + Math.abs(one.va) * 0.25 + Math.abs(one.b) * 0.5 + Math.abs(one.up) / 250);
        });
        // The lines show while there is something to hold, and fade as the word comes to rest.
        const wanted = Math.min(1, Math.max(0, (energy - 0.012) / 0.05));
        all.forEach((one) => { one.line += (wanted - one.line) * dt * (wanted > one.line ? 6 : 2.4); });
        quiet = energy < 0.0012 && all[0].line < 0.004 ? quiet + dt : 0;
      },
      draw() {
        const done = quiet > 0.1;
        all.forEach((one, index) => {
          const [x, y] = TIES[index], length = REACH + y;
          const tieX = x - Math.sin(one.a) * length, tieY = -REACH - one.up + Math.cos(one.a) * length;
          letters[index].setAttribute('transform', done ? '' : `translate(${tieX.toFixed(2)} ${tieY.toFixed(2)}) rotate(${(one.b * DEGREES).toFixed(3)}) translate(${-x} ${-y})`);
          letters[index].style.opacity = done ? '' : one.shown.toFixed(3);
          // The line bows away from the way it is travelling.
          const bow = limit(one.va * 26 + (one.b - one.a) * 130, 60);
          lines[index].setAttribute('d', `M${x} ${(-REACH - one.up).toFixed(1)}Q${((x + tieX) / 2 + bow).toFixed(1)} ${((tieY - REACH - one.up) / 2).toFixed(1)} ${tieX.toFixed(1)} ${tieY.toFixed(1)}`);
          lines[index].style.opacity = done ? '0' : (one.line * one.shown).toFixed(3);
        });
      },
      still: () => quiet > 0.1,
      push({ x, y, dx }) {
        if (y < -120 || y > 300) return;
        quiet = 0;
        all.forEach((one, index) => {
          const near = Math.exp(-(((x - TIES[index][0]) / 230) ** 2));
          one.va = limit(one.va - limit(dx, 120) * near * 0.0045, 0.9);
        });
      },
    };
  });
  return (
    <svg ref={ref} className="logo-motion" viewBox={aplombLogo.viewBox} role="img" aria-label="APLOMB" fill="currentColor" fillRule="evenodd">
      {TIES.map(([x]) => <path key={x} data-line="" fill="none" stroke="currentColor" strokeWidth="4" style={{ opacity: 0 }} />)}
      {aplombLogo.paths.map((path) => <path key={path.slice(0, 24)} data-letter="" d={path} />)}
    </svg>
  );
}

const QUARTER = Math.PI / 2;
/** Across the middle of each letter. */
const CENTRES = [18, 69, 121, 162];

/** The wordmark on four small rollers, spun once and left to slow down. Letters repeat every quarter turn. */
export function RollLogo() {
  const ref = useRef<SVGSVGElement>(null);
  useMotion(ref, (svg) => {
    const faces = [...svg.querySelectorAll<SVGGElement>('[data-face]')];
    const all = CENTRES.map(() => ({ turn: -4 * QUARTER, speed: 0, rest: 0, shown: 0 }));
    let quiet = 0;
    return {
      step(dt, time) {
        let energy = 0;
        const turns = all.map(({ turn, rest }) => turn - rest);
        all.forEach((one, index) => {
          if (time < 0.25 + index * 0.1) { energy = 1; return; }
          const left = one.turn - one.rest;
          // Each roller is lightly geared to the ones beside it.
          const drag = ((turns[index - 1] ?? left) + (turns[index + 1] ?? left) - 2 * left) * 1.2;
          one.speed += (-9.5 * left - 4.1 * one.speed + drag) * dt;
          one.turn += one.speed * dt;
          one.shown += (1 - one.shown) * dt * 5;
          energy = Math.max(energy, Math.abs(one.turn - one.rest) + Math.abs(one.speed) * 0.3);
        });
        quiet = energy < 0.002 ? quiet + dt : 0;
      },
      draw() {
        const done = quiet > 0.1;
        all.forEach((one, index) => {
          const part = done ? 0 : ((one.turn % QUARTER) + QUARTER) % QUARTER;
          [part, part - QUARTER].forEach((angle, side) => {
            const face = faces[index * 2 + side], height = Math.max(0, Math.cos(angle));
            face.setAttribute('transform', `translate(0 ${(23 - 23 * Math.sin(angle)).toFixed(3)}) scale(1 ${height.toFixed(4)}) translate(0 -23)`);
            // Ink turns away from the light towards the edges of the roller.
            face.style.opacity = (height ** 1.5 * (done ? 1 : one.shown)).toFixed(3);
          });
        });
      },
      still: () => quiet > 0.1,
      push({ x, y, dx, dy }) {
        if (y < -12 || y > 58) return;
        quiet = 0;
        all.forEach((one, index) => {
          const near = Math.exp(-(((x - CENTRES[index]) / 24) ** 2));
          one.speed = limit(one.speed + (limit(Math.abs(dx), 14) * 0.16 - limit(dy, 14) * 0.2) * near, 9);
          // It settles on whichever quarter its speed would carry it to.
          one.rest = Math.round((one.turn + one.speed * 0.24) / QUARTER) * QUARTER;
        });
      },
    };
  });
  return (
    <svg ref={ref} className="logo-motion" viewBox={rollLogo.viewBox} role="img" aria-label="ROLL" fill="currentColor">
      {rollLogo.paths.map((path) => (
        <g key={path.slice(0, 24)}>
          <g data-face=""><path d={path} transform={rollLogo.turn} /></g>
          <g data-face="" opacity="0"><path d={path} transform={rollLogo.turn} /></g>
        </g>
      ))}
    </svg>
  );
}
