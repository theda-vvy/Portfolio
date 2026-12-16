/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
'use client';
import { useState } from 'react';
import { LinkArrow } from '@/components/link-arrow';

export type OfferView = {
  id: string;
  title: string;
  situation: string;
  body: string;
  example: { label: string; href: string };
  image: { src: string; alt: string; width: number; height: number };
};

/**
 * All three situations stay visible. A shared preview beside the list changes
 * when an offer is focused or pointed at. On narrow screens each offer shows
 * its own image underneath instead.
 */
export function HomeOffers({ offers }: { offers: OfferView[] }) {
  const [active, setActive] = useState(0);
  const small = (src: string) => src.replace('.webp', '-960.webp');
  return (
    <div className="hm-offers">
      <ol className="hm-offer-list">
        {offers.map((offer, index) => (
          <li key={offer.id} id={offer.id} className="hm-offer" data-active={active === index} onPointerEnter={() => setActive(index)} onFocusCapture={() => setActive(index)}>
            <p className="meta meta-upper hm-offer-service"><span>0{index + 1}</span> {offer.title}</p>
            <h3 className="hm-offer-situation">{offer.situation}</h3>
            <p className="hm-offer-body">{offer.body}</p>
            <a className="text-link" href={offer.example.href}>{offer.example.label} <span aria-hidden="true"><LinkArrow /></span></a>
            <figure className="hm-offer-inline"><img src={small(offer.image.src)} alt={offer.image.alt} width={offer.image.width} height={offer.image.height} loading="lazy" decoding="async" /></figure>
          </li>
        ))}
      </ol>
      <div className="hm-offer-preview" aria-hidden="true">
        {offers.map((offer, index) => (
          <img key={offer.id} src={small(offer.image.src)} alt="" width={offer.image.width} height={offer.image.height} loading="lazy" decoding="async" data-active={active === index} />
        ))}
      </div>
    </div>
  );
}
