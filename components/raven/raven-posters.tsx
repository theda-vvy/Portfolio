/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Each drawn poster is one labelled image. */
'use client';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { ravenMonogram, ravenPath, ravenWord } from '@/lib/raven-marks';
import { ravenLines } from '@/lib/raven-lines';

/*
 * Three posters drawn as vectors, 1500 by 2000, so every edge stays sharp while it moves.
 * Each opens in the manner of its own line when it comes into view, and again if you come back to it.
 */
const W = 1500, H = 2000;

function Line({ words, written = false }: { words: string[][]; written?: boolean }) {
  return <>{words.flat().map((d, index, all) => {
    if (!d) return null;
    const style = { '--i': index, '--w': all.slice(0, index).filter((other) => !other).length } as CSSProperties;
    return <g key={`${index}-${d.slice(0, 12)}`} className="rv-type" style={style}><path className="rv-type-ink" d={d} />{written && <path className="rv-type-line" d={d} pathLength={1} />}</g>;
  })}</>;
}
function Name({ x, fill }: { x: number; fill: string }) {
  return <g fill={fill} transform={`translate(${x} 1865.8) scale(1.0513)`}>{ravenWord.map((d) => <path key={d.slice(0, 24)} d={d} />)}</g>;
}

/** Marks a poster open while it is on screen, and resets it once it is out of sight. */
function Poster({ name, label, ground, children, start }: { name: string; label: string; ground: string; children: ReactNode; start?: (figure: HTMLElement) => () => void }) {
  const ref = useRef<HTMLElement>(null), make = useRef(start);
  useEffect(() => {
    const figure = ref.current;
    if (!figure || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let done = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio > 0.4 && !('open' in figure.dataset)) {
        figure.dataset.open = '';
        done = window.setTimeout(() => { figure.dataset.done = ''; }, 3600);
      } else if (!entry.isIntersecting) {
        window.clearTimeout(done);
        delete figure.dataset.open; delete figure.dataset.done;
      }
    }, { threshold: [0, 0.42] });
    seen.observe(figure);
    const stop = make.current?.(figure);
    return () => { window.clearTimeout(done); seen.disconnect(); stop?.(); };
  }, []);
  return (
    <figure ref={ref} className={`rv-poster rv-poster-${name}`} data-stir={name === 'slowly' ? '0.3' : '0'}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ background: ground }}>{children}</svg>
    </figure>
  );
}

type Point = [number, number];
const text = (points: Point[]) => points.length ? `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z` : '';

/** Folds the sheet so its bottom right corner lands on a given point: what still lies flat, and what has turned over. */
function fold(x: number, y: number) {
  const dx = x - W, dy = y - H, size = dx * dx + dy * dy;
  const sheet: Point[] = [[0, 0], [W, 0], [W, H], [0, H]];
  if (size < 1) return { flat: text(sheet), over: '' };
  const middle: Point = [(x + W) / 2, (y + H) / 2];
  const side = ([px, py]: Point) => (px - middle[0]) * dx + (py - middle[1]) * dy;
  const flat: Point[] = [], turned: Point[] = [];
  sheet.forEach((point, index) => {
    const next = sheet[(index + 1) % 4], a = side(point), b = side(next);
    (a >= 0 ? flat : turned).push(point);
    if (a >= 0 !== b >= 0) {
      const t = a / (a - b), cut: Point = [point[0] + (next[0] - point[0]) * t, point[1] + (next[1] - point[1]) * t];
      flat.push(cut); turned.push(cut);
    }
  });
  const over = turned.map((point): Point => { const k = (2 * side(point)) / size; return [point[0] - k * dx, point[1] - k * dy]; });
  return { flat: text(flat), over: text(over) };
}
const EAR = 210;
const ear = (size: number) => fold(W - size, H - size * 1.12);

