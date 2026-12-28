/* oxlint-disable next/no-img-element -- Pre-sized static photos. */
'use client';
import { useState } from 'react';

const photos = [
  { src: '/images/about/drink.webp', width: 900, height: 1588, x: '50%', alt: 'Oluwaseyi sitting sideways on a green chair, legs crossed, holding a red iced drink.' },
  { src: '/images/about/rest.webp', width: 900, height: 1600, x: '22%', alt: 'Oluwaseyi sitting forward beside some plants, resting one cheek on a hand.' },
  { src: '/images/about/terrace.webp', width: 900, height: 1600, x: '50%', alt: 'Black and white: Oluwaseyi standing on a terrace among plants, looking to the side.' },
];

/** Three photos in the space of one. One is open and in colour; the others wait as grey slices. */
export function PhotoStrip({ caption }: { caption: string }) {
  const [open, setOpen] = useState(0);
  return (
    <figure className="ps">
      <div className="ps-row">
        {photos.map((photo, index) => (
          <button key={photo.src} type="button" className="ps-slice" aria-pressed={open === index} onClick={() => setOpen(index)} onFocus={() => setOpen(index)} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpen(index); }}>
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} style={{ objectPosition: `${photo.x} 50%` }} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <figcaption className="meta"><span>{caption}</span><span aria-hidden="true">0{open + 1} / 0{photos.length}</span></figcaption>
    </figure>
  );
}
