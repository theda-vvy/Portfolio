/* oxlint-disable next/no-img-element -- Pre-sized static covers. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { CSSProperties } from 'react';
import { LinkArrow } from '@/components/link-arrow';
import { Counter } from '@/components/motion/counter';
import { PartsList, type Part } from '@/components/home/parts-list';

export type BoardProject = {
  slug: string;
  no: string;
  title: string;
  discipline: string;
  category: string;
  role: string;
  with: string;
  year: string;
  cover: { src: string; alt: string; width: number; height: number };
};

/**
 * Where each sheet sits on the open board. Left, top and width are all in % of the
 * board's width; depth sets how far the sheet drifts with the cursor.
 * The slots repeat for longer lists, one board-height further down.
 */
const slots = [
  { x: 2, y: 3, w: 22.5, d: 0.9, r: -1.5 },
  { x: 27, y: 12, w: 18, d: 0.5, r: 1 },
  { x: 53, y: 2, w: 21, d: 1.1, r: -0.5 },
  { x: 80, y: 10, w: 17, d: 0.6, r: 1.5 },
  { x: 52, y: 36, w: 25, d: 1, r: -1 },
  { x: 3, y: 50, w: 23, d: 0.4, r: 1 },
  { x: 29, y: 60, w: 20, d: 0.8, r: 0.5 },
  { x: 80, y: 42, w: 17, d: 0.7, r: -1.5 },
  { x: 56, y: 70, w: 25, d: 0.9, r: 1 },
  { x: 9, y: 73, w: 12, d: 0.6, r: -1.5 },
  { x: 32, y: 80, w: 16, d: 0.8, r: 1 },
  { x: 83.5, y: 66, w: 15.5, d: 0.5, r: 1.5 },
];
const boardHeight = 101;

type Place = { x: number; y: number; w: number; r: number; d: number; off: boolean };

/** Every sheet's place for a filter. "All" is the loose board; otherwise the chosen sheets square up in columns and the rest leave by the nearer side. */
function arrange(projects: BoardProject[], filter: string): { places: Place[]; height: number } {
  const open = projects.map((_, index): Place => ({ ...slots[index % slots.length], y: slots[index % slots.length].y * 0.893 + Math.floor(index / slots.length) * boardHeight, off: false }));
  if (filter === 'all') return { places: open, height: Math.ceil(projects.length / slots.length) * boardHeight };
  const gap = 3;
  const tag = 5;
  const count = projects.filter((project) => project.category === filter).length;
  const columns = Math.min(4, Math.max(1, count));
  const w = Math.min(30, (94 - (columns - 1) * gap) / columns);
  const left = (100 - columns * w - (columns - 1) * gap) / 2;
  const heights = Array.from({ length: columns }, () => gap);
  const places = projects.map((project, index): Place => {
    if (project.category !== filter) return { ...open[index], x: open[index].x + open[index].w / 2 < 50 ? -open[index].w - 8 : 108, off: true };
    const column = heights.indexOf(Math.min(...heights));
    const place = { x: left + column * (w + gap), y: heights[column], w, r: 0, d: 0.25, off: false };
    heights[column] += (w * project.cover.height) / project.cover.width + tag + gap;
    return place;
  });
  return { places, height: Math.max(...heights) + gap };
}

