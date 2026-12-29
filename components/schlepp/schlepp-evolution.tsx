'use client';
import { useCallback, useEffect, useRef } from 'react';
import { evolutionLetters, evolutionRegistered, evolutionRoof } from '@/lib/schlepp-evolution';

type Point = [number, number];
type Pair = [number, number, number, number];

const pairs = (list: string): Pair[] => {
  const n = list.split(',').map(Number);
  return Array.from({ length: n.length / 4 }, (_, i) => n.slice(i * 4, i * 4 + 4) as Pair);
};
const roof = evolutionRoof.map(pairs);
const letters = evolutionLetters.map(contours => contours.map(pairs));

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);
/** Where a part has got to when the whole change is at `t`, given when that part starts and stops moving. */
const phase = (t: number, start: number, end: number) => ease(clamp((t - start) / (end - start)));
const at = (shape: Pair[], k: number): Point[] => shape.map(([x0, y0, x1, y1]) => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]);
const draw = (points: Point[]) => `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;
const mix = (from: number[], to: number[], k: number) => `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * k)).join(' ')})`;

const black = [0, 0, 0];
const oldOrange = [255, 146, 51];
const evergreen = [1, 62, 40];

/** The line through two points, run on past both of them. */
function through([x0, y0]: Point, [x1, y1]: Point, by: number) {
  const length = Math.hypot(x1 - x0, y1 - y0) || 1;
  const [dx, dy] = [((x1 - x0) / length) * by, ((y1 - y0) / length) * by];
  return [x0 - dx, y0 - dy, x1 + dx, y1 + dy];
}

/** The middle of the roof, before and after, so it can travel first and grow second. */
const middle = (() => {
  const all = roof.flat();
  const mid = (n: 0 | 2) => (Math.min(...all.map(p => p[n])) + Math.max(...all.map(p => p[n]))) / 2;
  return { from: [mid(0)], to: [mid(2)] };
})();
/** At rest the two halves are one outline, so no seam shows between them. */
const joined = (() => { const [left, right] = roof.map(shape => at(shape, 1)); return draw([left[0], left[1], left[2], left[3], ...right.slice(2), left[5]]); })();

/** Everything on the stage at one moment: 0 is the 2023 logo, 1 is the 2026 one. */
function frameAt(t: number) {
  // The letters make room, the roof crosses above them, then it comes down and opens into the mountain.
  const across = phase(t, 0.3, 0.7);
  const k = phase(t, 0.52, 0.9);
  const centre = middle.from[0] + (middle.to[0] - middle.from[0]) * across;
  const lift = 12 * Math.sin(Math.PI * clamp(t / 0.7));
  const own = middle.from[0] + (middle.to[0] - middle.from[0]) * k;
  const slopes = roof.map(shape => at(shape, k).map(([x, y]): Point => [x - own + centre, y - lift]));
  const [left, right] = slopes;
  const show = clamp(Math.min((t - 0.36) / 0.16, (0.99 - t) / 0.12));
  return {
    roof: slopes.map((points, i) => ({ d: k === 1 ? (i ? '' : joined) : draw(points), fill: mix(i ? oldOrange : black, evergreen, k) })),
    letters: letters.map((contours, i) => {
      const l = phase(t, 0.02 + (6 - i) * 0.02, 0.4 + (6 - i) * 0.02);
      return { d: contours.map(shape => draw(at(shape, l))).join(''), fill: mix(black, evergreen, l) };
    }),
    guides: [through(left[0], left[1], 70 * show), through(left[2], left[3], 70 * show), through(left[4], left[3], 70 * show), through(right[7], right[8], 70 * show), through(left[5], [right[9][0], left[5][1]], 70 * show)],
    show,
    registered: clamp(1 - t / 0.12),
  };
}

const first = frameAt(0);

/**
 * The old logo turning into the new one. It plays once when it comes into view; the handle moves it back and forth.
 * With reduced motion it rests on the new logo and only the handle moves it.
 */
export function SchleppEvolution() {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const running = useRef(0);
  const touched = useRef(false);

  const paint = useCallback((t: number) => {
    const stage = svg.current;
    if (!stage) return;
    const now = frameAt(t);
    stage.querySelectorAll('[data-roof]').forEach((path, i) => { path.setAttribute('d', now.roof[i].d); path.setAttribute('fill', now.roof[i].fill); path.setAttribute('stroke', now.roof[i].fill); });
    stage.querySelectorAll('[data-letter]').forEach((path, i) => { path.setAttribute('d', now.letters[i].d); path.setAttribute('fill', now.letters[i].fill); });
    stage.querySelectorAll('line').forEach((line, i) => ['x1', 'y1', 'x2', 'y2'].forEach((name, n) => line.setAttribute(name, now.guides[i][n].toFixed(2))));
    stage.querySelector('[data-guides]')?.setAttribute('opacity', String(now.show));
    stage.querySelector('[data-registered]')?.setAttribute('opacity', String(now.registered));
    range.current?.setAttribute('aria-valuetext', t < 0.05 ? '2023 logo' : t > 0.95 ? '2026 logo' : 'Between the two');
  }, []);

  useEffect(() => {
    const element = root.current;
    const input = range.current;
    if (!element || !input) return;
    const set = (t: number) => { input.value = String(t); paint(t); };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!touched.current) set(1); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now() + 900;
      const tick = (time: number) => {
        if (touched.current) return;
        const t = clamp((time - start) / 3600);
        set(t);
        if (t < 1) running.current = requestAnimationFrame(tick);
      };
      running.current = requestAnimationFrame(tick);
    }, { threshold: 0.75 });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(running.current); };
  }, [paint]);

  const stop = () => { touched.current = true; cancelAnimationFrame(running.current); };

  return (
    <div ref={root} className="grid-12 sc-evolve">
      {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing needs role="img" for its label. */}
      <svg ref={svg} viewBox="40 0 920 300" role="img" aria-label="The 2023 Schlepp logo, a lowercase name with a small roof over the e, turning into the 2026 logo, where the roof has become a mountain beside the name.">
        <g className="sc-evolve-guides" data-guides opacity={0}>{first.guides.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />)}</g>
        {first.letters.map((letter, i) => <path key={i} data-letter d={letter.d} fill={letter.fill} fillRule="evenodd" />)}
        {first.roof.map((part, i) => <path key={i} data-roof d={part.d} fill={part.fill} stroke={part.fill} strokeWidth={0.4} />)}
        <path data-registered d={evolutionRegistered} fillRule="evenodd" />
      </svg>
      <input ref={range} type="range" min={0} max={1} step={0.005} defaultValue={0} aria-label="Move between the 2023 logo and the 2026 logo" aria-valuetext="2023 logo" onPointerDown={stop} onKeyDown={stop} onInput={event => { stop(); paint(Number(event.currentTarget.value)); }} />
    </div>
  );
}
