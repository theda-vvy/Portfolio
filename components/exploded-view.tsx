/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
'use client';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { BreakdownLayer } from '@/lib/portfolio';

/**
 * The signature interaction: a finished system shown as a stack of layers.
 * As each sentence scrolls into the reading line, its layer comes forward and
 * turns face-on; the others stay in the stack. Without motion, or on a phone,
 * it is an ordered sequence of stills with every label visible.
 */
export function ExplodedView({ layers, caption }: { layers: BreakdownLayer[]; caption?: string }) {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
      }),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    steps.current.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, []);
  const small = (src: string) => src.replace('.webp', '-960.webp');
  return (
    <div className="xv" data-active={active}>
      <div className="xv-stage" aria-hidden="true">
        <div className="xv-stack">
          {layers.map((layer, index) => (
            <div key={layer.label} className="xv-layer" data-state={index === active ? 'front' : index < active ? 'past' : 'ahead'} style={{ '--layer': layers.length - 1 - index } as CSSProperties}>
              <img src={small(layer.media.src)} alt="" width={layer.media.width} height={layer.media.height} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
        {caption && <p className="meta xv-caption">{caption}</p>}
      </div>
      <ol className="xv-steps">
        {layers.map((layer, index) => (
          <li key={layer.label} ref={(node) => { steps.current[index] = node; }} data-index={index} className="xv-step" data-active={index === active}>
            <p className="meta meta-upper">0{index + 1} · {layer.label}</p>
            <p className="xv-sentence">{layer.sentence}</p>
            <figure className="xv-still"><img src={small(layer.media.src)} alt={layer.media.alt} width={layer.media.width} height={layer.media.height} loading="lazy" decoding="async" /></figure>
          </li>
        ))}
      </ol>
    </div>
  );
}
