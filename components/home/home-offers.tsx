/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
'use client';
import { useState } from 'react';
import { LinkArrow } from '@/components/link-arrow';

export type OfferView = {
  id: string;
  title: string;
  for: string;
  includes: string;
  image: { src: string; alt: string; width: number; height: number };
};

/**
 * Three offers as drawers. Hover or focus opens one at a time; on touch
 * screens CSS shows all three open. Each drawer is a real button for keyboard use.
 */
export function HomeOffers({ offers }: { offers: OfferView[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className="hm-offers">
      {offers.map((offer, index) => {
        const isOpen = open === index;
        const panel = `offer-panel-${offer.id}`;
        return (
          <li key={offer.id} className="hm-offer" data-open={isOpen} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpen(index); }}>
            <h3>
              <button type="button" className="hm-offer-trigger" aria-expanded={isOpen} aria-controls={panel} onClick={() => setOpen(index)} onFocus={() => setOpen(index)}>
                <span className="meta hm-offer-number" key={isOpen ? 'open' : 'closed'}>0{index + 1}</span>
                <span className="hm-offer-title">{offer.title}</span>
                <span className="hm-offer-line" aria-hidden="true" />
              </button>
            </h3>
            <section id={panel} className="hm-offer-panel" aria-label={offer.title}>
              <div className="hm-offer-inner">
                <div className="hm-offer-copy">
                  <p className="hm-offer-for">{offer.for}</p>
                  <p className="meta hm-offer-includes">{offer.includes}</p>
                  <a className="text-link" href={`/about#${offer.id}`} tabIndex={isOpen ? 0 : -1}>How it works <span aria-hidden="true"><LinkArrow /></span></a>
                </div>
                <figure className="hm-offer-image">
                  {/* oxlint-disable-next-line next/no-img-element -- Pre-sized static asset. */}
                  <img src={offer.image.src.replace('.webp', '-960.webp')} alt={offer.image.alt} width={offer.image.width} height={offer.image.height} loading="lazy" decoding="async" />
                </figure>
              </div>
            </section>
          </li>
        );
      })}
    </ol>
  );
}
