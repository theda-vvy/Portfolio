'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { watchPointer } from '@/components/show/motion';
import { afriforgeMark, afriforgeWord } from '@/lib/marks/afriforge';

const [low, high] = afriforgeMark[0].split(/(?=M)/);
/** The three pillars of the mark, and the middle line of each beam in them, in the order they go up. */
const pillars = [
  { d: low, x: -0.7, y: 1, beams: ['M10.4 25.4L22 33.1L24.9 31.2L24.9 12.6', 'M4.2 13.4L26 28'] },
  { d: high, x: 1, y: -0.4, beams: ['M31.2 30V4', 'M20 11.6L31.9 3.6L37.5 7.4V17.6'] },
  { d: afriforgeMark[1], x: -1, y: -0.7, beams: ['M11.6 2L6.2 5.6V7.4L21 17.2', 'M22.6 2L11 9.8'] },
];

/** The beams are laid one at a time, from the ground up, and lock into the mark. The pointer loosens the joints. */
export function AfriforgeLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const parts = [...box.querySelectorAll<SVGGElement>('[data-pillar]')];
    let open = 0, speed = 0, goal = 0, clock = 0;
    const move = (event: PointerEvent) => { const area = box.getBoundingClientRect(); goal = Math.exp(-((Math.hypot(event.clientX - area.left - area.width * 0.12, event.clientY - area.top - area.height / 2) / 190) ** 2)); };
    window.addEventListener('pointermove', move, { passive: true });
    return {
      frame(_, dt) {
        clock += dt; if (clock < 2.8) return;
        for (let k = 0; k < 3; k += 1) { speed += ((70 * (goal - open) - 9 * speed) * dt) / 3; open += (speed * dt) / 3; }
        parts.forEach((part, index) => { part.style.transform = `translate(${(pillars[index].x * open * 2.4).toFixed(3)}px,${(pillars[index].y * open * 2.4).toFixed(3)}px)`; });
      },
      stop() { window.removeEventListener('pointermove', move); },
    };
  });
  return (
    <div ref={ref} className="af-logo">
      <svg viewBox="4 0 160 36.6" role="img" aria-label="Afriforge">
        <defs>{pillars.map((pillar, index) => <mask key={pillar.d} id={`af-${index}`} maskUnits="userSpaceOnUse" x="0" y="-4" width="44" height="44">{pillar.beams.map((d, beam) => <path key={d} className="af-beam" d={d} pathLength={1} style={{ '--at': `${0.25 + index * 0.42 + beam * 0.26}s` } as CSSProperties} />)}</mask>)}</defs>
        <g fill="#FA5E13">{pillars.map((pillar, index) => <g key={pillar.d} data-pillar=""><path d={pillar.d} mask={`url(#af-${index})`} /></g>)}</g>
        <g fill="#3E0000">{afriforgeWord.map((d, index) => <path key={d} className="af-letter" d={d} style={{ '--at': `${1.35 + index * 0.055}s` } as CSSProperties} />)}</g>
      </svg>
    </div>
  );
}

const corners = [-1, 1].flatMap((y) => [-1, 1].flatMap((z) => [-1, 1].map((x) => ({ x, y, z }))));
/** Eight blocks around a glass one. They close into a single cube and open again, and the pointer turns them. */
export function Blocks() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const scene = box.querySelector<HTMLElement>('.af-scene')!;
    const pointer = watchPointer(box);
    let rx = -26, ry = 38, open = 0, vx = 0, vy = 0, vo = 0;
    return {
      frame(time, dt) {
        const { at } = pointer, beat = Math.min(1, Math.max(0, Math.sin(time * 0.75 - 1.4) * 1.5 + 0.5)), ease = beat * beat * (3 - 2 * beat);
        const gx = at.near ? -26 - (at.y - 0.5) * 60 : -26 + Math.sin(time * 0.3) * 5, gy = at.near ? 38 + (at.x - 0.5) * 120 : 38 + Math.sin(time * 0.24) * 26;
        const go = at.near ? 0.35 + Math.hypot(at.x - 0.5, at.y - 0.5) * 1.9 : ease;
        for (let k = 0; k < 3; k += 1) {
          const part = dt / 3;
          vx += (26 * (gx - rx) - 8.5 * vx) * part; rx += vx * part; vy += (26 * (gy - ry) - 8.5 * vy) * part; ry += vy * part; vo += (34 * (go - open) - 9 * vo) * part; open += vo * part;
        }
        scene.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        scene.style.setProperty('--open', open.toFixed(4));
      },
      stop() { pointer.stop(); },
    };
  });
  const faces = ['front', 'back', 'left', 'right', 'top', 'under'];
  return (
    <div ref={ref} className="af-blocks" role="img" aria-label="Eight orange blocks around a clear glass block, moving apart and closing up again.">
      <div className="af-scene">
        <div className="af-cube af-glass">{faces.map((face) => <i key={face} className={`af-${face}`} />)}</div>
        {corners.map(({ x, y, z }) => <div key={`${x}${y}${z}`} className="af-cube" style={{ '--x': x, '--y': y, '--z': z } as CSSProperties}>{faces.map((face) => <i key={face} className={`af-${face}`} />)}</div>)}
      </div>
    </div>
  );
}
