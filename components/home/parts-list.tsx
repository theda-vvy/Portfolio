/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
'use client';
import { useRef, useState } from 'react';
import { LinkArrow } from '@/components/link-arrow';

export type Part = { no: string; slug: string; title: string; discipline: string; role: string; with: string; image: { src: string; alt: string } };

/**
 * The rest of the work as a parts list. Hovering a row brings up a small
 * preview that follows the cursor, like a detail callout on a drawing.
 */
export function PartsList({ parts }: { parts: Part[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [hover, setHover] = useState<{ index: number; x: number; y: number } | null>(null);
  const move = (index: number) => (event: React.PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const box = list.current?.getBoundingClientRect();
    if (!box) return;
    setHover({ index, x: event.clientX - box.left, y: event.clientY - box.top });
  };
  return (
    <ol ref={list} className="parts" onPointerLeave={() => setHover(null)}>
      {parts.map((part, index) => (
        <li key={part.slug}>
          <a href={`/work/${part.slug}`} className="parts-row" onPointerMove={move(index)} aria-label={`View ${part.title} case study`}>
            <span className="meta parts-no">{part.no}</span>
            <span className="parts-title">{part.title}</span>
            <span className="meta parts-role">{part.discipline} · {part.role}</span>
            <span className="meta parts-with">{part.with}</span>
            <span className="parts-go" aria-hidden="true"><LinkArrow /></span>
          </a>
        </li>
      ))}
      <li className="parts-callout" aria-hidden="true" data-open={hover ? 'true' : 'false'} style={hover ? { transform: `translate(${hover.x + 24}px, ${hover.y - 90}px)` } : undefined}>
        {parts.map((part, index) => (
          // eslint-disable-next-line @next/next/no-img-element -- decorative preview of static files
          <img key={part.slug} src={part.image.src.replace('.webp', '-960.webp')} alt="" loading="lazy" decoding="async" data-on={hover?.index === index ? 'true' : 'false'} />
        ))}
      </li>
    </ol>
  );
}
