'use client';
import { useEffect, useRef, useState } from 'react';
import type { StackImage } from '@/lib/hero-stack';

const restAfter = 380; // ms without movement before the stack appears
const step = 650; // ms between images in the stack

/**
 * The name, centred. When the cursor comes to rest, a 4:5 image eases in at
 * that spot and the stack begins to deal itself, one image over the last.
 * Moving again clears it. Touch input and reduced motion get the still name.
 */
export function HeroName({ name, images }: { name: string; images: StackImage[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const area = stage.current;
    if (!area || !images.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rest = 0;
    let deal = 0;
    const clear = () => {
      window.clearTimeout(rest);
      window.clearInterval(deal);
      setSpot(null);
      setShown(0);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      clear();
      const box = area.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      rest = window.setTimeout(() => {
        setSpot({ x, y });
        setShown(1);
        deal = window.setInterval(() => setShown((count) => (count >= images.length ? 1 : count + 1)), step);
      }, restAfter);
    };
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', clear);
    return () => {
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', clear);
      window.clearTimeout(rest);
      window.clearInterval(deal);
    };
  }, [images.length]);

  return (
    <div ref={stage} className="hx-stage">
      <span className="hx-name" aria-hidden="true">{name}</span>
      <div className="hx-stack" aria-hidden="true" data-open={spot ? 'true' : 'false'} style={spot ? { left: spot.x, top: spot.y } : undefined}>
        {images.map((image, index) => (
          // eslint-disable-next-line @next/next/no-img-element -- small decorative stack, sources are static files
          <img key={image.src} src={image.src.replace('.webp', '-960.webp')} alt="" loading="lazy" decoding="async" data-on={index < shown ? 'true' : 'false'} style={{ zIndex: index }} />
        ))}
        {spot && shown > 0 && <span className="hx-stack-label meta">{images[shown - 1]?.project}</span>}
      </div>
    </div>
  );
}