/** The cover turns away like a page, then the poster keeps its place with a folded corner. The corner lifts towards the pointer. */
function turnPage(figure: HTMLElement) {
  const find = (name: string) => figure.querySelector<SVGPathElement>(`[data-fold="${name}"]`)!;
  const cover = find('cover'), back = find('back'), page = find('page'), corner = find('corner');
  let frame = 0, last = 0, time = 0, size = 0, speed = 0, pointer: { x: number; y: number } | null = null;
  const tick = (now: number) => {
    if (!('open' in figure.dataset)) { frame = requestAnimationFrame(tick); last = 0; if (time) { time = 0; size = 0; speed = 0; draw(); } return; }
    const dt = Math.min(0.034, last ? (now - last) / 1000 : 0.016);
    last = now; time += dt;
    let goal = time > 1.75 ? EAR : 0;
    if (pointer && time > 2.2) {
      const box = figure.getBoundingClientRect(), x = (pointer.x - box.left) / box.width, y = (pointer.y - box.top) / box.height;
      if (x > -0.05 && x < 1.05 && y > -0.05 && y < 1.05) goal = EAR + 430 * Math.max(0, 1 - Math.hypot(1 - x, (1 - y) * 1.33) / 0.95);
    }
    speed += (55 * (goal - size) - 13 * speed) * dt; size += speed * dt;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const draw = () => {
    const part = Math.max(0, Math.min(1, (time - 0.25) / 1.7)), turn = part < 0.5 ? 4 * part ** 3 : 1 - (-2 * part + 2) ** 3 / 2;
    // The corner is lifted sideways first, and the rest of the sheet follows it up.
    const sheet = part < 1 ? fold(W - 3250 * turn, H - 4300 * turn ** 1.25) : { flat: '', over: '' };
    cover.setAttribute('d', sheet.flat); back.setAttribute('d', sheet.over);
    const kept = ear(Math.max(0, size));
    page.setAttribute('d', kept.flat); corner.setAttribute('d', kept.over);
  };
  const move = (event: PointerEvent) => { if (event.pointerType !== 'touch') pointer = { x: event.clientX, y: event.clientY }; };
  const leave = () => { pointer = null; };
  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame); last = 0;
    if (entry.isIntersecting) frame = requestAnimationFrame(tick); else { time = 0; size = 0; speed = 0; draw(); }
  });
  draw();
  seen.observe(figure);
  window.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  return () => { cancelAnimationFrame(frame); seen.disconnect(); window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); };
}

export function Posters() {
  const kept = ear(EAR);
  return (
    <>
      <Poster name="written" ground="#73170A" label="Oxblood poster with a large pink raven: Someone wrote it down.">
        <defs><clipPath id="rv-fill"><rect className="rv-flood" x="0" y="800" width={W} height="1200" /></clipPath></defs>
        <g clipPath="url(#rv-fill)"><path d={ravenPath} fill="#E48FD1" transform="translate(-420 830) scale(22.989)" /><Name x={980} fill="#73170A" /></g>
        <path className="rv-poster-line" d={ravenPath} pathLength={1} transform="translate(-420 830) scale(22.989)" stroke="#E48FD1" strokeWidth=".3" fill="none" />
        <g fill="#E48FD1" stroke="#E48FD1"><Line words={ravenLines.written} written /></g>
      </Poster>
      <Poster name="slowly" ground="#396DEF" label="Cobalt poster with an enlarged TRH monogram: Read it slowly.">
        <g className="rv-read"><g className="rv-read-along"><g fill="#0C39AA" transform="translate(-1050 330) scale(12.1212) translate(-112.4 -129.5)"><path d={ravenMonogram.tr} /><path d={ravenMonogram.h} transform="translate(299.06 254.12)" /></g></g></g>
        <g fill="#fff"><Line words={ravenLines.slowly} /></g>
        <Name x={980} fill="#fff" />
      </Poster>
      <Poster name="page" ground="#7ABD20" label="Green poster with the raven in outline and one corner folded over: Keep the page." start={turnPage}>
        <defs><clipPath id="rv-page"><path data-fold="page" d={kept.flat} /></clipPath></defs>
        <g clipPath="url(#rv-page)">
          <rect width={W} height={H} fill="#00362C" />
          <path className="rv-poster-line" d={ravenPath} pathLength={1} transform="translate(90 520) scale(14.944) translate(1 1)" stroke="#7ABD20" strokeWidth=".5" fill="none" />
          <g fill="#7ABD20"><Line words={ravenLines.page} /></g>
          <Name x={90} fill="#fff" />
        </g>
        <path data-fold="corner" d={kept.over} fill="#0B5A49" />
        <path data-fold="cover" className="rv-cover" d="" fill="#7ABD20" /><path data-fold="back" className="rv-cover" d="" fill="#F4F1EA" />
      </Poster>
    </>
  );
}
