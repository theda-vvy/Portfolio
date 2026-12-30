/* oxlint-disable jsx-a11y/prefer-tag-over-role -- The drawn logo is one labelled image. */
'use client';
import { useRef } from 'react';
import { limit, useMotion } from '@/components/logo-motion';
import { ravenParts, ravenWord } from '@/lib/raven-marks';

/** Across the middle of each letter, in the name's own units (409 wide). */
const CENTRES = [33, 78, 122, 153, 177, 203, 231, 280, 317, 346, 373, 396];
const NAME = { x: 100, y: 60.3, scale: 0.526 };
const HOPS = 4, HOP = 0.4, START = 0.25, WALK = 150;
const ARRIVED = START + HOPS * HOP;

/**
 * The raven walks in facing forward, stops, and turns to look back, which is the pose of the mark.
 * The name is then laid down letter by letter. A passing pointer draws its eye and disturbs the letters,
 * and everything returns to its place.
 */
export function RavenLogo() {
  const ref = useRef<SVGSVGElement>(null);
  useMotion(ref, (svg) => {
    const part = (name: string) => svg.querySelector<SVGElement>(`[data-part="${name}"]`)!;
    const bird = part('bird'), head = part('head'), front = part('front'), back = part('back');
    const letters = [...svg.querySelectorAll<SVGPathElement>('[data-letter]')];
    const all = letters.map((_, index) => ({ x: 0, vx: 0, y: -46, vy: 0, r: index % 2 ? 16 : -13, vr: 0, shown: 0 }));
    let turn = -1, wanted = -1, nod = 0, wantedNod = 0, held = 0, hopAt = -9, now = 0, quiet = 0;
    return {
      step(dt, time) {
        now = time;
        if (time > ARRIVED + 0.15 && time > held) { wanted = 1; wantedNod = 0; }
        turn += (wanted - turn) * dt * 11;
        nod += (wantedNod - nod) * dt * 9;
        let energy = Math.abs(wanted - turn) + Math.abs(nod) * 0.1;
        all.forEach((one, index) => {
          if (time < ARRIVED + 0.3 + index * 0.055) { energy = 1; return; }
          one.vx += (-70 * one.x - 7 * one.vx) * dt; one.x += one.vx * dt;
          one.vy += (-95 * one.y - 11 * one.vy) * dt; one.y += one.vy * dt;
          one.vr += (-80 * one.r - 6.5 * one.vr) * dt; one.r += one.vr * dt;
          one.shown += (1 - one.shown) * dt * 9;
          energy = Math.max(energy, (Math.abs(one.x) + Math.abs(one.y) + Math.abs(one.r)) * 0.05 + (Math.abs(one.vx) + Math.abs(one.vy) + Math.abs(one.vr)) * 0.01);
        });
        quiet = energy < 0.01 && time > held && time > hopAt + HOP ? quiet + dt : 0;
      },
      draw() {
        const walked = limit((now - START) / HOP, HOPS), walking = walked >= 0 && walked < HOPS;
        const single = (now - hopAt) / HOP;
        const u = walking ? walked % 1 : single >= 0 && single < 1 ? single : 0;
        // Off the ground: the body lifts and leans, and the legs swing under it.
        const lift = Math.sin(Math.PI * u), ahead = Math.max(0, walked);
        const gone = (Math.floor(ahead) + (1 - Math.cos(Math.PI * (ahead % 1))) / 2) / HOPS;
        const x = walked >= HOPS ? 0 : -WALK * (1 - gone);
        bird.setAttribute('transform', `translate(${x.toFixed(2)} ${(-11 * lift).toFixed(2)}) rotate(${(u ? 7 * Math.sin(Math.PI * 2 * u) : 0).toFixed(2)} 50 80)`);
        front.setAttribute('transform', `rotate(${(-26 * lift).toFixed(2)} 54.5 60.2)`);
        back.setAttribute('transform', `rotate(${(24 * lift).toFixed(2)} 41.8 68)`);
        head.setAttribute('transform', `translate(60 ${(17 - 1.4 * (1 - turn)).toFixed(2)}) scale(${turn.toFixed(4)} 1) rotate(${(-nod - 4 * lift).toFixed(2)}) translate(-60 -17)`);
        const done = quiet > 0.1;
        letters.forEach((letter, index) => {
          const one = all[index], cx = CENTRES[index] ?? 200;
          letter.setAttribute('transform', done ? '' : `translate(${one.x.toFixed(2)} ${one.y.toFixed(2)}) rotate(${one.r.toFixed(2)} ${cx} 41)`);
          letter.style.opacity = done ? '' : one.shown.toFixed(3);
        });
      },
      still: () => quiet > 0.1,
      push({ x, y, dx, dy }) {
        if (now < ARRIVED + 0.6 || y < -60 || y > 130) return;
        quiet = 0;
        held = now + 1.6;
        wanted = x > 60 ? -1 : 1;
        wantedNod = limit((y - 30) * 0.16, 9);
        if (x > 5 && x < 85 && y > 0 && now > hopAt + HOP + 0.5) hopAt = now;
        const at = (x - NAME.x) / NAME.scale;
        if (y < 40 || y > 100) return;
        all.forEach((one, index) => {
          const near = Math.exp(-(((at - (CENTRES[index] ?? 200)) / 26) ** 2));
          one.vx = limit(one.vx + limit(dx, 20) * near * 5, 190);
          one.vy = limit(one.vy + (limit(dy, 20) * 4 - Math.abs(limit(dx, 20)) * 3) * near, 170);
          one.vr = limit(one.vr + limit(dx, 20) * near * 7, 220);
        });
      },
    };
  });
  return (
    <svg ref={ref} className="logo-motion rv-logo" viewBox="0 0 315 83" role="img" aria-label="The Raven House" fill="currentColor">
      <g data-part="bird" stroke="currentColor" strokeWidth=".12">
        <path data-part="back" d={ravenParts.back} /><path data-part="front" d={ravenParts.front} />
        <path d={ravenParts.body} /><path data-part="head" d={ravenParts.head} />
      </g>
      <g transform={`translate(${NAME.x} ${NAME.y}) scale(${NAME.scale})`}>{ravenWord.map((d) => <path key={d.slice(0, 24)} data-letter="" d={d} />)}</g>
    </svg>
  );
}
