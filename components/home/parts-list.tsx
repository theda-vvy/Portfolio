/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
'use client';
import { useEffect, useRef, useState } from 'react';
import { LinkArrow } from '@/components/link-arrow';

export type Part = { no: string; slug: string; title: string; discipline: string; role: string; with: string; image: { src: string; alt: string } };

/**
 * The rest of the work as a parts list. Hovering a row brings up a small
 * preview that follows the cursor, like a detail callout on a drawing.
 * The preview is moved directly, once a frame; React only hears about a new row.
 */
export function PartsList({ parts }: { parts: Part[] }) {
  const list = useRef<HTMLOListElement>(null);
  const callout = useRef<HTMLLIElement>(null);
  const [index, setIndex] = useState(-1);
  const [open, setOpen] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const area = list.current, card = callout.current;
    if (!area || !card) return;
    const follow = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 70;
    const at = { x: 0, y: 0 }, to = { x: 0, y: 0 };
    let frame = 0, last = 0, inside = false;
    const draw = () => { card.style.transform = `translate3d(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px, 0)`; };
    const tick = (now: number) => {
      const step = follow ? 1 - Math.exp(-Math.min(now - last, 50) / follow) : 1;
      last = now;
      at.x += (to.x - at.x) * step;
      at.y += (to.y - at.y) * step;
      const settled = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.2;
      if (settled) { at.x = to.x; at.y = to.y; }
      draw();
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const box = area.getBoundingClientRect();
      to.x = event.clientX - box.left + 24;
      to.y = event.clientY - box.top - 90;
      // It appears beside the cursor, rather than flying in from wherever it was last.
      if (!inside) { inside = true; at.x = to.x; at.y = to.y; draw(); setNear(true); setOpen(true); }
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    const leave = () => { inside = false; setOpen(false); };
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <ol ref={list} className="parts">
      {parts.map((part, row) => (
        <li key={part.slug}>
          <a href={`/work/${part.slug}`} className="parts-row" onPointerEnter={() => setIndex(row)} aria-label={`View ${part.title} case study`}>
            <span className="meta parts-no">{part.no}</span>
            <span className="parts-title">{part.title}</span>
            <span className="meta parts-role">{part.discipline} · {part.role}</span>
            <span className="meta parts-with">{part.with}</span>
            <span className="parts-go" aria-hidden="true"><LinkArrow /></span>
          </a>
        </li>
      ))}
      <li ref={callout} className="parts-callout" aria-hidden="true" data-open={open}>
        {parts.map((part, row) => (
          // Every picture loads on the first hover, so none is still arriving when its row is reached.
          // eslint-disable-next-line @next/next/no-img-element -- decorative preview of static files
          <img key={part.slug} src={part.image.src.replace('.webp', '-960.webp')} alt="" loading={near ? 'eager' : 'lazy'} decoding="async" data-on={index === row} />
        ))}
      </li>
    </ol>
  );
}
