/* oxlint-disable next/no-img-element -- Pre-sized static covers. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { LinkArrow } from '@/components/link-arrow';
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
 * Where each sheet sits on the board: left and top in % of the board, width in
 * % of its width, and depth, which sets how far it drifts with the cursor.
 * The slots repeat for longer lists, one board-height further down.
 */
const slots = [
  { x: 3, y: 3, w: 20, d: 0.9, r: -1.5 },
  { x: 27, y: 12, w: 18, d: 0.5, r: 1 },
  { x: 50, y: 2, w: 26, d: 1.1, r: -0.5 },
  { x: 80, y: 10, w: 17, d: 0.6, r: 1.5 },
  { x: 52, y: 36, w: 25, d: 1, r: -1 },
  { x: 3, y: 50, w: 23, d: 0.4, r: 1 },
  { x: 29, y: 60, w: 20, d: 0.8, r: 0.5 },
  { x: 80, y: 42, w: 17, d: 0.7, r: -1.5 },
  { x: 58, y: 70, w: 26, d: 0.9, r: 1 },
  { x: 9, y: 73, w: 12, d: 0.6, r: -1.5 },
]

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

  const rows = Math.ceil(projects.length / slots.length);
  const parts: Part[] = projects.map((project) => ({ no: project.no, slug: project.slug, title: project.title, discipline: project.discipline, role: project.role, with: project.with, image: { src: project.cover.src, alt: project.cover.alt } }));

  return (
    <section className="wb" aria-labelledby="wb-title">
      <div className="dw-head meta meta-upper wb-head">
        <span>Sheet 01</span>
        <h2 id="wb-title" className="dw-title">All work</h2>
        <div className="wb-filters">
          {filters.map((item) => (
            <button key={item.id} type="button" className="wb-chip" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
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
        <div ref={board} className="wb-board" data-hover={hover !== null} style={{ '--rows': rows } as CSSProperties}>
          <div ref={cross} className="wb-cross" aria-hidden="true"><span ref={read} className="meta wb-read" /></div>
          <ol className="wb-sheets">
            {projects.map((project, index) => {
              const slot = slots[index % slots.length];
              const band = Math.floor(index / slots.length);
              const dim = filter !== 'all' && project.category !== filter;
              return (
                <li
                  key={project.slug}
                  className="wb-sheet"
                  data-depth={slot.d}
                  data-dim={dim}
                  data-on={hover === index}
                  style={{ '--x': `${slot.x}%`, '--y': `${(slot.y + band * 100) / rows}%`, '--w': `${slot.w}%`, '--r': `${slot.r}deg`, '--z': Math.round(slot.d * 10) } as CSSProperties}
                >
                  <a
                    href={`/work/${project.slug}`}
                    className="wb-link"
                    tabIndex={dim ? -1 : 0}
                    aria-label={`View ${project.title} case study`}
                    onPointerEnter={() => setHover(index)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(index)}
                    onBlur={() => setHover(null)}
                  >
                    <span className="wb-frame">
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