export function WorkBoard({ projects, filters }: { projects: BoardProject[]; filters: { id: string; label: string; count: number }[] }) {
  const [view, setView] = useState<'board' | 'index'>('board');
  const [filter, setFilter] = useState('all');
  const [hover, setHover] = useState<number | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const cross = useRef<HTMLDivElement>(null);
  const read = useRef<HTMLSpanElement>(null);

  // Cursor: every sheet drifts by its depth, so the board reads as layers; the
  // crosshair and its readout follow the pointer like a drafting machine.
  useEffect(() => {
    const node = board.current;
    if (!node || view !== 'board') return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!fine.matches) return;
    let frame = 0;
    let target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const sheets = Array.from(node.querySelectorAll<HTMLElement>('.wb-sheet'));
    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      sheets.forEach((sheet) => {
        const depth = Number(sheet.dataset.depth);
        sheet.style.setProperty('--px', `${(-current.x * depth * 28).toFixed(2)}px`);
        sheet.style.setProperty('--py', `${(-current.y * depth * 22).toFixed(2)}px`);
      });
      frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      target = { x: x / box.width - 0.5, y: (event.clientY / window.innerHeight) - 0.5 };
      if (cross.current) cross.current.style.transform = `translate(${x}px, ${y}px)`;
      if (read.current) read.current.textContent = `X ${String(Math.round((x / box.width) * 1000)).padStart(4, '0')}  Y ${String(Math.round((y / box.height) * 1000)).padStart(4, '0')}`;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      target = { x: 0, y: 0 };
      if (!frame) frame = requestAnimationFrame(tick);
    };
    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
    };
  }, [view]);

  const { places, height } = useMemo(() => arrange(projects, filter), [projects, filter]);
  const shown = places.filter((place) => !place.off).length;

  // On a wide board CSS slides the sheets. The narrow board is a plain grid, so there the
  // browser's own view transition carries each sheet to its new cell.
  const choose = (id: string) => {
    setHover(null);
    const node = board.current;
    // Deep in the board the new arrangement would start off screen, so return to its top.
    const above = node ? node.getBoundingClientRect().top - 190 : 0;
    if (above < 0) window.scrollBy({ top: above, behavior: 'instant' });
    const narrow = window.matchMedia('(max-width: 900px) and (prefers-reduced-motion: no-preference)').matches;
    if (!node || !narrow || !document.startViewTransition) { setFilter(id); return; }
    const sheets = Array.from(node.querySelectorAll<HTMLElement>('.wb-sheet'));
    sheets.forEach((sheet, index) => { sheet.style.viewTransitionName = `sheet-${index}`; });
    void document.startViewTransition(() => flushSync(() => setFilter(id))).finished.finally(() => {
      sheets.forEach((sheet) => { sheet.style.viewTransitionName = ''; });
    });
  };

  const parts: Part[] = projects.map((project) => ({ no: project.no, slug: project.slug, title: project.title, discipline: project.discipline, role: project.role, with: project.with, image: { src: project.cover.src, alt: project.cover.alt } }));

  return (
    <section className="wb" aria-labelledby="wb-title">
      <div className="dw-head meta meta-upper wb-head">
        <Counter value={shown} total={projects.length} label={`${shown} of ${projects.length} projects`} />
        <h2 id="wb-title" className="dw-title">All work</h2>
        <div className="wb-filters">
          {filters.map((item) => (
            <button key={item.id} type="button" className="wb-chip" aria-pressed={filter === item.id} onClick={() => choose(item.id)}>
              {item.label} <span className="wb-count">{String(item.count).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
        <div className="wb-views">
          <button type="button" className="wb-chip" aria-pressed={view === 'board'} onClick={() => setView('board')}>Board</button>
          <button type="button" className="wb-chip" aria-pressed={view === 'index'} onClick={() => setView('index')}>Index</button>
        </div>
      </div>

      {view === 'board' ? (
        <div ref={board} className="wb-board" data-hover={hover !== null} style={{ '--h': height } as CSSProperties}>
          <div ref={cross} className="wb-cross" aria-hidden="true"><span ref={read} className="meta wb-read" /></div>
          <ol className="wb-sheets">
            {projects.map((project, index) => {
              const place = places[index];
              return (
                <li
                  key={project.slug}
                  className="wb-sheet"
                  data-depth={place.d}
                  data-off={place.off}
                  aria-hidden={place.off || undefined}
                  data-on={hover === index}
                  style={{ '--x': place.x, '--y': place.y, '--w': place.w, '--r': `${place.r}deg`, '--z': Math.round(slots[index % slots.length].d * 10), '--i': index } as CSSProperties}
                >
                  <a
                    href={`/work/${project.slug}`}
                    className="wb-link"
                    tabIndex={place.off ? -1 : 0}
                    aria-label={`View ${project.title} case study`}
                    onPointerEnter={() => setHover(index)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(index)}
                    onBlur={() => setHover(null)}
                  >
                    <span className="wb-frame" data-carry>
                      <img src={project.cover.src.replace(/\.webp$/, '-960.webp')} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} loading="eager" decoding="async" />
                    </span>
                    <span className="wb-tag meta">
                      <span className="wb-no">{project.no}</span>
                      <span className="wb-name">{project.title}</span>
                      <span className="wb-kind">{project.discipline}</span>
                      <span className="wb-go" aria-hidden="true"><LinkArrow /></span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        <div className="wb-index">
          <PartsList parts={parts.filter((_, index) => filter === 'all' || projects[index].category === filter)} />
        </div>
      )}
    </section>
  );
}
